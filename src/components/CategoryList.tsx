'use client';

import {useState} from 'react';
import {Plus} from 'lucide-react';
import AddCategoryPopup from '@/components/AddCategoryPopup';
import {mockCategories} from '@/lib/mockData';
import styles from '@/styles/components/AdminList.module.css';

export default function CategoryList() {
    // Sample names, used until the backend is connected.
    const [categories, setCategories] = useState(mockCategories.map((category) => category.label));
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    function addCategory(name: string) {
        setCategories([...categories, name]);
    }

    return (
        <section className={styles.page}>
            <header className={styles.heading}>
                <h1>Categories</h1>
                <button type="button" className={styles.addButton} onClick={() => setIsPopupOpen(true)}>
                    <Plus size={18} aria-hidden="true"/>
                    Add category
                </button>
            </header>

            <ul className={styles.list}>
                {categories.map((category) => (
                    <li key={category}>{category}</li>
                ))}
            </ul>

            {isPopupOpen && (
                <AddCategoryPopup
                    categories={categories}
                    onAdd={addCategory}
                    onClose={() => setIsPopupOpen(false)}
                />
            )}
        </section>
    );
}