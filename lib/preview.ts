import { cookies } from "next/headers";
import keystaticConfig from "@/keystatic.config";

/** Репозиторій і гілка, з яких превʼю читає вміст. Гілка одна: чернетки відрізняє прапорець draft. */
export const PREVIEW_REF = "main";
const storage = keystaticConfig.storage;
export const repo: `${string}/${string}` | null =
  storage.kind !== "github"
    ? null
    : typeof storage.repo === "string"
      ? storage.repo
      : `${storage.repo.owner}/${storage.repo.name}`;

/**
 * Хто може бачити превʼю. Локальний режим: файли проєкту, токен не потрібен.
 * GitHub-режим: токен, який Keystatic ставить після входу, і право запису в репозиторій.
 * `null` означає, що доступу немає.
 */
export async function getPreviewAccess(): Promise<{ token: string | null } | null> {
  if (!repo) return { token: null };
  const token = (await cookies()).get("keystatic-gh-access-token")?.value;
  if (!token) return null;
  const [owner, name] = repo.split("/");
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({
      query: "query($owner:String!,$name:String!){repository(owner:$owner,name:$name){viewerPermission}}",
      variables: { owner, name },
    }),
    cache: "no-store",
  });
  if (!response.ok) return null;
  const result = await response.json();
  const permission = result.data?.repository?.viewerPermission;
  return ["ADMIN", "MAINTAIN", "WRITE"].includes(permission) ? { token } : null;
}
