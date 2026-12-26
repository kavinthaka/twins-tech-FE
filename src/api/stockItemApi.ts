// Matches the StockItemRequest record in Spring Boot.
export type StockItemRequest = {
    sku: string;
    name: string;
    description: string;
    categoryId: number;
    brandId: number | null;
    price: number;
    qty: number;
    imageKeys: string[];
    specifications: Record<string, string>;
};

// The saved stock item (only the field we need).
export type SavedStockItem = {
    id: number;
};

const baseUrl = process.env.NEXT_PUBLIC_SPRING_API_URL;

// Matches the StockItemImagesRequest record in Spring Boot.
type StockItemImagesRequest = {
    imageKeys: string[];
};

// PUT /stock-items/{id}/images
export async function saveImageKeys(stockItemId: number, imageKeys: string[]) {
    const request: StockItemImagesRequest = {
        imageKeys: imageKeys,
    };

    const response = await fetch(baseUrl + '/stock-items/' + stockItemId + '/images', {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(request),
    });

    if (!response.ok) {
        throw new Error('The images were uploaded, but their keys could not be saved.');
    }
}

export async function createStockItem(request: StockItemRequest) {
    const response = await fetch(baseUrl + '/stock-items', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(request),
    });

    if (!response.ok) {
        let message = 'Could not save the product.';
        try {
            const errorResult = await response.json();
            if (errorResult.message) {
                message = errorResult.message; // For example: duplicate SKU.
            }
        } catch {
            // The error was not JSON, so keep the default message.
        }
        throw new Error(message);
    }

    const result = await response.json();

    // Spring Boot wraps the saved item inside data.
    const savedItem: SavedStockItem = result.data;
    return savedItem;
}
