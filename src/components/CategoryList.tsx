'use client';

import {useEffect, useState} from 'react';
import {Pencil, Plus, Trash2} from 'lucide-react';
import AddCategoryPopup from '@/components/AddCategoryPopup';
import DeletePopup from '@/components/DeletePopup';
import EditCategoryPopup from '@/components/EditCategoryPopup';
import styles from '@/styles/components/AdminList.module.css';
import {
    Category,
    CategoryInput,
    createCategory,
    deleteCategory,
    loadCategories,
    updateCategory
} from "@/api/categoryApi";
import Toast from "@/components/Toast";

// Same order as the backend: display order first, then name.
function sortCategories(categories: Category[]) {
    return [...categories].sort((first, second) => {
        if (first.displayOrder !== second.displayOrder) {
            return first.displayOrder - second.displayOrder;
        }
        return first.name.localeCompare(second.name);
    });
}

// A category cannot go under itself or its own subcategories.
function findParentOptions(categories: Category[], editingCategory: Category) {
    const blockedIds = [editingCategory.id];

    // The list grows while looping, so deeper subcategories are found too.
    for (const blockedId of blockedIds) {
        for (const category of categories) {
            if (category.parentId === blockedId) {
                blockedIds.push(category.id);
            }
        }
    }
    return categories.filter((category) => !blockedIds.includes(category.id));
}

export default function CategoryList() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loadError, setLoadError] = useState('');
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);
    const [deletingCategory, setDeletingCategory] = useState<Category | null>(null);
    const [successMessage, setSuccessMessage] = useState('');

    useEffect(() => {
        loadCategories()
            .then(setCategories)
            .catch(() => setLoadError('Could not load categories.'));
    }, []);

    useEffect(() => {
        if (successMessage === '') return;
        const timer = setTimeout(() => setSuccessMessage(''), 10000);
        return () => clearTimeout(timer);
    }, [successMessage]);

    async function addCategory(input: CategoryInput) {
        const newCategory = await createCategory(input);
        setCategories(sortCategories([...categories, newCategory]));
        setSuccessMessage(newCategory.name + ' was added.');
    }

    async function saveCategory(input: CategoryInput) {
        if (editingCategory === null) return;
        const savedCategory = await updateCategory(editingCategory.id, input);
        const updatedCategories = categories.map((category) => {
            if (category.id === savedCategory.id) {
                return savedCategory;
            }
            return category;
        });
        setCategories(sortCategories(updatedCategories));
        setSuccessMessage(savedCategory.name + ' was updated.');
    }

    async function removeCategory() {
        if (deletingCategory === null) return;
        await deleteCategory(deletingCategory.id);
        setCategories(categories.filter((category) => category.id !== deletingCategory.id));
        setSuccessMessage(deletingCategory.name + ' was deleted.');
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
            {loadError && <p role="alert">{loadError}</p>}
            <ul className={styles.list}>
                <li className={styles.listHeader}>
                    <span>Category name</span>
                    <span>Actions</span>
                </li>
                {categories.map((category) => (
                    <li key={category.id}>
                        <span>{category.name}</span>
                        <div className={styles.rowActions}>
                            <button
                                type="button"
                                className={styles.iconButton}
                                aria-label={`Edit ${category.name}`}
                                onClick={() => setEditingCategory(category)}
                            >
                                <Pencil size={18} aria-hidden="true"/>
                            </button>
                            <button
                                type="button"
                                className={styles.iconButton}
                                aria-label={`Delete ${category.name}`}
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
                    parentOptions={categories}
                    onAdd={addCategory}
                    onClose={() => setIsPopupOpen(false)}
                />
            )}

            {editingCategory !== null && (
                <EditCategoryPopup
                    category={editingCategory}
                    parentOptions={findParentOptions(categories, editingCategory)}
                    onSave={saveCategory}
                    onClose={() => setEditingCategory(null)}
                />
            )}

            {deletingCategory !== null && (
                <DeletePopup
                    itemType="category"
                    name={deletingCategory.name}
                    onDelete={removeCategory}
                    onClose={() => setDeletingCategory(null)}
                />
            )}
            <Toast message={successMessage} isSuccess={true} onClose={() => setSuccessMessage('')}/>
        </section>
    );
}