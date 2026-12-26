'use client';

import styles from '@/styles/components/Pagination.module.css';
import MuiPagination from '@mui/material/Pagination';

type Props = {
    page: number;
    totalPages: number;
    onChange: (page: number) => void;
};

export default function Pagination({page, totalPages, onChange}: Props) {
    return (
        <MuiPagination
            aria-label="Product pages"
            count={totalPages}
            page={page}
            shape="rounded"
            onChange={(_, nextPage) => onChange(nextPage)}
            className={styles.pagination}
        />
    );
}
