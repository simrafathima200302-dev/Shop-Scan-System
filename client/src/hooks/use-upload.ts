import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useUploadImage() {
  return useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('image', file);

      const res = await fetch(api.uploads.create.path, {
        method: api.uploads.create.method,
        body: formData,
        credentials: "include",
      });
      
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to upload image");
      }
      
      return data as { url: string };
    },
  });
}
