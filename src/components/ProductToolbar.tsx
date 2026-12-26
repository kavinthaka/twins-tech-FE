'use client';

import styles from '@/styles/components/ProductToolbar.module.css';
import {
    Grid2X2,
    Grid3X3,
    Rows3,
} from 'lucide-react';

type Props = {
    view: string;
    setView: (view: string) => void;
};

export default function ProductToolbar({
                                           view,
                                           setView,
                                       }: Props) {
    return (
        <div className={styles.toolbar}>
            <div className={styles.sorting}>
                <select>
                    <option>Ascending Order</option>
                    <option>Descending Order</option>
                </select>

                <select>
                    <option>Sort Item</option>
                    <option>Price</option>
                    <option>Name</option>
                </select>
            </div>

            <div className={styles.views}>
                <button onClick={() => setView('grid2')}>
                    <Grid2X2/>
                </button>

                <button onClick={() => setView('grid3')}>
                    <Grid3X3/>
                </button>

                <button onClick={() => setView('list')}>
                    <Rows3/>
                </button>
            </div>
        </div>
    );
}