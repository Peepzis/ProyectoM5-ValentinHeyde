import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { registerCreateRepository } from "../tools/create-repository.js";
import { registerListRepositories } from "../tools/list-repositories.js";
import { registerCreateIssue } from "../tools/create-issue.js";
import { registerListIssues } from "../tools/list-issues.js";
import { registerCreateCommit } from "../tools/create-commit.js";
import { z } from "zod";

const server = new McpServer({
    name: "Proyecto5-valentinHeyde", version: "0.1.0"
});

server.registerTool(
    "ping",
    {
        title: "Ping",
        description: "Se realiza una prueba de ping devolviendo pong, para verificar funcionamiento de esta tool y el servidor con el llm",
        inputSchema: {},
    },
    async () => {
        return { content: [{ type: "text", text: "pong" }] };
    }
);

registerCreateRepository(server);
registerListRepositories(server);
registerCreateIssue(server);
registerListIssues(server);
registerCreateCommit(server);

const transport = new StdioServerTransport();
await server.connect(transport);
console.error("MCP server iniciado");