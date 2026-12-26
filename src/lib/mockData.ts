import {Product} from "@/types";

const productsByCategory: Record<string, Omit<Product, 'category'>[]> = {
    'Ram': [
        {
            id: 1,
            name: 'Corsair Vengeance RGB 16GB DDR5',
            description: 'Corsair Vengeance RGB 16GB DDR5',
            brand: 'Corsair',
            imageUrls: ['/products/ram/corsair-ddr5.jpg','/products/ram/kingston-fury.jpg','/products/ram/corsair-ddr5.jpg','/products/ram/corsair-ddr5.jpg'],
            price: 89.99,
            oldPrice: 99.99,
            qty: 5,
            rating: 4,
        },
        {
            id: 2,
            name: 'Kingston Fury Beast 32GB DDR5',
            description: 'Kingston Fury Beast 32GB DDR5',
            brand: 'Kingston',
            imageUrls: ['/products/ram/kingston-fury.jpg', '/products/ram/kingston-fury.jpg', '/products/ram/kingston-fury.jpg'],
            price: 119.99,
            oldPrice: 139.99,
            qty: 5,
            rating: 4,
        },
        {
            id: 3,
            name: 'G.Skill Trident Z 16GB',
            description: 'G.Skill Trident Z 16GB',
            brand: 'G.Skill',
            imageUrls: ['/products/ram/trident-z.jpg', '/products/ram/trident-z.jpg', '/products/ram/trident-z.jpg'],
            price: 74.99,
            oldPrice: 84.99,
            qty: 5,
            rating: 5,
        },
    ],

    'Graphic Cards': [
        {
            id: 101,
            name: 'NVIDIA RTX 4070 Ti',
            description: 'NVIDIA RTX 4070 Ti',
            brand: 'NVIDIA',
            imageUrls: ['/products/gpu/rtx4070ti.jpg', '/products/gpu/rtx4070ti.jpg', '/products/gpu/rtx4070ti.jpg'],
            price: 799.99,
            oldPrice: 899.99,
            qty: 5,
            rating: 5,
        },
        {
            id: 102,
            name: 'RTX 4060 Gaming OC',
            description: 'RTX 4060 Gaming OC',
            brand: 'Gigabyte',
            imageUrls: ['/products/gpu/rtx4060.jpg', '/products/gpu/rtx4060.jpg', '/products/gpu/rtx4060.jpg'],
            price: 499.99,
            oldPrice: 559.99,
            qty: 5,
            rating: 4,
        },
        {
            id: 103,
            name: 'Radeon RX 7800 XT',
            description: 'Radeon RX 7800 XT',
            brand: 'AMD',
            imageUrls: ['/products/gpu/rx7800xt.jpg', '/products/gpu/rx7800xt.jpg', '/products/gpu/rx7800xt.jpg'],
            price: 649.99,
            oldPrice: 719.99,
            qty: 5,
            rating: 5,
        },
    ],

    'Laptops': [
        {
            id: 201,
            name: 'Dell XPS 15',
            description: 'Dell XPS 15',
            brand: 'Dell',
            imageUrls: ['/products/laptops/dell-xps.jpg', '/products/laptops/dell-xps.jpg', "/products/laptops/dell-xps.jpg"],
            price: 1499.99,
            oldPrice: 1699.99,
            qty: 5,
            rating: 5,
        },
        {
            id: 202,
            name: 'MacBook Pro M3',
            description: 'MacBook Pro M3',
            brand: 'Apple',
            imageUrls: ['/products/laptops/macbook-m3.jpg', '/products/laptops/macbook-m3.jpg', "/products/laptops/macbook-m3.jpg"],
            price: 1999.99,
            oldPrice: 2199.99,
            qty: 5,
            rating: 5,
        },
        {
            id: 203,
            name: 'Lenovo ThinkPad X1',
            description: 'Lenovo ThinkPad X1',
            brand: 'Lenovo',
            imageUrls: ['/products/laptops/thinkpad-x1.jpg', '/products/laptops/thinkpad-x1.jpg', "/products/laptops/thinkpad-x1.jpg"],
            price: 1349.99,
            oldPrice: 1499.99,
            qty: 5,
            rating: 4,
        },
    ],

    'Hard Disks': [
        {
            id: 301,
            name: 'Samsung 980 Pro 1TB SSD',
            description: 'Samsung 980 Pro 1TB SSD',
            brand: 'Samsung',
            imageUrls: ['/products/storage/980pro.jpg', '/products/storage/980pro.jpg', '/products/storage/980pro.jpg'],
            price: 99.99,
            oldPrice: 119.99,
            qty: 5,
            rating: 5,
        },
        {
            id: 302,
            name: 'WD Black SN850X 2TB',
            description: 'WD Black SN850X 2TB',
            brand: 'Western Digital',
            imageUrls: ['/products/storage/sn850x.jpg', '/products/storage/sn850x.jpg', '/products/storage/sn850x.jpg'],
            price: 169.99,
            oldPrice: 189.99,
            qty: 5,
            rating: 5,
        },
        {
            id: 303,
            name: 'Seagate Barracuda 4TB',
            description: 'Seagate Barracuda 4TB',
            brand: 'Seagate',
            imageUrls: ['/products/storage/barracuda.jpg', '/products/storage/barracuda.jpg', '/products/storage/barracuda.jpg'],
            price: 89.99,
            oldPrice: 99.99,
            qty: 5,
            rating: 4,
        },
    ],
};

export const mockProducts: Product[] = Object.entries(productsByCategory).flatMap(
    ([category, products]) => products.map((product) => ({ ...product, category })),
);

// Sample options for the Add Product form, used when the API returns nothing.
export const mockCategories: { id: number; label: string }[] = [
    {id: 1, label: 'Ram'},
    {id: 2, label: 'Graphic Cards'},
    {id: 3, label: 'Laptops'},
    {id: 4, label: 'Hard Disks'},
];

export const mockBrands: { id: number; name: string }[] = [
    {id: 1, name: 'Corsair'},
    {id: 2, name: 'Kingston'},
    {id: 3, name: 'NVIDIA'},
    {id: 4, name: 'AMD'},
    {id: 5, name: 'Dell'},
    {id: 6, name: 'Samsung'},
];
