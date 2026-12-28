'use client';

import {useState} from 'react';
import {Plus} from 'lucide-react';
import AddBrandPopup from '@/components/AddBrandPopup';
import {mockBrands} from '@/lib/mockData';
import styles from '@/styles/components/AdminList.module.css';

export default function BrandList() {
    // Sample names, used until the backend is connected.
    const [brands, setBrands] = useState(mockBrands.map((brand) => brand.name));
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    function addBrand(name: string) {
        setBrands([...brands, name]);
    }

    return (
        <section className={styles.page}>
            <header className={styles.heading}>
                <h1>Brands</h1>
                <button type="button" className={styles.addButton} onClick={() => setIsPopupOpen(true)}>
                    <Plus size={18} aria-hidden="true"/>
                    Add brand
                </button>
            </header>

            <ul className={styles.list}>
                {brands.map((brand) => (
                    <li key={brand}>{brand}</li>
                ))}
            </ul>

            {isPopupOpen && (
                <AddBrandPopup
                    brands={brands}
                    onAdd={addBrand}
                    onClose={() => setIsPopupOpen(false)}
                />
            )}
        </section>
    );
}