'use client';

import {useEffect, useRef, useState} from 'react';
import {ImagePlus} from 'lucide-react';
import {imageTypes, maxImageBytes, maxImages, maxTotalImageBytes, readImage} from '@/lib/productImages';
import type {NewImage} from '@/lib/productImages';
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
    const fileInput = useRef<HTMLInputElement>(null);
    const [removedImageKeys, setRemovedImageKeys] = useState<string[]>([]);
    const [newImages, setNewImages] = useState<NewImage[]>([]);
    const [imageError, setImageError] = useState('');
    const [isReading, setIsReading] = useState(false);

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

    // Saved images that the admin did not remove.
    const keptImageKeys = item.imageKeys.filter((key) => !removedImageKeys.includes(key));
    const imageCount = keptImageKeys.length + newImages.length;

    function removeSavedImage(imageKey: string) {
        setRemovedImageKeys([...removedImageKeys, imageKey]);
        setImageError('');
    }

    function removeNewImage(imageToRemove: NewImage) {
        setNewImages(newImages.filter((image) => image !== imageToRemove));
        setImageError('');
    }

    async function selectImages(files: FileList) {
        if (isReading || files.length === 0) return;
        const selectedFiles = Array.from(files);

        // 1. Check the number of images.
        if (imageCount + selectedFiles.length > maxImages) {
            setImageError('Add up to 5 images. Remove an image before adding more.');
            return;
        }

        // 2. Check the type and size of each image.
        let totalBytes = 0;
        for (const image of newImages) {
            totalBytes = totalBytes + image.size;
        }
        for (const file of selectedFiles) {
            const isWrongType = !imageTypes.includes(file.type);
            const isWrongSize = file.size === 0 || file.size > maxImageBytes;
            if (isWrongType || isWrongSize) {
                setImageError('Choose JPEG, PNG, or WebP images up to 2 MB each.');
                return;
            }
            totalBytes = totalBytes + file.size;
        }
        if (totalBytes > maxTotalImageBytes) {
            setImageError('The new images must be 3 MB or less in total.');
            return;
        }

        // 3. Read the images and skip the same file.
        setIsReading(true);
        setImageError('');
        try {
            const addedImages: NewImage[] = [];
            for (const file of selectedFiles) {
                const src = await readImage(file);
                const isSameFile = [...newImages, ...addedImages].some((image) => image.src === src);
                if (isSameFile) {
                    setImageError(file.name + ' is already added.');
                } else {
                    addedImages.push({name: file.name, size: file.size, src: src, file: file});
                }
            }
            setNewImages([...newImages, ...addedImages]);
        } catch {
            setImageError('Could not read the image. Try selecting it again.');
        } finally {
            setIsReading(false);
        }
    }

    return (
        <section className={styles.page}>
            <header className={styles.heading}>
                <h1>Edit Product</h1>
                <Link href="/admin/products" className={styles.back}>Back</Link>
            </header>

            <div className={styles.panel}>
                <div className={styles.fields}>
                    <div
                        className={styles.imagePanel}
                        onDragOver={(event) => event.preventDefault()}
                        onDrop={(event) => {
                            event.preventDefault();
                            void selectImages(event.dataTransfer.files);
                        }}
                    >
                        <ImagePlus size={28} aria-hidden="true"/>
                        <p>Drag and drop up to 5 product images here</p>
                        <input
                            ref={fileInput}
                            type="file"
                            hidden
                            multiple
                            accept={imageTypes.join(',')}
                            onChange={(event) => {
                                if (event.currentTarget.files) void selectImages(event.currentTarget.files);
                                event.currentTarget.value = '';
                            }}
                        />
                        <button
                            type="button"
                            className={styles.imageButton}
                            disabled={isReading}
                            onClick={() => fileInput.current?.click()}
                        >
                            {isReading ? 'Reading images…' : 'Select files'}
                        </button>
                        <p className={styles.imageHint}>JPEG, PNG, or WebP · 2 MB each, 3 MB total for new images</p>
                        <p className={styles.imageHint} role="status">{imageCount} of {maxImages} images selected</p>

                        {imageCount > 0 && (
                            <ul className={styles.imageList}>
                                {/* Images already saved in the backend. */}
                                {keptImageKeys.map((imageKey, index) => (
                                    <li key={imageKey} className={styles.fileDetails}>
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            className={styles.preview}
                                            src={imageBaseUrl + '/' + imageKey}
                                            alt={`Saved image ${index + 1}`}
                                        />
                                        <span>Saved image {index + 1}</span>
                                        <button
                                            type="button"
                                            className={styles.imageButton}
                                            disabled={isReading}
                                            aria-label={`Remove saved image ${index + 1}`}
                                            onClick={() => removeSavedImage(imageKey)}
                                        >
                                            Remove
                                        </button>
                                    </li>
                                ))}

                                {/* Images picked now and not uploaded yet. */}
                                {newImages.map((image, index) => (
                                    <li key={image.src} className={styles.fileDetails}>
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img className={styles.preview} src={image.src} alt={`New image ${index + 1}`}/>
                                        <span>{image.name}</span>
                                        <button
                                            type="button"
                                            className={styles.imageButton}
                                            disabled={isReading}
                                            aria-label={`Remove new image ${index + 1}, ${image.name}`}
                                            onClick={() => removeNewImage(image)}
                                        >
                                            Remove
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {imageError && <p role="alert" className={styles.error}>{imageError}</p>}
                    </div>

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