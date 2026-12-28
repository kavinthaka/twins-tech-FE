import styles from '@/styles/pages/ShopLayout.module.css';
import {Header} from '@/components/Header';
import Footer from '@/components/Footer';

// Every shop page gets the shop header and footer.
export default function ShopLayout({children}: { children: React.ReactNode }) {
    return (
        <>
            <Header/>
            <main className={styles.main}>
                {children}
            </main>
            <Footer/>
        </>
    );
}