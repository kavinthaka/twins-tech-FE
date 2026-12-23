'use client';

import styles from '@/styles/components/Header.module.css';
import {useState} from 'react';
import Sidebar from '@/components/Sidebar';
import {
    Menu,
    Search,
    Phone,
    User,
    Heart,
    ShoppingBag,
    ChevronDown,
} from 'lucide-react';

export function Header() {
    const [open, setOpen] = useState(false);

    const menuItems = [
        'Home',
        'Shop',
        'Product',
        'Sales',
        'Mega Menu',
        'Pages',
        'Seller',
        'Blog',
    ];

    return (
        <>
            <header className={styles.header}>
                {/* Top Bar */}
                <div className={styles.content}>
                    {/* Logo */}
                    <div className={styles.brand}>
                        <span className={styles.twins}>Twins</span>
                        <span className={styles.tech}>Tech</span>
                    </div>

                    {/* Search */}
                    <div className={styles.search}>
                        <select className={styles.category}>

                        <option>All Category</option>
                        </select>

                        <input
                            type="text"
                            placeholder="I'm searching for..."
                            className={styles.searchInput}
                        />

                        <button className={styles.searchButton}>
                            <Search size={22}/>
                        </button>
                    </div>

                    {/* Right Side */}
                    <div className={styles.actions}>
                        <Phone size={32}/>

                        <div>
                            <div className={styles.supportLabel}>
                                Call us now
                            </div>

                            <div className={styles.phone}>
                                077 - 315 - 6323
                            </div>
                        </div>

                        <User
                            size={28}
                            className={styles.actionIcon}
                        />

                        <div className={styles.wishlist}>
                            <Heart size={28}/>

                            <span className={styles.badge}>
                3
              </span>
                        </div>

                        <ShoppingBag
                            size={28}
                            className={styles.actionIcon}
                        />
                    </div>
                </div>

                {/* Navigation */}
                <div className={styles.navigation}>
                    <div className={styles.navContent}>
                        {/* Categories Button */}
                        <button
                            onClick={() => setOpen(true)}
                            className={styles.menuButton}
                        >
                            <Menu size={22}/>
                            Shop By Categories
                        </button>

                        {/* Menu */}
                        <nav className={styles.links}>
                            {menuItems.map((item) => (
                                <div
                                    key={item}
                                    className={styles.link}
                                >
                                    {item}
                                    <ChevronDown size={15}/>
                                </div>
                            ))}
                        </nav>

                        <div className={styles.tracking}>
                            Order Tracking
                        </div>
                    </div>
                </div>
            </header>

            <Sidebar
                open={open}
                onClose={() => setOpen(false)}
            />
        </>
    );
}
