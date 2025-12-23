import React from 'react';
import { ReactComponent as IconClose } from '@assets/icons/iconClose.svg';
import LogoImage from '@assets/images/imagelogoo.png';
import routes from '@routes';

import styles from './BookHeader.module.scss';

const BookHeader = ({
    title,
    onClose = () => {  },
    navigate,
}) => {
    return (
        <div className={styles.header}>
            <div className={styles.leftSection}> 
                <div className={styles.logo}>
                    <img src={LogoImage} alt="Logo" onClick={() => navigate(routes.homePage.path)}/>
                </div>
                <div className={styles.title}>
                    <p>{title}</p>
                </div>
            </div>
            {/* <div className={styles.icon} onClick={onClose}>
                <IconClose className={styles.closeIcon} />
            </div> */}
        </div>
    );  
};

export default BookHeader;
