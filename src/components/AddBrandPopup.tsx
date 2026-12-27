'use client';

import {useEffect, useRef, useState} from 'react';
import type {FormEvent} from 'react';
import styles from '@/styles/components/AdminPopup.module.css';

type AddBrandPopupProps = {
    brands: string[];
    onAdd: (name: string) => void;
    onClose: () => void;
};

export default function AddBrandPopup({brands, onAdd, onClose}: AddBrandPopupProps) {
    const [name, setName] = useState('');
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
            setError('Enter a brand name.');
            return;
        }

        // Capital letters are ignored when comparing names.
        const alreadyExists = brands.some((brand) => brand.toLowerCase() === newName.toLowerCase());
        if (alreadyExists) {
            setError('This brand already exists.');
            return;
        }

        onAdd(newName);
        closePopup();
    }

    return (
        // onClose here handles the Esc key.
        <dialog ref={popupRef} className={styles.popup} aria-labelledby="popup-title" onClose={onClose}>
            <form onSubmit={handleSubmit}>
                <h2 id="popup-title">Add brand</h2>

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
                    <button type="submit" className={styles.saveButton}>
                        Add brand
                    </button>
                </div>
            </form>
        </dialog>
    );
}