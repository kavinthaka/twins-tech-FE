import styles from '@/styles/pages/RootLayout.module.css';
import type { Metadata } from 'next';
import { Providers } from '@/redux/Providers';
import { Header } from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
    title: { default: 'Twins Tech', template: '%s | Twins Tech' },
    description: 'Twins Tech – computer hardware store',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
        <body className={styles.body}>
        <Providers>
            <Header />
            {/* This is the "body" that changes with the URL */}
            <main className={styles.main}>
                {children}
            </main>
            <Footer />
        </Providers>
        </body>
        </html>
    );
}
