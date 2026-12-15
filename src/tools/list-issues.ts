import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { listIssuesSchema } from "../schemas/index.js";
import { listIssues } from "../github/operations.js";

export function registerListIssues(server: McpServer) {
    server.registerTool(
        "list_issues",
        {
            title: "Listar las Issues",
            description: "Lista los issues abiertos del repositorio de GitHub indicado por el usuario.",
            inputSchema: listIssuesSchema.shape,
        },
        async (input) => {
            const issue = await listIssues(input);
            return {
                content: [{ type: "text", text: JSON.stringify(issue, null, 2) }],
            };
        }
    );
}