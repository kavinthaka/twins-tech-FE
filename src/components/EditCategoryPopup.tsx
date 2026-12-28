'use client';

import {useEffect, useRef, useState} from 'react';
import type {FormEvent} from 'react';
import styles from '@/styles/components/AdminPopup.module.css';

type EditCategoryPopupProps = {
    categories: string[];
    currentName: string;
    onSave: (name: string) => void;
    onClose: () => void;
};

export default function EditCategoryPopup({categories, currentName, onSave, onClose}: EditCategoryPopupProps) {
    const [name, setName] = useState(currentName);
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

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const newName = name.trim();

        if (newName === '') {
            setError('Enter a category name.');
            return;
        }

        // Compare with the other names, not with the one being edited.
        const otherCategories = categories.filter((category) => category !== currentName);
        const alreadyExists = otherCategories.some((category) => category.toLowerCase() === newName.toLowerCase());
        if (alreadyExists) {
            setError('This category already exists.');
            return;
        }

        onSave(newName);
        closePopup();
    }

    return (
        // onClose here handles the Esc key.
        <dialog ref={popupRef} className={styles.popup} aria-labelledby="popup-title" onClose={onClose}>
            <form onSubmit={handleSubmit}>
                <h2 id="popup-title">Edit category</h2>

                <label className={styles.field}>
                    Category name
                    <input
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        maxLength={50}
                    />
                </label>
                {error && <p className={styles.error} role="alert">{error}</p>}

                <div className={styles.actions}>
                    <button type="button" className={styles.cancelButton} onClick={closePopup}>
                        Cancel
                    </button>
                    <button type="submit" className={styles.saveButton}>
                        Save changes
                    </button>
                </div>
            </form>
        </dialog>
    );
}