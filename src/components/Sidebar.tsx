"use client";
import styles from '@/styles/components/Sidebar.module.css';
import {usePathname, useRouter} from 'next/navigation';
import {categories} from '@/lib/categories';
import {
    LayoutGrid, Layers, Mail, ShoppingBag,
    Calendar, MessageSquare, Users, FolderOpen, CheckSquare, Newspaper,
    FileText, CalendarDays, AlertTriangle, Briefcase, Clock, User,
    type LucideIcon,
} from "lucide-react";

type NavItem = {
    name: string;
    icon: LucideIcon;
    href?: string;
};

type NavGroup = {
    label: string;
    items: NavItem[];
};

const groups: NavGroup[] = [
    {
        label: "Navigations",
        items: categories.map(({label, slug}, index) => ({
            name: label,
            icon: [LayoutGrid, Layers, Mail, ShoppingBag][index],
            href: `/category/${slug}`,
        })),
    },
    {
        label: "Apps",
        items: [
            {name: "Calendar", icon: Calendar},
            {name: "Messanger", icon: MessageSquare},
            {name: "Contacts", icon: Users},
            {name: "File Manager", icon: FolderOpen},
            {name: "To-Do", icon: CheckSquare},
            {name: "News Feed", icon: Newspaper},
        ],
    },
    {
        label: "Pages",
        items: [
            {name: "Invoices", icon: FileText},
            {name: "Events", icon: CalendarDays},
            {name: "404 Page", icon: AlertTriangle},
            {name: "Projects", icon: Briefcase},
            {name: "Coming Soon", icon: Clock},
            {name: "Profile", icon: User},
        ],
    },
];

type SidebarProps = {
    open: boolean;
    onClose: () => void;
};

export default function Sidebar({
                                    open,
                                    onClose,
                                }: SidebarProps) {

    const router = useRouter();
    const pathname = usePathname();

    return (
        <>
            <div
                onClick={onClose}
                className={styles.overlay} data-open={open}/>
            <aside
                className={styles.sidebar} data-open={open}
            >
                {/* Brand header */}
                <div className={styles.header}>
                    <div className={styles.logo}>
                        G
                    </div>
                    <span className={styles.title}>
                        TwinsTech
                    </span>
                </div>

                {/* Nav groups */}
                <nav className={styles.navigation}>
                    {groups.map((group) => (
                        <div key={group.label} className={styles.group}>
                            <div className={styles.groupLabel}>
                                {group.label}
                            </div>
                            {group.items.map(({name, icon: Icon, href}) => {
                                const isActive = href === pathname;
                                return (
                                    <button
                                        key={name}
                                        onClick={() => {
                                            // Only items with a link open a page. Every click closes the menu.
                                            if (href) router.push(href);
                                            onClose();
                                        }}
                                        className={styles.item} data-active={isActive}
                                    >
                                        <Icon size={18} strokeWidth={2}/>
                                        {name}
                                    </button>
                                );
                            })}
                        </div>
                    ))}
                </nav>
            </aside>
        </>
    );
}
