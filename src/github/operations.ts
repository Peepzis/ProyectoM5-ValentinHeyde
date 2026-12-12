import { z } from "zod";
import { octokit } from "./client.js";
import { createRepositorySchema } from "../schemas/index.js";

type CreateRepositoryInput = z.infer<typeof createRepositorySchema>;

export async function createRepository(input: CreateRepositoryInput) {
    const response = await octokit.rest.repos.createForAuthenticatedUser({
        name: input.name,
        private: input.private,
        description: input.description,
    });

    return {
        name: response.data.full_name,
        url: response.data.html_url,
    };
}

export async function listRepositories() {
    const response = await octokit.rest.repos.listForAuthenticatedUser({
        sort: "updated",
        per_page: 30,
    });

    return response.data.map((repo) => ({
        name: repo.full_name,
        visibility: repo.visibility,
        url: repo.html_url,
    }));
}