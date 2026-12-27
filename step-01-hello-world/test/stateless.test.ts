import { SELF } from "cloudflare:test";
import { describe, expect, it } from "vitest";

const PROTOCOL_VERSION = "2026-07-28";

type JsonRpcResponse = {
  jsonrpc: string;
  id: number | string;
  result?: {
    tools?: Array<{ name: string }>;
    content?: Array<{ type: string; text?: string }>;
    structuredContent?: Record<string, unknown>;
    isError?: boolean;
  };
  error?: { code: number; message: string };
};

async function callMcp(body: Record<string, unknown>): Promise<JsonRpcResponse> {
  const res = await SELF.fetch("https://example.com/mcp", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: "application/json, text/event-stream",
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      ...body,
    }),
  });

  expect(res.status).toBe(200);
  const contentType = res.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    return (await res.json()) as JsonRpcResponse;
  }

  // Parse SSE payload when the server responds as text/event-stream.
  const text = await res.text();
  const dataLine = text
    .split("\n")
    .find((line: string) => line.startsWith("data: "));
  if (!dataLine) {
    throw new Error(`Unexpected MCP SSE response: ${text}`);
  }
  return JSON.parse(dataLine.slice("data: ".length)) as JsonRpcResponse;
}

describe("learn-mcp-step-01 remote MCP server", () => {
  it("lists both greet and get_time tools", async () => {
    const rpc = await callMcp({
      id: 1,
      method: "tools/list",
      params: { _meta: { protocolVersion: PROTOCOL_VERSION } },
    });

    const toolNames = rpc.result?.tools?.map((t) => t.name) ?? [];
    expect(toolNames).toContain("greet");
    expect(toolNames).toContain("get_time");
  });

  it("handles 20 concurrent greet calls without mixing request state", async () => {
    const names = Array.from({ length: 20 }, (_, i) => `Learner_${i + 1}_Stockroom`);

    const responses = await Promise.all(
      names.map((name, idx) =>
        callMcp({
          id: 100 + idx,
          method: "tools/call",
          params: {
            name: "greet",
            arguments: { name },
            _meta: { protocolVersion: PROTOCOL_VERSION },
          },
        }),
      ),
    );

    responses.forEach((rpc, idx) => {
      const expectedName = names[idx];
      expect(rpc.id).toBe(100 + idx);
      expect(rpc.error).toBeUndefined();
      expect(rpc.result?.isError).not.toBe(true);
      const text = rpc.result?.content?.[0]?.text ?? "";
      expect(text).toContain(expectedName);
      expect(rpc.result?.structuredContent?.name).toBe(expectedName);

      // Ensure no other concurrent caller's name leaked into this reply.
      for (const otherName of names) {
        if (otherName !== expectedName) {
          expect(text).not.toContain(otherName);
        }
      }
    });
  });

  it("returns time for a valid IANA timezone and a recoverable error for an invalid one", async () => {
    const ok = await callMcp({
      id: 200,
      method: "tools/call",
      params: {
        name: "get_time",
        arguments: { timezone: "Asia/Karachi" },
        _meta: { protocolVersion: PROTOCOL_VERSION },
      },
    });
    expect(ok.error).toBeUndefined();
    expect(ok.result?.isError).not.toBe(true);
    expect(ok.result?.content?.[0]?.text).toContain("Asia/Karachi");

    const bad = await callMcp({
      id: 201,
      method: "tools/call",
      params: {
        name: "get_time",
        arguments: { timezone: "Mars/Olympus" },
        _meta: { protocolVersion: PROTOCOL_VERSION },
      },
    });
    expect(bad.error).toBeUndefined();
    expect(bad.result?.isError).toBe(true);
    expect(bad.result?.content?.[0]?.text).toContain("Unknown timezone");
  });
});
