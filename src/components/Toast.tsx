import {CircleAlert, X} from 'lucide-react';
import styles from '@/styles/components/Toast.module.css';

type ToastProps = {
    message: string;
    onClose: () => void;
};

export default function Toast({message, onClose}: ToastProps) {
    // No message means there is nothing to show.
    if (!message) return null;

    return (
        <div role="alert" className={styles.toast}>
            <CircleAlert size={20} className={styles.icon} aria-hidden="true"/>
            <p>{message}</p>
            <button type="button" onClick={onClose} aria-label="Close message">
                <X size={16} aria-hidden="true"/>
            </button>
        </div>
    );
}