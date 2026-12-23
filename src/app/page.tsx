import styles from '@/styles/pages/HomePage.module.css';
import Image from 'next/image';
import Link from 'next/link';
import {categories} from '@/lib/categories';

export default function HomePage() {
    return (
        <div className={styles.page}>
            <h1 className={styles.title}>Welcome to Twins Tech</h1>
            <p className={styles.description}>
                Pick a category to start shopping.
            </p>

            <div className={styles.categories}>
                {/* Each link opens /category/[slug], for example /category/ram. */}
                {categories.map((c) => (
                    <Link
                        key={c.slug}
                        href={`/category/${c.slug}`}
                        className={styles.category}
                    >
                        <Image
                            src={`/categories/${c.slug}.jpg`}
                            alt=""
                            width={720}
                            height={480}
                            sizes="(max-width: 511px) 100vw, (max-width: 755px) 50vw, (max-width: 999px) 33vw, 25vw"
                            className={styles.image}
                        />
                        <span className={styles.label}>{c.label}</span>
                    </Link>
                ))}
            </div>
        </div>
    );
}
