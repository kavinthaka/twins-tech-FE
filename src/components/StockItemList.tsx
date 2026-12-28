import Link from 'next/link';
import {Plus} from 'lucide-react';
import type {StockItem} from '@/lib/mockStockItems';
import styles from '@/styles/components/StockItemList.module.css';

type StockItemListProps = {
    items: StockItem[];
};

export default function StockItemList({items}: StockItemListProps) {
    return (
        <section className={styles.page}>
            <header className={styles.heading}>
                <h1>Stock items</h1>

                {/* Opens src/app/admin/products/new/page.tsx, which shows AddProductForm. */}
                <Link href="/admin/products/new" className={styles.addButton}>
                    <Plus size={18} aria-hidden="true"/>
                    Add product
                </Link>
            </header>

            <div className={styles.tableContainer}>
                <table className={styles.table}>
                    <thead>
                    <tr>
                        <th scope="col">Product</th>
                        <th scope="col">Category</th>
                        <th scope="col" className={styles.number}>Price (LKR)</th>
                        <th scope="col" className={styles.number}>Quantity</th>
                    </tr>
                    </thead>
                    <tbody>
                    {items.map((item) => (
                        <tr key={item.id}>
                            <td>
                                {item.name}
                                <div className={styles.small}>{item.sku}</div>
                            </td>
                            <td>
                                {item.category}
                                <div className={styles.small}>{item.brand}</div>
                            </td>
                            <td className={styles.number}>{item.price.toLocaleString('en-US')}</td>
                            <td className={styles.number}>
                                {item.qty}
                                {item.qty === 0 && <div className={styles.outOfStock}>Out of stock</div>}
                                {item.qty > 0 && item.qty <= 5 && <div className={styles.lowStock}>Low stock</div>}
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}