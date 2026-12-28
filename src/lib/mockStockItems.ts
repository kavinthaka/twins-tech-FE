export type StockItem = {
    id: number;
    sku: string;
    name: string;
    category: string;
    brand: string;
    price: number;
    qty: number;
};

// Sample items, used until the backend list is connected.
export const mockStockItems: StockItem[] = [
    {id: 1, sku: 'RAM-COR-16D5', name: 'Corsair Vengeance RGB 16GB DDR5', category: 'Ram', brand: 'Corsair', price: 28500, qty: 24},
    {id: 2, sku: 'GPU-NVD-4070T', name: 'NVIDIA RTX 4070 Ti', category: 'Graphic Cards', brand: 'NVIDIA', price: 289000, qty: 3},
    {id: 3, sku: 'LAP-DEL-XPS15', name: 'Dell XPS 15', category: 'Laptops', brand: 'Dell', price: 565000, qty: 8},
    {id: 4, sku: 'SSD-SAM-980P1', name: 'Samsung 980 Pro 1TB SSD', category: 'Hard Disks', brand: 'Samsung', price: 38900, qty: 0},
];