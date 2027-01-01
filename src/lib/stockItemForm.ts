import type {StockItem, StockItemRequest} from '@/api/stockItemApi';

// Inputs hold text, so the numbers are text here.
export type StockItemFormValues = {
    sku: string;
    name: string;
    description: string;
    categoryId: string;
    brandId: string; // Empty text means no brand.
    price: string;
    qty: string;
};

export const emptyStockItemValues: StockItemFormValues = {
    sku: '',
    name: '',
    description: '',
    categoryId: '',
    brandId: '',
    price: '',
    qty: '',
};

// Turns a saved stock item into text for the inputs.
export function toStockItemFormValues(item: StockItem) {
    let brandId = '';
    if (item.brandId !== null) {
        brandId = String(item.brandId);
    }

    const values: StockItemFormValues = {
        sku: item.sku,
        name: item.name,
        description: item.description,
        categoryId: String(item.categoryId),
        brandId: brandId,
        price: String(item.price),
        qty: String(item.qty),
    };
    return values;
}

