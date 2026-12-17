export class ValidationError extends Error {
    override name = "ValidationError";
}

export class AuthenticationError extends Error {
    override name = "AuthenticationError";
}

export class NetworkError extends Error {
    override name = "NetworkError";
}

export class GitHubAPIError extends Error {
    override name = "GitHubAPIError"
}

export function translateError(error: unknown, repo: string): Error {
    const { status, response } = error as { status?: number; response?: unknown };

    if (status === 401) {
        return new AuthenticationError("Git_token Invalido: verifica el token este bien cargado o bien generado");
    }
    if (status === 404) {
        return new GitHubAPIError(`El repositorio ${repo} no fue encontrado. Verifica el nombre e intenta de nuevo.`);
    }
    if (status === 422) {
        return new ValidationError("GitHub rechazó los datos. Revisá que sean correctos y que no exista ya un repositorio con ese nombre.");
    }
    if (!response) {
        return new NetworkError("Error de conexion. verifique que tenga acceso a internet");
    }
    return new GitHubAPIError("GitHub respondió con un error. Intentá de nuevo en unos minutos.");
}