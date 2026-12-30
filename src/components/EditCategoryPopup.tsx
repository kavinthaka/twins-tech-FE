'use client';

import {useEffect, useRef, useState} from 'react';
import type {FormEvent} from 'react';
import styles from '@/styles/components/AdminPopup.module.css';
import {CategoryFormValues, findCategoryError, toCategoryInput} from "@/lib/categoryForm";
import {Category, CategoryInput} from "@/api/categoryApi";
import CategoryFields from "@/components/CategoryFields";

type EditCategoryPopupProps = {
    category: Category;
    parentOptions: Category[];
    onSave: (input: CategoryInput) => Promise<void>;
    onClose: () => void;
};

export default function EditCategoryPopup({category, parentOptions, onSave, onClose}: EditCategoryPopupProps) {
    const [values, setValues] = useState<CategoryFormValues>({
        name: category.name,
        slug: category.slug,
        parentId: category.parentId === null ? '' : String(category.parentId),
        displayOrder: String(category.displayOrder),
        active: category.active,
    });
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState('');
    const popupRef = useRef<HTMLDialogElement>(null);


    // Open the pop-up as soon as it appears on the page.
    useEffect(() => {
        const popup = popupRef.current;
        if (popup && !popup.open) {
            popup.showModal();
        }
    }, []);

    function closePopup() {
        if (popupRef.current) {
            popupRef.current.close();
        }
        onClose();
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const formError = findCategoryError(values);
        if (formError !== '') {
            setError(formError);
            return;
        }

        setError('');
        setIsSaving(true);
        try {
            await onSave(toCategoryInput(values));
            closePopup();
        } catch (error) {
            // Keep the pop-up open and show the reason.
            setError(error instanceof Error ? error.message : 'Could not save the category.');
        } finally {
            setIsSaving(false);
        }
    }

    return (
        // onClose here handles the Esc key.
        <dialog ref={popupRef} className={styles.popup} aria-labelledby="popup-title" onClose={onClose}>
            <form onSubmit={handleSubmit}>
                <h2 id="popup-title">Edit category</h2>
                <CategoryFields values={values} parentOptions={parentOptions} onChange={setValues}/>
                {error && <p className={styles.error} role="alert">{error}</p>}

                <div className={styles.actions}>
                    <button type="button" className={styles.cancelButton} onClick={closePopup}>
                        Cancel
                    </button>
                    <button type="submit" className={styles.saveButton} disabled={isSaving}>
                        Save changes
                    </button>
                </div>
            </form>
        </dialog>
    );
}