import { put, del } from "@vercel/blob"
import { mkdir, writeFile, unlink } from "fs/promises"
import path from "path"
import crypto from "crypto"

const EXT: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
}

const useBlob = !!process.env.BLOB_READ_WRITE_TOKEN

export async function saveUpload(file: File) {
  const extension = EXT[file.type]
  if (!extension) throw new Error("Unsupported file type")

  const originalName = path
    .parse(file.name)
    .name.replace(/[^a-zA-Z0-9-_]/g, "-")
  const filename = `${crypto.randomUUID()}-${originalName}.${extension}`

  if (useBlob) {
    const blob = await put(`uploads/${filename}`, file, {
      access: "public",
      contentType: file.type,
    })
    return blob.url
  }

  const dir = path.join(process.cwd(), "public", "uploads")
  await mkdir(dir, { recursive: true })
  await writeFile(path.join(dir, filename), Buffer.from(await file.arrayBuffer()))
  return `/uploads/${filename}`
}

export async function deleteUpload(url: string | null) {
  if (!url) return

  if (url.startsWith("http")) {
    await del(url)
    return
  }

  const filePath = path.join(process.cwd(), "public", "uploads", path.basename(url))
  await unlink(filePath).catch((error: NodeJS.ErrnoException) => {
    if (error.code !== "ENOENT") throw error
  })
}