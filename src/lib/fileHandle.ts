
import { mkdir, writeFile, unlink } from 'fs/promises'
import path from 'path'
import crypto from 'crypto'

const EXT: Record<string, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp'
}

export async function saveUpload(file: File) {
  const extension = EXT[file.type];

  if (!extension) {
    throw new Error('Unsupported file type');
  }

  const dir = path.join(process.cwd(), 'public', 'uploads');

  await mkdir(dir, { recursive: true });

  const originalName = path
    .parse(file.name)
    .name
    .replace(/[^a-zA-Z0-9-_]/g, '-');

  const filename = `${crypto.randomUUID()}-${originalName}.${extension}`;

  await writeFile(
    path.join(dir, filename),
    Buffer.from(await file.arrayBuffer())
  );

  return `/uploads/${filename}`;
}



export async function deleteUpload(url: string | null) {
  if (!url) return;

  const filename = path.basename(url);

  const filePath = path.join(
    process.cwd(),
    "public",
    "uploads",
    filename
  );

  await unlink(filePath).catch((error: NodeJS.ErrnoException) => {
    if (error.code !== "ENOENT") {
      throw error;
    }
  });
}