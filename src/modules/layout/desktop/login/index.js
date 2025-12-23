import React from 'react';
import { useIntl } from 'react-intl';
import loadingImage from '@assets/icons/loading.svg';
import { commonMessage } from '@constants/intl';
import { Buffer } from 'buffer';

import styles from './index.module.scss';
window.Buffer = window.Buffer || Buffer;

function LoginPageDesktop() {
    const intl = useIntl();

    return (
        <div className={styles.loginPage}>
            <img alt="not-found-background" src={loadingImage} className={styles.img} />
            <span className={styles.textItalic}>{intl.formatMessage(commonMessage.redirecting)}</span>
        </div>
    );
}

export default LoginPageDesktop;
