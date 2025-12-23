import React from "react";
import { ReactComponent as IconMenu } from '@assets/icons/menuNotes.svg';
import LogoImage from '@assets/images/imagelogoo.png';
import routes from "@routes";

import styles from './BookHeader.module.scss';

const BookHeader = ({
    title,
    openDrawer = () => {},
    navigate,
}) => {
    return (
        <div className={styles.header}>
            <div className={styles.leftSection}>
                <div className={styles.logo}>
                    <img src={LogoImage} alt="Logo" onClick={() => navigate(routes.homePage.path)} />
                </div>
                <div className={styles.title}>
                    <p>{title}</p>
                </div>
            </div>
            <div className={styles.icon} onClick={openDrawer}>
                <IconMenu className={styles.menuIcon} />
            </div>
        </div>
    );
};  

export default BookHeader;