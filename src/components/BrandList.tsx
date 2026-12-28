'use client';

import {useState} from 'react';
import {Pencil, Plus, Trash2} from 'lucide-react';
import AddBrandPopup from '@/components/AddBrandPopup';
import DeletePopup from '@/components/DeletePopup';
import EditBrandPopup from '@/components/EditBrandPopup';
import {mockBrands} from '@/lib/mockData';
import styles from '@/styles/components/AdminList.module.css';

export default function BrandList() {
    // Sample names, used until the backend is connected.
    const [brands, setBrands] = useState(mockBrands.map((brand) => brand.name));
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    // The brand being edited or deleted. Empty text means none.
    const [editingBrand, setEditingBrand] = useState('');
    const [deletingBrand, setDeletingBrand] = useState('');

    function addBrand(name: string) {
        setBrands([...brands, name]);
    }

    function renameBrand(newName: string) {
        const updatedBrands = brands.map((brand) => {
            if (brand === editingBrand) {
                return newName;
            }
            return brand;
        });
        setBrands(updatedBrands);
    }

    function deleteBrand() {
        const remainingBrands = brands.filter((brand) => brand !== deletingBrand);
        setBrands(remainingBrands);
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
                <li className={styles.listHeader}>
                    <span>Brand name</span>
                    <span>Actions</span>
                </li>
                {brands.map((brand) => (
                    <li key={brand}>
                        <span>{brand}</span>
                        <div className={styles.rowActions}>
                            <button
                                type="button"
                                className={styles.iconButton}
                                aria-label={`Edit ${brand}`}
                                onClick={() => setEditingBrand(brand)}
                            >
                                <Pencil size={18} aria-hidden="true"/>
                            </button>
                            <button
                                type="button"
                                className={styles.iconButton}
                                aria-label={`Delete ${brand}`}
                                onClick={() => setDeletingBrand(brand)}
                            >
                                <Trash2 size={18} aria-hidden="true"/>
                            </button>
                        </div>
                    </li>
                ))}
            </ul>

            {isPopupOpen && (
                <AddBrandPopup
                    brands={brands}
                    onAdd={addBrand}
                    onClose={() => setIsPopupOpen(false)}
                />
            )}

            {editingBrand !== '' && (
                <EditBrandPopup
                    brands={brands}
                    currentName={editingBrand}
                    onSave={renameBrand}
                    onClose={() => setEditingBrand('')}
                />
            )}

            {deletingBrand !== '' && (
                <DeletePopup
                    itemType="brand"
                    name={deletingBrand}
                    onDelete={deleteBrand}
                    onClose={() => setDeletingBrand('')}
                />
            )}
        </section>
    );
}