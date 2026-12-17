import styles from '@/styles/components/Footer.module.css';

import {
    Phone,
    Mail,
    MapPin,
} from 'lucide-react';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            {/* Main Footer */}
            <div className={styles.main}>
                {/* Company */}
                <div>
                    <div className={styles.brand}>
                        <div className={styles.logo}>
                            T
                        </div>

                        <h2 className={styles.name}>
                            TwinsTech
                        </h2>
                    </div>

                    <div className={styles.contacts}>
                        <div className={styles.contact}>
                            <Phone size={18}/>
                            <span>+94 77 123 4567</span>
                        </div>

                        <div className={styles.contact}>
                            <Mail size={18}/>
                            <span>info@twinstech.lk</span>
                        </div>

                        <div className={styles.address}>
                            <MapPin
                                size={18}
                                className={styles.pin}
                            />
                            <span>
                TwinsTech ERP Solutions,
                <br/>
                Colombo, Sri Lanka
              </span>
                        </div>
                    </div>
                </div>

                {/* Products */}
                <div>
                    <h3 className={styles.heading}>
                        Products
                    </h3>

                    <div className={styles.links}>
                        <span>ERP System</span>
                        <span>CRM Platform</span>
                        <span>Inventory Module</span>
                        <span>HRM Solution</span>
                    </div>
                </div>

                {/* Services */}
                <div>
                    <h3 className={styles.heading}>
                        Services
                    </h3>

                    <div className={styles.links}>
                        <span>Consulting</span>
                        <span>Implementation</span>
                        <span>Support</span>
                        <span>Track Order</span>
                    </div>
                </div>

                {/* Company */}
                <div>
                    <h3 className={styles.heading}>
                        Company
                    </h3>

                    <div className={styles.links}>
                        <span>About Us</span>
                        <span>Careers</span>
                        <span>Blog</span>
                        <span>Privacy Policy</span>
                    </div>
                </div>
            </div>

            <div className={styles.bottom}>
                <div className={styles.bottomRow}>
                    <small className={styles.copyright}>
                        &copy; 2026 TwinsTech. All rights reserved.
                    </small>
                    <div className={styles.payments}>
                        <span>Visa</span>
                        <span>PayPal</span>
                        <span>Mastercard</span>
                    </div>
                </div>
                <div className={styles.wordmark} aria-hidden="true">
                    <span className={styles.wordmarkInner}>TWINSTECH</span>
                    <span>TWINSTECH</span>
                </div>
            </div>
        </footer>
    );
}
