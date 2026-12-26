'use client';

import styles from '@/styles/components/FilterPanel.module.css';
const priceRanges = [
    'Below $100',
    '$100 - $200',
    '$200 - $400',
    '$400 - $600',
    '$600 - $800',
    '$800 - $1000',
];

export default function FilterPanel() {
    return (
        <div className={styles.panel}>
            <div className={styles.section}>
                <h3 className={styles.heading}>
                    Filters
                </h3>

                <div className={styles.category}>
                    Electronic
                </div>
            </div>

            <div className={styles.section}>
                <h3 className={styles.heading}>
                    Price
                </h3>

                {priceRanges.map((price) => (
                    <label
                        key={price}
                        className={styles.option}
                    >
                        <input
                            type="checkbox"
                            className={styles.checkbox}
                        />
                        {price}
                    </label>
                ))}
            </div>
        </div>
    );
}