import AdminMenu from '@/components/AdminMenu';
import styles from '@/styles/pages/AdminLayout.module.css';

// Every page inside the admin folder gets the admin menu.
export default function AdminLayout({children}: { children: React.ReactNode }) {
    return (
        <div className={styles.layout}>
            <AdminMenu/>
            <main className={styles.content}>
                {children}
            </main>
        </div>
    );
}