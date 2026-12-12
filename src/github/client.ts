import "dotenv/config";
import { Octokit } from "@octokit/rest";

const token = process.env.GITHUB_TOKEN;

if (!token) {
    throw new Error("Falta GITHUB_TOKEN. Agregalo en el archivo .env");
}

export const octokit = new Octokit({ auth: token });