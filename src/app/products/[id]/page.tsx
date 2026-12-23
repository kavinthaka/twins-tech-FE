'use client';

import { useState } from 'react';
import {useParams} from 'next/navigation';
import Link from 'next/link';
import {categorySlug} from '@/lib/categories';
import {useGetProductByIdQuery} from '@/store/api/productsApi';
import {useAppDispatch} from '@/store';
import {addToCart} from '@/store/cartSlice';
import styles from '@/styles/pages/ProductDetailPage.module.css';

export default function ProductDetailPage() {
    // The ID in /products/[id] comes from the URL as text.
    const params = useParams();
    const id = Number(params?.id);
    // Skip the API request if the URL contains an invalid product ID.
    const {data: product, isLoading, isError} = useGetProductByIdQuery(id, {
        skip: !Number.isSafeInteger(id) || id <= 0,
    });
    const dispatch = useAppDispatch();
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);



    if (isLoading) return <p>Loading…</p>;
    if (isError || !product) return <p>Product not found.</p>;

    const images = product.imageUrls;
    // Fall back to the first image if the selected image is no longer available.
    const activeImageIndex = selectedImageIndex < images.length ? selectedImageIndex : 0;
    const activeImage = images[activeImageIndex];

    return (
        <div className={styles.page}>
            <Link href={`/category/${categorySlug(product.category)}`}>
                ← Back to {product.category}
            </Link>

            <div className={styles.layout}>
                <section className={`${styles.panel} ${styles.productPanel}`}>
                    <div className={styles.gallery}>
                        {activeImage ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                                src={activeImage}
                                alt={`${product.name} — image ${activeImageIndex + 1}`}
                                className={styles.productImage}
                            />
                        ) : (
                            <p className={styles.imagePlaceholder}>No product image available</p>
                        )}

                        {images.length > 1 && (
                            <div className={styles.thumbnails} role="group" aria-label="Product images">
                                {images.map((imageUrl, index) => (
                                    <button
                                        key={`${imageUrl}-${index}`}
                                        type="button"
                                        className={styles.thumbnail}
                                        aria-label={`Show image ${index + 1} of ${images.length}`}
                                        aria-pressed={index === activeImageIndex}
                                        onClick={() => setSelectedImageIndex(index)}
                                    >
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={imageUrl} alt="" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className={styles.details}>
                        <h1>{product.name}</h1>
                        <p>{product.description}</p>
                        <p>{product.category}</p>
                    </div>
                </section>

                <aside className={styles.panel} aria-labelledby="order-summary-heading">
                    <h2 id="order-summary-heading">Order summary</h2>
                    <p>
                        <strong>${product.price.toFixed(2)}</strong>
                    </p>
                    {product.qty !== undefined && <p>{product.qty} in stock</p>}

                    <button
                        type="button"
                        className={styles.cartButton}
                        onClick={() => dispatch(addToCart(product))}
                        disabled={product.qty !== undefined && product.qty <= 0}
                    >
                        Add to cart
                    </button>
                </aside>

                <details className={`${styles.panel} ${styles.specifications}`}>
                    <summary>Specifications</summary>

                    <dl>
                        {product.brand && (
                            <div>
                                <dt>Brand</dt>
                                <dd>{product.brand}</dd>
                            </div>
                        )}

                        <div>
                            <dt>Category</dt>
                            <dd>{product.category}</dd>
                        </div>
                    </dl>
                </details>
            </div>
        </div>
    );
}
