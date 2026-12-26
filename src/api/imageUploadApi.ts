// Matches the ImageUpload record in Spring Boot.
type ImageUpload = {
    contentType: string;
    bytes: number;
};

// Matches the ImageTicket record in Spring Boot.
export type ImageTicket = {
    id: string;
    uploadUrl: string;
    imageKey: string;
};

// 5 MB, the same limit as the backend.
export const MAX_IMAGE_BYTES = 5242880;

// const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
const baseUrl = process.env.NEXT_PUBLIC_SPRING_API_URL;

// Ask the backend for one ticket per image.
export async function getUploadUrls(stockItemId: number, files: File[]) {
    const uploads: ImageUpload[] = files.map((file) => ({
        contentType: file.type,
        bytes: file.size,
    }));
    console.log('baseUrl', baseUrl);
    const response = await fetch(baseUrl + '/stock-items/'+ stockItemId + '/images/presign/batch', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(uploads),
    });

    if (!response.ok) {
        throw new Error('Could not get image upload URLs.');
    }

    const result = await response.json();
    const tickets: ImageTicket[] = result.data;
    return tickets;
}

export async function uploadFile(uploadUrl: string, file: File) {
    const response = await fetch(uploadUrl, {
        method: 'PUT',
        headers: {'Content-Type': file.type, 'If-None-Match': '*'},
        body: file,
    });

    if (!response.ok) {
        throw new Error('Could not upload ' + file.name);
    }
}