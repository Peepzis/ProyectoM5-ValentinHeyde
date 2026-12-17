import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { listIssuesSchema } from "../schemas/index.js";
import { listIssues } from "../github/operations.js";
import { translateError } from "../errors/index.js";

export function registerListIssues(server: McpServer) {
    server.registerTool(
        "list_issues",
        {
            title: "Listar las Issues",
            description: "Lista los issues abiertos del repositorio de GitHub indicado por el usuario.",
            inputSchema: listIssuesSchema.shape,
        },
        async (input) => {

            try {
                const issue = await listIssues(input);
                return {
                    content: [{ type: "text", text: JSON.stringify(issue, null, 2) }],
                };
            } catch (error) {
                throw translateError(error, input.repo);
            }
        }
    );
}