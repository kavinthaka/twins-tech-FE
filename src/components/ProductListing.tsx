'use client';

import styles from '@/styles/components/ProductListing.module.css';
import {useRef, useState} from 'react';

import FilterPanel from '@/components/FilterPanel';
import ProductToolbar from '@/components/ProductToolbar';
import Pagination from '@/components/Pagination';
import {ProductCard} from '@/components/ProductCard';
import type {Product} from '@/types';

type ProductListingProps = {
    products: Product[];
    onAddToCart: (product: Product) => void;
};

const pageSize = 12;

export default function ProductListing({products, onAddToCart}: ProductListingProps) {
    const [page, setPage] = useState(1);
    const [view, setView] = useState('grid4');
    const resultsSummary = useRef<HTMLParagraphElement>(null);

    const totalPages = Math.ceil(products.length / pageSize);
    const currentPage = Math.min(page, Math.max(1, totalPages));
    const start = (currentPage - 1) * pageSize;
    const end = Math.min(start + pageSize, products.length);

    return (
        <div className={styles.listing}>
            <div className={styles.layout}>
                <FilterPanel/>

                <div className={styles.results}>
                    <ProductToolbar
                        view={view}
                        setView={setView}
                    />

                    <p ref={resultsSummary} tabIndex={-1} aria-live="polite" className={styles.summary}>
                        {products.length > 0
                            ? `Showing ${start + 1}–${end} of ${products.length} products`
                            : 'No products to show.'}
                    </p>

                    <div
                        className={styles.grid} data-view={view}
                    >
                        {products.slice(start, end).map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onAddToCart={onAddToCart}
                            />
                        ))}
                    </div>

                    {totalPages > 0 && (
                        <div className={styles.pagination}>
                            <Pagination
                                page={currentPage}
                                totalPages={totalPages}
                                onChange={(nextPage) => {
                                    setPage(nextPage);
                                    resultsSummary.current?.focus({preventScroll: true});
                                    resultsSummary.current?.scrollIntoView({block: 'start'});
                                }}
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
