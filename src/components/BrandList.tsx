'use client';

import {useEffect, useState} from 'react';
import {Pencil, Plus, Trash2} from 'lucide-react';
import AddBrandPopup from '@/components/AddBrandPopup';
import DeletePopup from '@/components/DeletePopup';
import EditBrandPopup from '@/components/EditBrandPopup';
import styles from '@/styles/components/AdminList.module.css';
import {Brand, createBrand, deleteBrand, loadBrands, updateBrand} from "@/api/brandApi";
import Toast from "@/components/Toast";

export default function BrandList() {
    const [brands, setBrands] = useState<Brand[]>([]);
    const [loadError, setLoadError] = useState('');
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [editingBrand, setEditingBrand] = useState<Brand | null>(null);
    const [deletingBrand, setDeletingBrand] = useState<Brand | null>(null);
    const [successMessage, setSuccessMessage] = useState('');

    useEffect(() => {
        loadBrands()
            .then(setBrands)
            .catch(() => setLoadError('Could not load brands.'));
    }, []);

    useEffect(() => {
        if (successMessage === '') return;
        const timer = setTimeout(() => setSuccessMessage(''), 10000);
        return () => clearTimeout(timer);
    }, [successMessage]);

    async function addBrand(name: string) {
        const newBrand = await createBrand(name);
        setBrands([...brands, newBrand]);
        setSuccessMessage(newBrand.name + ' was added.');
    }

    async function renameBrand(newName: string) {
        if (editingBrand === null) return;
        const savedBrand = await updateBrand(editingBrand.id, newName);
        setBrands(brands.map((brand) => (brand.id === savedBrand.id ? savedBrand : brand)));
        setSuccessMessage(savedBrand.name + ' was updated.');
    }

    async function removeBrand() {
        if (deletingBrand === null) return;
        await deleteBrand(deletingBrand.id);
        setBrands(brands.filter((brand) => brand.id !== deletingBrand.id));
        setSuccessMessage(deletingBrand.name + ' was deleted.');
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
            {loadError && <p role="alert">{loadError}</p>}

            <ul className={styles.list}>
                <li className={styles.listHeader}>
                    <span>Brand name</span>
                    <span>Actions</span>
                </li>
                {brands.map((brand) => (
                    <li key={brand.id}>
                        <span>{brand.name}</span>
                        <div className={styles.rowActions}>
                            <button
                                type="button"
                                className={styles.iconButton}
                                aria-label={`Edit ${brand.name}`}
                                onClick={() => setEditingBrand(brand)}
                            >
                                <Pencil size={18} aria-hidden="true"/>
                            </button>
                            <button
                                type="button"
                                className={styles.iconButton}
                                aria-label={`Delete ${brand.name}`}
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
                    onAdd={addBrand}
                    onClose={() => setIsPopupOpen(false)}
                />
            )}

            {editingBrand !== null && (
                <EditBrandPopup
                    currentName={editingBrand.name}
                    onSave={renameBrand}
                    onClose={() => setEditingBrand(null)}
                />
            )}

            {deletingBrand !== null && (
                <DeletePopup
                    itemType="brand"
                    name={deletingBrand.name}
                    onDelete={removeBrand}
                    onClose={() => setDeletingBrand(null)}
                />
            )}
            <Toast message={successMessage} isSuccess={true} onClose={() => setSuccessMessage('')}/>
        </section>
    );
}