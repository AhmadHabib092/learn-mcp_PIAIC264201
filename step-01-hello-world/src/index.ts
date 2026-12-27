import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

const GreetInputSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please provide a non-empty name.")
    .max(100, "Name must be 100 characters or fewer.")
    .describe("The name of the person to greet."),
});

const GetTimeInputSchema = z.object({
  timezone: z
    .string()
    .trim()
    .min(1)
    .optional()
    .describe(
      'Optional IANA timezone name (for example "Asia/Karachi", "America/New_York", or "UTC"). Defaults to "UTC" when omitted.',
    ),
});

function createServer(): McpServer {
  const server = new McpServer({
    name: "learn-mcp-step-01",
    version: "0.1.0",
  });

  server.registerTool(
    "greet",
    {
      title: "Greet a person",
      description:
        "Returns a friendly greeting for the given name. Use this when the user asks to greet or say hello to someone.",
      inputSchema: GreetInputSchema,
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
    },
    async ({ name }) => {
      const greeting = `Hello, ${name}! Welcome to Stockroom's remote MCP server.`;
      return {
        content: [{ type: "text", text: greeting }],
        structuredContent: { name, greeting },
      };
    },
  );

  server.registerTool(
    "get_time",
    {
      title: "Get current time",
      description:
        'Returns the current date and time in the requested IANA timezone (defaults to "UTC"). Use this when the user asks what time or date it is in a city or timezone.',
      inputSchema: GetTimeInputSchema,
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
    },
    async ({ timezone }) => {
      const tz = timezone ?? "UTC";
      const now = new Date();
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: tz,
          dateStyle: "full",
          timeStyle: "long",
        }).format(now);
        return {
          content: [{ type: "text", text: `Current time in ${tz}: ${formatted}` }],
          structuredContent: {
            timezone: tz,
            iso: now.toISOString(),
            formatted,
          },
        };
      } catch {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: `Unknown timezone "${tz}". Please retry with a valid IANA timezone such as "UTC", "Asia/Karachi", or "Europe/London".`,
            },
          ],
        };
      }
    },
  );

  return server;
}

// Create the stateless handler once at module scope.
// Each request calls createServer() to construct a fresh McpServer with no shared request state.
const mcpHandler = createMcpHandler(createServer, {
  route: "/mcp",
});

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/mcp") {
      return mcpHandler(request, env, ctx);
    }
    return new Response(
      JSON.stringify({
        service: "learn-mcp-step-01",
        status: "ok",
        mcp: "/mcp",
      }),
      {
        status: url.pathname === "/" ? 200 : 404,
        headers: { "content-type": "application/json; charset=utf-8" },
      },
    );
  },
} satisfies ExportedHandler<Env>;
