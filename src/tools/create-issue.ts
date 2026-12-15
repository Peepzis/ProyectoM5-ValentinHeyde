import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { createIssueSchema } from "../schemas/index.js";
import { createIssue } from "../github/operations.js";

export function registerCreateIssue(server: McpServer) {
    server.registerTool(
        "create_issue",
        {
            title: "Crear Issue",
            description: "Crea una nueva Issue en el repositorio de github indicado por el usuario.",
            inputSchema: createIssueSchema.shape,
        },
        async (input) => {
            const issue = await createIssue(input);
            return {
                content: [{ type: "text", text: `Issue #${issue.number} creado: ${issue.url}` }],
            };
        }
    );
}