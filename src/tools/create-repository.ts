import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { createRepositorySchema } from "../schemas/index.js";
import { createRepository } from "../github/operations.js";
import { translateError } from "../errors/index.js";

export function registerCreateRepository(server: McpServer) {
    server.registerTool(
        "create_repository",
        {
            title: "Crear repositorio",
            description: "Crea un nuevo repositorio en github cuando el usuario lo indica, brindando los datos del nombre del repositorio a crear y si es publico o privado",
            inputSchema: createRepositorySchema.shape,
        },
        async (input) => {
            try {
                const repo = await createRepository(input);
                return {
                    content: [{ type: "text", text: `Repositorio ${repo.name} creado: ${repo.url}` }],
                };
            } catch (error) {
                throw translateError(error, input.name)
            }

        }
    );
}