import { z } from "zod";

// ── Piezas reutilizables ──────────────────────────
const ownerSchema = z.string()
    .min(1, "El dueño del repositorio es obligatorio")
    .max(39, "Un usuario de GitHub tiene como máximo 39 caracteres")
    .regex(/^[a-zA-Z0-9-]+$/, "El usuario solo puede tener letras, números y guiones")
    .describe("Usuario u organización dueña del repositorio. Ej: Peepzis");

const repoNameSchema = z.string()
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(100, "El nombre no puede superar 100 caracteres")
    .regex(/^[a-zA-Z0-9-]+$/, "Solo letras, números y guiones")
    .describe("Nombre del repositorio. Ej: ProyectoM5-ValentinHeyde");

// ── Schema de la tool ─────────────────────────────
export const createIssueSchema = z.object({
    owner: ownerSchema,
    repo: repoNameSchema,
    title: z.string()
        .min(1, "El título del issue no puede estar vacío")
        .max(256, "El título no puede superar 256 caracteres")
        .describe("Título breve y explicativo del issue"),
    body: z.string()
        .optional()
        .describe("Descripción detallada del issue (soporta Markdown)"),

});

export const listIssuesSchema = z.object({
    owner: ownerSchema,
    repo: repoNameSchema,
})

export const listRepositoriesSchema = z.object({
})

export const createRepositorySchema = z.object({
    name: repoNameSchema,
    private: z.boolean({ required_error: "Indicá si el repositorio es privado o público" })
        .describe("true = privado, false = público. Si el usuario no lo especificó, preguntale antes de crear el repo."),
    description: z.string({})
        .max(350, "La descripción no puede superar 350 caracteres")
        .optional()
        .describe("Descripción breve del repositorio. Opcional."),

})

export const createCommitSchema = z.object({
    owner: ownerSchema,
    repo: repoNameSchema,
    path: z.string()
        .min(1, "La ruta del archivo es obligatoria")
        .regex(/^[^/]/, "La ruta no puede empezar con /")
        .describe("Ruta del archivo dentro del repositorio. Ej: docs/notas.md"),
    content: z.string()
        .describe("Contenido completo del archivo, en texto plano. Si el archivo ya existe, lo reemplaza."),
    message: z.string()
        .min(1, "El mensaje del commit no puede estar vacío ")
        .describe("Mensaje breve que explica el cambio. Ej: Agrego notas de la clase"),
    branch: z.string()
        .min(1, "El nombre de la rama no puede estar vacío")
        .optional()
        .describe("Rama donde hacer el commit. Si no se indica, se usa la rama principal del repositorio."),
});