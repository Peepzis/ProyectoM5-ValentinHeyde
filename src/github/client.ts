import { Octokit } from "@octokit/rest";
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

const carpetaDeEsteArchivo = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(carpetaDeEsteArchivo, "..", "..", ".env") });

const token = process.env.GITHUB_TOKEN;

if (!token) {
    throw new Error("Falta GITHUB_TOKEN. Agregalo en el archivo .env");
}

export const octokit = new Octokit({ auth: token });