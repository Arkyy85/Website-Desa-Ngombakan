export interface CloudinaryUploadResult {
  public_id: string
  secure_url: string
  url: string
  format: string
  resource_type: string
  width?: number
  height?: number
  bytes: number
  created_at: string
}

export async function uploadToCloudinary(file: File, folder = "desa"): Promise<CloudinaryUploadResult> {
  const formData = new FormData()
  formData.append("file", file)
  formData.append("folder", folder)

  const response = await fetch("/api/upload", {
    method: "POST",
    body: formData,
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || "Upload failed")
  }

  return response.json()
}

export async function deleteFromCloudinary(publicId: string): Promise<void> {
  const response = await fetch("/api/upload", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ publicId }),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || "Delete failed")
  }
}
