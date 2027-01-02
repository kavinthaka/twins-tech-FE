export const imageTypes = ['image/jpeg', 'image/png', 'image/webp'];
export const maxImageBytes = 2 * 1024 * 1024;
export const maxImages = 5;
export const maxTotalImageBytes = 3 * 1024 * 1024;

// An image the admin picked that is not uploaded yet.
export type NewImage = {
    name: string;
    size: number;
    src: string;
    file: File;
};

// Reads the file as text, so the browser can show a preview.
export function readImage(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(file);
    });
}