import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { listRepositoriesSchema } from "../schemas/index.js";
import { listRepositories } from "../github/operations.js";

export function registerListRepositories(server: McpServer) {
    server.registerTool(
        "list_repositories",
        {
            title: "Listar repositorios",
            description: "Lista los repositorios, de la pagina de github del usuario. Se utiliza cuando pregunte que repos tiene ",
            inputSchema: listRepositoriesSchema.shape,
        },
        async () => {
            const repos = await listRepositories();
            return {
                content: [{ type: "text", text: JSON.stringify(repos, null, 2) }],
            };
        }
    );
}