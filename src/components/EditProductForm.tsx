'use client';

import {useEffect, useState} from 'react';
import Link from 'next/link';
import {loadStockItem} from '@/api/stockItemApi';
import type {StockItem} from '@/api/stockItemApi';
import SpecificationTable from '@/components/SpecificationTable';
import type {SpecificationGroup} from '@/components/SpecificationTable';
import StockItemFields from '@/components/StockItemFields';
import {emptyStockItemValues, toStockItemFormValues} from '@/lib/stockItemForm';
import type {StockItemFormValues} from '@/lib/stockItemForm';
import styles from '@/styles/components/AddProductForm.module.css';

const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

type EditProductFormProps = {
    stockItemId: number;
    categories: { id: number; label: string }[];
    brands: { id: number; name: string }[];
};

// Turns { RAM: "16 GB" } into the rows used by the table.
function toSpecificationGroup(specifications: Record<string, string>) {
    const group: SpecificationGroup = {title: 'Specifications', rows: []};
    for (const name of Object.keys(specifications)) {
        group.rows.push([name, String(specifications[name])]);
    }
    return group;
}

export default function EditProductForm({stockItemId, categories, brands}: EditProductFormProps) {
    const [item, setItem] = useState<StockItem | null>(null);
    const [values, setValues] = useState<StockItemFormValues>(emptyStockItemValues);
    const [loadError, setLoadError] = useState('');

    useEffect(() => {
        loadStockItem(stockItemId)
            .then((loadedItem) => {
                setItem(loadedItem);
                setValues(toStockItemFormValues(loadedItem));
            })
            .catch(() => setLoadError('Could not load the stock item.'));
    }, [stockItemId]);

    if (loadError !== '') return <p role="alert">{loadError}</p>;
    if (item === null) return <p>Loading stock item...</p>;

    // The list has only active categories, so add this item's category if it is missing.
    const categoryOptions = [...categories];
    const hasCategory = categories.some((category) => category.id === item.categoryId);
    if (!hasCategory) {
        categoryOptions.push({id: item.categoryId, label: item.categoryName});
    }

    return (
        <section className={styles.page}>
            <header className={styles.heading}>
                <h1>Edit Product</h1>
                <Link href="/admin/products" className={styles.back}>Back</Link>
            </header>

            <div className={styles.panel}>
                <div className={styles.fields}>
                    <ul className={styles.imageList}>
                        {item.imageKeys.map((imageKey, index) => (
                            <li key={imageKey} className={styles.fileDetails}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    className={styles.preview}
                                    src={imageBaseUrl + '/' + imageKey}
                                    alt={`Product image ${index + 1}`}
                                />
                            </li>
                        ))}
                    </ul>

                    <StockItemFields
                        values={values}
                        categories={categoryOptions}
                        brands={brands}
                        onChange={setValues}
                    />

                    <SpecificationTable initialGroup={toSpecificationGroup(item.specifications)}/>
                </div>
            </div>
        </section>
    );
}