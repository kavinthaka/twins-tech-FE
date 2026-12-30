export type Brand = {
    id: number;
    name: string;
};

const baseUrl = process.env.NEXT_PUBLIC_SPRING_API_URL;

// Show the backend message, for example "Brand name already exists".
async function checkResponse(response: Response) {
    if (response.ok) return;

    let message = 'Something went wrong. Please try again.';
    try {
        const errorResult = await response.json();
        if (errorResult.message) {
            message = errorResult.message;
        }
    } catch {
        // The error was not JSON, so keep the default message.
    }
    throw new Error(message);
}

export async function loadBrands() {
    const response = await fetch(baseUrl + '/brands');
    await checkResponse(response);
    const result = await response.json();
    const brands: Brand[] = result.data;
    return brands;
}

export async function createBrand(name: string) {
    const response = await fetch(baseUrl + '/brands', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({name: name}),
    });
    await checkResponse(response);
    const result = await response.json();
    const brand: Brand = result.data;
    return brand;
}

export async function updateBrand(id: number, name: string) {
    const response = await fetch(baseUrl + '/brands/' + id, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({name: name}),
    });
    await checkResponse(response);
    const result = await response.json();
    const brand: Brand = result.data;
    return brand;
}

export async function deleteBrand(id: number) {
    const response = await fetch(baseUrl + '/brands/' + id, {method: 'DELETE'});
    await checkResponse(response);
}