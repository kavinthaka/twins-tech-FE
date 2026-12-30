'use client';

import {useEffect, useRef, useState} from 'react';
import type {FormEvent} from 'react';
import styles from '@/styles/components/AdminPopup.module.css';
import type {Category, CategoryInput} from '@/api/categoryApi';
import CategoryFields from '@/components/CategoryFields';
import {findCategoryError, makeSlug, toCategoryInput} from '@/lib/categoryForm';
import type {CategoryFormValues} from '@/lib/categoryForm';

type AddCategoryPopupProps = {
    parentOptions: Category[];
    onAdd: (input: CategoryInput) => Promise<void>;
    onClose: () => void;
};

export default function AddCategoryPopup({parentOptions, onAdd, onClose}: AddCategoryPopupProps) {
    const [values, setValues] = useState<CategoryFormValues>({
        name: '',
        slug: '',
        parentId: '',
        displayOrder: '1000',
        active: true,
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

    function changeValues(newValues: CategoryFormValues) {
        // Fill the slug from the name until the admin types a different slug.
        const nameChanged = newValues.name !== values.name;
        const slugIsAutomatic = values.slug === makeSlug(values.name);
        if (nameChanged && slugIsAutomatic) {
            setValues({...newValues, slug: makeSlug(newValues.name)});
            return;
        }
        setValues(newValues);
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
            await onAdd(toCategoryInput(values));
            closePopup();
        } catch (error) {
            // Keep the pop-up open and show the reason.
            setError(error instanceof Error ? error.message : 'Could not add the category.');
        } finally {
            setIsSaving(false);
        }
    }

    return (
        // onClose here handles the Esc key.
        <dialog ref={popupRef} className={styles.popup} aria-labelledby="popup-title" onClose={onClose}>
            <form onSubmit={handleSubmit}>
                <h2 id="popup-title">Add category</h2>

                <CategoryFields values={values} parentOptions={parentOptions} onChange={changeValues}/>
                {error && <p className={styles.error} role="alert">{error}</p>}

                <div className={styles.actions}>
                    <button type="button" className={styles.cancelButton} onClick={closePopup}>
                        Cancel
                    </button>
                    <button type="submit" className={styles.saveButton} disabled={isSaving}>
                        Add category
                    </button>
                </div>
            </form>
        </dialog>
    );
}