export type Category = {
    id: number;
    parentId: number | null;
    name: string;
    slug: string;
    displayOrder: number;
    active: boolean;
};

// The fields we send. The backend creates the id.
export type CategoryInput = {
    parentId: number | null;
    name: string;
    slug: string;
    displayOrder: number;
    active: boolean;
};

const baseUrl = process.env.NEXT_PUBLIC_SPRING_API_URL;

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

export async function loadCategories() {
    const response = await fetch(baseUrl + '/categories');
    await checkResponse(response);
    const result = await response.json();
    const categories: Category[] = result.data;
    return categories;
}

export async function createCategory(input: CategoryInput) {
    const response = await fetch(baseUrl + '/categories', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(input),
    });
    await checkResponse(response);
    const result = await response.json();
    const category: Category = result.data;
    return category;
}

export async function updateCategory(id: number, input: CategoryInput) {
    const response = await fetch(baseUrl + '/categories/' + id, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(input),
    });
    await checkResponse(response);
    const result = await response.json();
    const category: Category = result.data;
    return category;
}

export async function deleteCategory(id: number) {
    const response = await fetch(baseUrl + '/categories/' + id, {method: 'DELETE'});
    await checkResponse(response);
}