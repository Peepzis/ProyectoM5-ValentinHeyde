import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { createCommitSchema } from "../schemas/index.js";
import { createCommit } from "../github/operations.js";
import { translateError } from "../errors/index.js";

export function registerCreateCommit(server: McpServer) {
    server.registerTool(
        "create_commit",
        {
            title: "Crear un nuevo commit",
            description: "Agrega o modifica un archivo en el repositorio de GitHub indicado por el usuario, creando un commit.",
            inputSchema: createCommitSchema.shape,
        },
        async (input) => {
            try {
                const commit = await createCommit(input);
                return {
                    content: [{ type: "text", text: `Archivo ${commit.path} ${commit.action}: ${commit.url}` }],
                };
            } catch (error) {
                throw translateError(error, input.repo)
            }

        }
    );
}
