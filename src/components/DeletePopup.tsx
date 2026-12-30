'use client';

import {useEffect, useRef, useState} from 'react';
import styles from '@/styles/components/AdminPopup.module.css';

type DeletePopupProps = {
    itemType: string;
    name: string;
    onDelete: () => void | Promise<void>;
    onClose: () => void;
};

// Asks before deleting. Used by both Categories and Brands.
export default function DeletePopup({itemType, name, onDelete, onClose}: DeletePopupProps) {
    const popupRef = useRef<HTMLDialogElement>(null);
    const [error, setError] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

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

    async function handleDelete() {
        setError('');
        setIsDeleting(true);
        try {
            await onDelete();
            closePopup();
        } catch (error) {
            // Keep the pop-up open and show the reason.
            setError(error instanceof Error ? error.message : 'Could not delete.');
        } finally {
            setIsDeleting(false);
        }
    }

    return (
        // onClose here handles the Esc key.
        <dialog ref={popupRef} className={styles.popup} aria-labelledby="popup-title" onClose={onClose}>
            <h2 id="popup-title">Delete {itemType}</h2>
            <p className={styles.message}>Do you want to delete {name}?</p>
            {error && <p className={styles.error} role="alert">{error}</p>}

            <div className={styles.actions}>
                <button type="button" className={styles.cancelButton} onClick={closePopup}>
                    Cancel
                </button>
                <button type="button" className={styles.deleteButton} onClick={handleDelete} disabled={isDeleting}>
                    Delete
                </button>
            </div>
        </dialog>
    );
}