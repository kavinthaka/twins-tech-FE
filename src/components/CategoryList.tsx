'use client';

import {useState} from 'react';
import {Pencil, Plus, Trash2} from 'lucide-react';
import AddCategoryPopup from '@/components/AddCategoryPopup';
import DeletePopup from '@/components/DeletePopup';
import EditCategoryPopup from '@/components/EditCategoryPopup';
import {mockCategories} from '@/lib/mockData';
import styles from '@/styles/components/AdminList.module.css';

export default function CategoryList() {
    // Sample names, used until the backend is connected.
    const [categories, setCategories] = useState(mockCategories.map((category) => category.label));
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    // The category being edited or deleted. Empty text means none.
    const [editingCategory, setEditingCategory] = useState('');
    const [deletingCategory, setDeletingCategory] = useState('');

    function addCategory(name: string) {
        setCategories([...categories, name]);
    }

    function renameCategory(newName: string) {
        const updatedCategories = categories.map((category) => {
            if (category === editingCategory) {
                return newName;
            }
            return category;
        });
        setCategories(updatedCategories);
    }

    function deleteCategory() {
        const remainingCategories = categories.filter((category) => category !== deletingCategory);
        setCategories(remainingCategories);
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
                <li className={styles.listHeader}>
                    <span>Category name</span>
                    <span>Actions</span>
                </li>
                {categories.map((category) => (
                    <li key={category}>
                        <span>{category}</span>
                        <div className={styles.rowActions}>
                            <button
                                type="button"
                                className={styles.iconButton}
                                aria-label={`Edit ${category}`}
                                onClick={() => setEditingCategory(category)}
                            >
                                <Pencil size={18} aria-hidden="true"/>
                            </button>
                            <button
                                type="button"
                                className={styles.iconButton}
                                aria-label={`Delete ${category}`}
                                onClick={() => setDeletingCategory(category)}
                            >
                                <Trash2 size={18} aria-hidden="true"/>
                            </button>
                        </div>
                    </li>
                ))}
            </ul>

            {isPopupOpen && (
                <AddCategoryPopup
                    categories={categories}
                    onAdd={addCategory}
                    onClose={() => setIsPopupOpen(false)}
                />
            )}

            {editingCategory !== '' && (
                <EditCategoryPopup
                    categories={categories}
                    currentName={editingCategory}
                    onSave={renameCategory}
                    onClose={() => setEditingCategory('')}
                />
            )}

            {deletingCategory !== '' && (
                <DeletePopup
                    itemType="category"
                    name={deletingCategory}
                    onDelete={deleteCategory}
                    onClose={() => setDeletingCategory('')}
                />
            )}
        </section>
    );
}