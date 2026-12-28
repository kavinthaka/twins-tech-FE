'use client';

import {useRef, useState, type FormEvent} from 'react';
import Link from 'next/link';
import {ArrowLeft, ImagePlus} from 'lucide-react';
import {createStockItem, saveImageKeys} from '@/api/stockItemApi';
import styles from '@/styles/components/AddProductForm.module.css';
import SpecificationTable, {type SpecificationGroup} from "@/components/SpecificationTable";
import {getUploadUrls, uploadFile, type ImageTicket} from "@/api/imageUploadApi";
import Toast from "@/components/Toast";
import {mockBrands, mockCategories} from '@/lib/mockData';

const imageTypes = ['image/jpeg', 'image/png', 'image/webp'];
const maxImageBytes = 2 * 1024 * 1024;
const maxImages = 5;
const maxTotalImageBytes = 3 * 1024 * 1024;

function readImage(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(file);
    });
}

// Convert the specification table into one { name: value } object for the Java Map.
function readSpecifications(text: string) {
    const groups: SpecificationGroup[] = JSON.parse(text);
    const specifications: Record<string, string> = {};

    for (const group of groups) {
        for (const [name, value] of group.rows) {
            specifications[name] = value;
        }
    }
    return specifications;
}

type ProductFormProps = {
    apiCategories: { id: number; label: string }[] | null;
    apiBrands: { id: number; name: string }[] | null;
};

export default function AddProductForm({apiCategories, apiBrands}: ProductFormProps) {
    // For now, use mock options when the API fails or returns an empty list.
    let categories = mockCategories;
    if (apiCategories !== null && apiCategories.length > 0) {
        categories = apiCategories;
    }

    let brands = mockBrands;
    if (apiBrands !== null && apiBrands.length > 0) {
        brands = apiBrands;
    }

    const [isLoading, setIsLoading] = useState(false);
    const fileInput = useRef<HTMLInputElement>(null);
    const [images, setImages] = useState<{ name: string; src: string; size: number, file: File }[]>([]);
    const [imageError, setImageError] = useState('');
    const [isReading, setIsReading] = useState(false);
    const [isSaved, setIsSaved] = useState(false);
    // Set when the stock item was saved but its images failed.
    const [savedStockItemId, setSavedStockItemId] = useState<number | null>(null);

    const [skuError, setSkuError] = useState('');
    const [nameError, setNameError] = useState('');
    const [serverError, setServerError] = useState('');

    async function selectImages(files: FileList) {
        if (isLoading || isReading || files.length === 0) return;
        const selected = Array.from(files);
        if (images.length + selected.length > maxImages) {
            setImageError('Add up to 5 images. Remove an image before adding more.');
            return;
        }
        if (selected.some((file) => !imageTypes.includes(file.type) || file.size === 0 || file.size > maxImageBytes)) {
            setImageError('Choose JPEG, PNG, or WebP images up to 2 MB each.');
            return;
        }
        const totalBytes = [...images, ...selected].reduce((total, image) => total + image.size, 0);
        if (totalBytes > maxTotalImageBytes) {
            setImageError('The selected images must be 3 MB or less in total.');
            return;
        }

        setIsReading(true);
        setImageError('');
        setServerError('');
        try {
            const added = await Promise.all(selected.map(async (file) => ({
                name: file.name,
                size: file.size,
                src: await readImage(file),
                file: file,
            })));
            setImages((current) => [...current, ...added]);
        } catch {
            setImageError('Could not read the image. Try selecting it again.');
        } finally {
            setIsReading(false);
        }
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (isReading || isLoading) return;
        const form = event.currentTarget;
        const data = new FormData(form);
        const sku = String(data.get('sku')).trim();
        const name = String(data.get('name')).trim();
        const brand = String(data.get('brand')).trim();
        const stock = String(data.get('stock'));
        setSkuError('');
        setNameError('');
        setServerError('');
        setIsSaved(false);

        if (!sku) {
            setSkuError('Enter a SKU.');
            return;
        }
        if (!name) {
            setNameError('Enter a product name.');
            return;
        }
        if (images.length === 0) {
            setImageError('Select or drop a product image before saving.');
            return;
        }

        setIsLoading(true);
        try {

            let stockItemId = savedStockItemId;

            if (stockItemId === null) {
                // Brand is optional, so send null when nothing is selected.
                let brandId = null;
                if (brand !== '') {
                    brandId = Number(brand);
                }

                const savedItem = await createStockItem({
                    sku: sku,
                    name: name,
                    description: String(data.get('description')).trim(),
                    categoryId: Number(data.get('category')),
                    brandId: brandId,
                    price: Number(data.get('price')),
                    qty: Number(stock),
                    imageKeys: [], // saved in part 4
                    specifications: readSpecifications(String(data.get('specifications'))),
                });

                stockItemId = savedItem.id;
                setSavedStockItemId(stockItemId);
            }

            // 1. Get one ticket per image.
            const files = images.map((image) => image.file);
            const tickets: ImageTicket[] = await getUploadUrls(stockItemId, files);

            // 2. Stop if a ticket is missing.
            if (tickets.length !== files.length) {
                throw new Error('The number of tickets does not match the images.');
            }

            // 3. Upload the images one by one and keep their keys.
            const imageKeys: string[] = [];
            for (let i = 0; i < files.length; i++) {
                await uploadFile(tickets[i].uploadUrl, files[i]);
                imageKeys.push(tickets[i].imageKey);
            }

            // 4. Save the keys on the stock item.
            await saveImageKeys(stockItemId, imageKeys);

            form.reset();
            setImages([]);
            setSavedStockItemId(null);
            setIsSaved(true);
        } catch (error) {
            if (error instanceof Error) {
                setServerError(error.message);
            } else {
                setServerError('Could not save the product.');
            }
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <section className={styles.page}>
            <header className={styles.heading}>
                <h1>Add Product</h1>
                {/*<Link href="/" className={styles.back}><ArrowLeft size={16} aria-hidden="true"/>Back</Link>*/}
                <Link href="/admin/products" className={styles.back}>Back</Link>
            </header>
            <Toast message={serverError} onClose={() => setServerError('')}/>
            <form className={styles.panel} onSubmit={handleSubmit}>
                {!apiCategories?.length && (
                    <p>{apiCategories ? 'No active categories found.' : 'Could not load categories.'}</p>
                )}
                {!apiBrands?.length && (
                    <p>{apiBrands ? 'No brands found.' : 'Could not load brands.'}</p>
                )}
                <fieldset disabled={isLoading || isReading} className={styles.fields}>
                    <div className={styles.imagePanel}
                         onDragOver={(event) => event.preventDefault()}
                         onDrop={(event) => {
                             event.preventDefault();
                             void selectImages(event.dataTransfer.files);
                         }}>
                        <ImagePlus size={28} aria-hidden="true"/>
                        <p>Drag and drop up to 5 product images here</p>
                        <input ref={fileInput} type="file" hidden multiple accept={imageTypes.join(',')}
                               onChange={(event) => {
                                   if (event.currentTarget.files) void selectImages(event.currentTarget.files);
                                   event.currentTarget.value = '';
                               }}/>
                        <button className={styles.imageButton} type="button"
                                onClick={() => fileInput.current?.click()}>
                            {isReading ? 'Reading images…' : 'Select files'}
                        </button>
                        <p className={styles.imageHint}>JPEG, PNG, or WebP · 2 MB each, 3 MB total</p>
                        <p className={styles.imageHint} role="status">{images.length} of {maxImages} images selected</p>
                        {images.length > 0 && (
                            <ul className={styles.imageList}>
                                {images.map((image, index) => (
                                    <li className={styles.fileDetails} key={index}>
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img className={styles.preview} src={image.src}
                                             alt={`Product image ${index + 1}`}/>
                                        <span>{image.name}</span>
                                        <button className={styles.imageButton} type="button"
                                                aria-label={`Remove image ${index + 1}, ${image.name}`}
                                                onClick={() => {
                                                    setImages((current) => current.filter((_, position) => position !== index));
                                                    setImageError('');
                                                }}>Remove
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {imageError && <p role="alert" className={styles.error}>{imageError}</p>}
                    </div>
                    <div className={styles.row}>
                        <div>
                            <label>Product name <input name="name" required maxLength={150}/></label>
                            {nameError && <p role="alert" className={styles.error}>{nameError}</p>}
                        </div>
                        <label>Category
                            <select name="category" required defaultValue="">
                                <option value="">Select a category</option>
                                {categories.map((category) => (
                                    <option key={category.id} value={category.id}>{category.label}</option>
                                ))}
                            </select>
                        </label>
                    </div>
                    <label>Description <textarea name="description" rows={6}/></label>
                    <div className={styles.row}>
                        <label>Stock quantity <input name="stock" type="number" min="0" step="1"/></label>
                        <label>Brand
                            <select name="brand" defaultValue="">
                                <option value="">Select a brand</option>
                                {brands.map((brand) => (
                                    <option key={brand.id} value={brand.id}>{brand.name}</option>
                                ))}
                            </select>
                        </label>
                    </div>
                    <div className={styles.row}>
                        <label>Price (LKR) <input name="price" type="number" min="0" step="0.01" required/></label>
                        <div>
                            <label>SKU <input name="sku" required maxLength={50}/></label>
                            {skuError && <p role="alert" className={styles.error}>{skuError}</p>}
                        </div>
                    </div>


                    <SpecificationTable/>

                    <div className={styles.actions}>
                        <button type="submit" disabled={isLoading}>{isLoading ? 'Saving…' : 'Save product'}</button>
                    </div>
                </fieldset>
                {savedStockItemId !== null && !isLoading && (
                    <p>The product was saved, but its images were not. Click Save product again to retry the images.</p>
                )}
                <div role="status">
                    {isSaved && <p>Product saved.</p>}
                </div>
            </form>
        </section>

    );
}
