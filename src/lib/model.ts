import { Store, Design } from "@/data/seed";
export const STORAGE_KEY = "gic-marketplace-v1";
export const uid = (prefix: string) =>
  `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
export function publicDesigns(s: Store): Design[] {
  return s.designs.filter(
    (d) =>
      d.status === "approved" &&
      s.vendors.some((v) => v.id === d.vendorId && v.status === "approved") &&
      s.categories.some((c) => c.id === d.categoryId && c.active),
  );
}
export function visibleEnquiries(s: Store, role: string, id: string) {
  return s.enquiries.filter(
    (e) =>
      role === "admin" ||
      (role === "vendor" ? e.vendorId === id : e.customerId === id),
  );
}
export function deleteCategory(s: Store, id: string) {
  if (s.designs.some((d) => d.categoryId === id))
    throw new Error(
      "Reassign associated designs before removing this category.",
    );
  return { ...s, categories: s.categories.filter((c) => c.id !== id) };
}
export function storeSafely(s: Store) {
  const json = JSON.stringify(s);
  try {
    localStorage.setItem(STORAGE_KEY, json);
  } catch {
    throw new Error(
      "Browser storage is full. Choose smaller images or remove an unused upload. Your changes were not saved.",
    );
  }
}
export async function imageData(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("Choose an image file.");
  if (file.size > 12 * 1024 * 1024)
    throw new Error("Please choose an image smaller than 12 MB.");
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Unable to read image."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Unable to open image."));
      img.onload = () => {
        const ratio = Math.min(1, 1200 / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = img.width * ratio;
        canvas.height = img.height * ratio;
        canvas
          .getContext("2d")!
          .drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/webp", 0.75));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
