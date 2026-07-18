export type GeneratedGalleryToken = {
  token: string;
  hash: string;
};

function base64Url(bytes: Uint8Array): string {
  return Buffer.from(bytes)
    .toString("base64")
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replaceAll("=", "");
}

export async function hashGalleryToken(token: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(token),
  );

  return base64Url(new Uint8Array(digest));
}

export async function generateGalleryToken(): Promise<GeneratedGalleryToken> {
  const randomBytes = new Uint8Array(32);

  crypto.getRandomValues(randomBytes);

  const token = base64Url(randomBytes);
  const hash = await hashGalleryToken(token);

  return { token, hash };
}
