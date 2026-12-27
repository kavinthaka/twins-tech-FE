'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {Package, Store, Tag, Tags} from 'lucide-react';
import styles from '@/styles/components/AdminMenu.module.css';

export default function AdminMenu() {
    const pathname = usePathname();

    // True for the list and also for the Add Product page.
    const isStockItems = pathname.startsWith('/admin/products');
    const isCategories = pathname.startsWith('/admin/categories');
    const isBrands = pathname.startsWith('/admin/brands');

    return (
        <aside className={styles.menu}>
            <div className={styles.brand}>
                <span className={styles.twins}>Twins</span>
                <span className={styles.tech}>Tech</span>
            </div>

            <nav className={styles.links} aria-label="Admin">
                <Link href="/admin/products" className={styles.link} data-active={isStockItems}>
                    <Package size={18} aria-hidden="true"/>
                    Stock items
                </Link>
                <Link href="/admin/categories" className={styles.link} data-active={isCategories}>
                    <Tags size={18} aria-hidden="true"/>
                    Categories
                </Link>
                <Link href="/admin/brands" className={styles.link} data-active={isBrands}>
                    <Tag size={18} aria-hidden="true"/>
                    Brands
                </Link>
                <Link href="/" className={styles.link}>
                    <Store size={18} aria-hidden="true"/>
                    View store
                </Link>
            </nav>
        </aside>
    );
}