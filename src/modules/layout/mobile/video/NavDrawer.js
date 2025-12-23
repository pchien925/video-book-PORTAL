import React, { useEffect } from 'react';
import Drawer from 'react-modern-drawer';
import { ReactComponent as ArrowLeft } from '@assets/icons/ArrowLeft.svg';
import close from '@assets/icons/delete.png';

import 'react-modern-drawer/dist/index.css';
import styles from './NavDrawer.module.scss';
// import Typo from '@components/common/elements/Typo';
// import { Divider } from '@mantine/core';

const NavDrawer = ({ open, onClose, direction = 'right', children, headerTitle = '' }) => {
    return (
        <Drawer
            open={open}
            style={{ backgroundColor: '#182029' }}
            onClose={onClose}
            direction={direction}
            className={styles.drawer}
        >
            <div className={styles.header} style={{ height: '62px' }}>
                <div className={styles.close}>
                    <img
                        style={{
                            width: '24px',
                            height: '24px',
                            marginTop: '3px',
                        }}
                        src={close}
                        alt=""
                        onClick={onClose}
                    />
                </div>
                {/* <Divider /> */}
                <div className={styles.title}>
                    <h1 size="small">{headerTitle}</h1>
                </div>
            </div>
            {children}
        </Drawer>
    );
};

export default NavDrawer;
