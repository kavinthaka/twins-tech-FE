import {CircleAlert, CircleCheck, X} from 'lucide-react';
import styles from '@/styles/components/Toast.module.css';

type ToastProps = {
    message: string;
    isSuccess?: boolean;
    onClose: () => void;
};

export default function Toast({message, isSuccess = false, onClose}: ToastProps) {
    // No message means there is nothing to show.
    if (!message) return null;

    return (
        <div role={isSuccess ? 'status' : 'alert'} className={styles.toast}>
            {isSuccess && <CircleCheck size={20} className={styles.icon} aria-hidden="true"/>}
            {!isSuccess && <CircleAlert size={20} className={styles.icon} aria-hidden="true"/>}
            <p>{message}</p>
            <button type="button" onClick={onClose} aria-label="Close message">
                <X size={16} aria-hidden="true"/>
            </button>
        </div>
    );
}