import { z } from "zod";
import { octokit } from "./client.js";
import { createRepositorySchema, createIssueSchema } from "../schemas/index.js";
import { listIssuesSchema } from "../schemas/index.js";
import { createCommitSchema } from "../schemas/index.js"


type CreateRepositoryInput = z.infer<typeof createRepositorySchema>;
type CreateIssueInput = z.infer<typeof createIssueSchema>;
type ListIssuesInput = z.infer<typeof listIssuesSchema>;
type CreateCommitInput = z.infer<typeof createCommitSchema>;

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

export async function createIssue(input: CreateIssueInput) {
    const response = await octokit.rest.issues.create({
        owner: input.owner,
        repo: input.repo,
        title: input.title,
        body: input.body,
    });

    return {
        number: response.data.number,
        title: response.data.title,
        url: response.data.html_url,
    };
}

export async function listIssues(input: ListIssuesInput) {
    const response = await octokit.rest.issues.listForRepo({
        owner: input.owner,
        repo: input.repo,
        state: "open",
        per_page: 30,
    });

    return response.data
        .filter((issue) => !issue.pull_request)
        .map((issue) => ({
            number: issue.number,
            title: issue.title,
            url: issue.html_url,
        }));
}

async function getFileSha(input: CreateCommitInput) {
    try {
        const response = await octokit.rest.repos.getContent({
            owner: input.owner,
            repo: input.repo,
            path: input.path,
            ref: input.branch,
        });
        return Array.isArray(response.data) ? undefined : response.data.sha;
    } catch (error) {
        if ((error as { status?: number }).status === 404) return undefined;
        throw error;
    }
}

export async function createCommit(input: CreateCommitInput) {
    const sha = await getFileSha(input);

    const response = await octokit.rest.repos.createOrUpdateFileContents({
        owner: input.owner,
        repo: input.repo,
        path: input.path,
        message: input.message,
        content: Buffer.from(input.content, "utf-8").toString("base64"),
        branch: input.branch,
        sha: sha,
    });

    return {
        action: sha ? "modificado" : "creado",
        path: input.path,
        url: response.data.commit.html_url,
    };
}