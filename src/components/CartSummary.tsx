'use client';

import styles from '@/styles/components/CartSummary.module.css';
import type {CartItem} from '@/types';

export function CartSummary({
                                items,
                                onRemove,
                                onClear,
                            }: {
    items: CartItem[];
    onRemove: (id: number) => void;
    onClear: () => void;
}) {
    const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

    if (items.length === 0) return <p>Your cart is empty.</p>;

    return (
        <div className={styles.cart}>
            <h3 className={styles.title}>Cart</h3>
            <ul className={styles.items}>
                {items.map((i) => (
                    <li
                        key={i.product.id}
                        className={styles.item}
                    >
            <span>
              {i.product.name} × {i.quantity}
            </span>
                        <span>
              ${(i.product.price * i.quantity).toFixed(2)}{' '}
                            <button onClick={() => onRemove(i.product.id)}>✕</button>
            </span>
                    </li>
                ))}
            </ul>
            <strong>Total: ${total.toFixed(2)}</strong>
            <div className={styles.total}>
                <button onClick={onClear}>Clear cart</button>
            </div>
        </div>
    );
}
