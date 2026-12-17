import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { createIssueSchema } from "../schemas/index.js";
import { createIssue } from "../github/operations.js";
import { translateError } from "../errors/index.js";

export function registerCreateIssue(server: McpServer) {
    server.registerTool(
        "create_issue",
        {
            title: "Crear Issue",
            description: "Crea una nueva Issue en el repositorio de github indicado por el usuario.",
            inputSchema: createIssueSchema.shape,
        },
        async (input) => {
            try {
                const issue = await createIssue(input);
                return {
                    content: [{ type: "text", text: `Issue #${issue.number} creado: ${issue.url}` }],
                };
            } catch (error) {
                throw translateError(error, input.repo);
            }
        }
    );
}