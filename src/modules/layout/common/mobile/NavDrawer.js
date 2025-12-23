import React, { useEffect } from 'react';
import Drawer from 'react-modern-drawer';
import close from '@assets/icons/delete.png';
import Divider from '@components/common/elements/Divider';

import 'react-modern-drawer/dist/index.css';
import styles from './NavDrawer.module.scss';

const NavDrawer = ({ open, onClose, direction = 'right', children, headerTitle = '' }) => {
    return (
        <Drawer
            open={open}
            style={{ backgroundColor: '#182029' }}
            onClose={onClose}
            direction={direction}
            className={styles.drawer}
        >
            <div className={styles.header} style={{ height: '52px' }}>
                <div className={styles.title}>
                    {/* <ArrowLeft onClick={onClose}/> */}
                    <p size="small">{headerTitle}</p>
                </div>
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
            </div>
            <Divider />
            {children}
        </Drawer>
    );
};

export default NavDrawer;
