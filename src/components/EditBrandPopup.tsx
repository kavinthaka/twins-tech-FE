'use client';

import {useEffect, useRef, useState} from 'react';
import type {FormEvent} from 'react';
import styles from '@/styles/components/AdminPopup.module.css';

type EditBrandPopupProps = {
    currentName: string;
    onSave: (name: string) => Promise<void>;
    onClose: () => void;
};

export default function EditBrandPopup({currentName, onSave, onClose}: EditBrandPopupProps) {
    const [name, setName] = useState(currentName);
    const [error, setError] = useState('');
    const popupRef = useRef<HTMLDialogElement>(null);
    const [isSaving, setIsSaving] = useState(false);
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
        const newName = name.trim();

        if (newName === '') {
            setError('Enter a brand name.');
            return;
        }

        setError('');
        setIsSaving(true);
        try {
            await onSave(newName);
            closePopup();
        } catch (error) {
            // Keep the pop-up open and show the reason.
            setError(error instanceof Error ? error.message : 'Could not save the brand.');
        } finally {
            setIsSaving(false);
        }
    }

    return (
        // onClose here handles the Esc key.
        <dialog ref={popupRef} className={styles.popup} aria-labelledby="popup-title" onClose={onClose}>
            <form onSubmit={handleSubmit}>
                <h2 id="popup-title">Edit brand</h2>

                <label className={styles.field}>
                    Brand name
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
                    <button type="submit" className={styles.saveButton} disabled={isSaving}>
                        Save changes
                    </button>
                </div>
            </form>
        </dialog>
    );
}