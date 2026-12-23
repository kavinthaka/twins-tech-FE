'use client';

import {useRef, useState, type FormEvent} from 'react';
import Link from 'next/link';
import {ArrowLeft, ImagePlus} from 'lucide-react';
import {categories as localCategories} from '@/lib/categories';
import {useCreateProductMutation} from '@/store/api/productsApi';
import styles from '@/styles/components/AddProductForm.module.css';
import SpecificationTable from "@/components/SpecificationTable";

const imageTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'];
const maxImageBytes = 2 * 1024 * 1024;
const maxImages = 5;
const maxTotalImageBytes = 3 * 1024 * 1024;
const localBrands = [
    'AMD', 'Apple', 'Corsair', 'Dell', 'G.Skill', 'Gigabyte',
    'Kingston', 'Lenovo', 'NVIDIA', 'Samsung', 'Seagate', 'Western Digital',
];

function readImage(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(file);
    });
}

type ProductFormProps = {
    apiCategories: {slug: string; label: string}[] | null;
    apiBrands: string[] | null;
};

export default function AddProductForm({apiCategories, apiBrands}: ProductFormProps) {
    // Keep the form usable while the Spring Boot database is empty.
    const categories = apiCategories?.length ? apiCategories : localCategories;
    const brands = apiBrands?.length ? apiBrands : localBrands;
    const [createProduct, {isLoading}] = useCreateProductMutation();
    const fileInput = useRef<HTMLInputElement>(null);
    const [images, setImages] = useState<{name: string; src: string; size: number}[]>([]);
    const [imageError, setImageError] = useState('');
    const [isReading, setIsReading] = useState(false);
    const [error, setError] = useState('');
    const [savedId, setSavedId] = useState<number>();

    async function selectImages(files: FileList) {
        if (isLoading || isReading || files.length === 0) return;
        const selected = Array.from(files);
        if (images.length + selected.length > maxImages) {
            setImageError('Add up to 5 images. Remove an image before adding more.');
            return;
        }
        if (selected.some((file) => !imageTypes.includes(file.type) || file.size === 0 || file.size > maxImageBytes)) {
            setImageError('Choose JPEG, PNG, WebP, GIF, or AVIF images up to 2 MB each.');
            return;
        }
        const totalBytes = [...images, ...selected].reduce((total, image) => total + image.size, 0);
        if (totalBytes > maxTotalImageBytes) {
            setImageError('The selected images must be 3 MB or less in total.');
            return;
        }

        setIsReading(true);
        setImageError('');
        setError('');
        try {
            const added = await Promise.all(selected.map(async (file) => ({
                name: file.name,
                size: file.size,
                src: await readImage(file),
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
        const name = String(data.get('name')).trim();
        const brand = String(data.get('brand')).trim();
        const stock = String(data.get('stock'));
        setError('');
        setSavedId(undefined);

        if (!name) {
            setError('Enter a product name.');
            return;
        }
        if (images.length === 0) {
            setImageError('Select or drop a product image before saving.');
            return;
        }

        try {
            const saved = await createProduct({
                name,
                description: String(data.get('description')).trim(),
                category: String(data.get('category')),
                brand: brand || undefined,
                price: Number(data.get('price')),
                qty: stock === '' ? undefined : Number(stock),
                imageUrls: images.map((image) => image.src),
            }).unwrap();
            form.reset();
            setImages([]);
            setImageError('');
            setSavedId(saved.id);
        } catch {
            setError('Could not save the product. Check your connection and try again.');
        }
    }

    return (
        <section className={styles.page}>
            <header className={styles.heading}>
                <h1>Add Product</h1>
                <Link href="/" className={styles.back}><ArrowLeft size={16} aria-hidden="true"/>Back</Link>
            </header>
            <form className={styles.panel} onSubmit={handleSubmit}>
                {!apiCategories?.length && (
                    <p>{apiCategories ? 'No active categories found.' : 'Could not load categories.'} Using local categories.</p>
                )}
                {!apiBrands?.length && (
                    <p>{apiBrands ? 'No brands found.' : 'Could not load brands.'} Using local brands.</p>
                )}
                {!process.env.NEXT_PUBLIC_API_BASE_URL && <p>Products are saved in this browser only.</p>}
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
                        <p className={styles.imageHint}>JPEG, PNG, WebP, GIF, or AVIF · 2 MB each, 3 MB total</p>
                        <p className={styles.imageHint} role="status">{images.length} of {maxImages} images selected</p>
                        {images.length > 0 && (
                            <ul className={styles.imageList}>
                                {images.map((image, index) => (
                                    <li className={styles.fileDetails} key={index}>
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img className={styles.preview} src={image.src} alt={`Product image ${index + 1}`}/>
                                        <span>{image.name}</span>
                                        <button className={styles.imageButton} type="button"
                                                aria-label={`Remove image ${index + 1}, ${image.name}`}
                                                onClick={() => {
                                                    setImages((current) => current.filter((_, position) => position !== index));
                                                    setImageError('');
                                                }}>Remove</button>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {imageError && <p role="alert" className={styles.error}>{imageError}</p>}
                    </div>
                    <div className={styles.row}>
                        <label>Product name <input name="name" required maxLength={150}/></label>
                        <label>Category
                            <select name="category" required defaultValue="">
                                <option value="">Select a category</option>
                                {categories.map(({slug, label}) => <option key={slug}>{label}</option>)}
                            </select>
                        </label>
                    </div>
                    <label>Description <textarea name="description" rows={6}/></label>
                    <div className={styles.row}>
                        <label>Stock quantity <input name="stock" type="number" min="0" step="1"/></label>
                        <label>Brand
                            <select name="brand" defaultValue="">
                                <option value="">Select a brand</option>
                                {brands.map((brand) => <option key={brand}>{brand}</option>)}
                            </select>
                        </label>
                    </div>
                    <div className={styles.row}>
                        <label>Price (LKR) <input name="price" type="number" min="0" step="0.01" required/></label>
                    </div>


                    <SpecificationTable />

                    <div className={styles.actions}>
                        <button type="submit">{isLoading ? 'Saving…' : 'Save product'}</button>
                    </div>
                </fieldset>
                {error && <p role="alert" className={styles.error}>{error}</p>}
                <div role="status">
                    {savedId !== undefined &&
                        <p>Product saved. <Link href={`/products/${savedId}`}>View product</Link></p>}
                </div>
            </form>
        </section>

    );
}
