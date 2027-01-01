'use client';

import {useEffect, useState} from 'react';
import Link from 'next/link';
import {Pencil, Plus} from 'lucide-react';
import type {Brand} from '@/api/brandApi';
import type {Category} from '@/api/categoryApi';
import {loadStockItems} from '@/api/stockItemApi';
import type {StockItem} from '@/api/stockItemApi';
import styles from '@/styles/components/StockItemList.module.css';

export default function StockItemList() {
    const [items, setItems] = useState<StockItem[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [brands, setBrands] = useState<Brand[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState('');

    useEffect(() => {
        loadStockItems()
            .then(setItems)
            .catch(() => setLoadError('Could not load stock items.'))
            .finally(() => setIsLoading(false));
    }, []);

    function getCategoryName(categoryId: number) {
        const category = categories.find((category) => category.id === categoryId);
        if (category === undefined) return '-';
        return category.name;
    }

    function getBrandName(brandId: number | null) {
        const brand = brands.find((brand) => brand.id === brandId);
        if (brand === undefined) return 'No brand';
        return brand.name;
    }

    return (
        <section className={styles.page}>
            <header className={styles.heading}>
                <h1>Stock items</h1>

                {/* Opens src/app/admin/products/new/page.tsx, which shows AddProductForm. */}
                <Link href="/admin/products/new" className={styles.addButton}>
                    <Plus size={18} aria-hidden="true"/>
                    Add product
                </Link>
            </header>

            {loadError && <p role="alert">{loadError}</p>}
            {isLoading && <p>Loading stock items...</p>}
            {!isLoading && loadError === '' && items.length === 0 && <p>No stock items yet.</p>}
            <div className={styles.tableContainer}>
                <table className={styles.table}>
                    <thead>
                    <tr>
                        <th scope="col">Product</th>
                        <th scope="col">Category</th>
                        <th scope="col" className={styles.number}>Price (LKR)</th>
                        <th scope="col" className={styles.number}>Quantity</th>
                        <th scope="col">Action</th>
                    </tr>
                    </thead>
                    <tbody>
                    {items.map((item) => (
                        <tr key={item.id}>
                            <td>
                                {item.name}
                                <div className={styles.small}>{item.sku}</div>
                            </td>
                            <td>
                                {item.categoryName}
                                <div className={styles.small}>{item.brandName}</div>
                            </td>
                            <td className={styles.number}>{item.price.toLocaleString('en-US')}</td>
                            <td className={styles.number}>
                                {item.qty}
                                {item.qty === 0 && <div className={styles.outOfStock}>Out of stock</div>}
                                {item.qty > 0 && item.qty <= 5 && <div className={styles.lowStock}>Low stock</div>}
                            </td>
                            <td>
                                <Link
                                    href={`/admin/products/${item.id}/edit`}
                                    className={styles.editLink}
                                    aria-label={`Edit ${item.name}`}
                                >
                                    <Pencil size={18} aria-hidden="true"/>
                                </Link>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}