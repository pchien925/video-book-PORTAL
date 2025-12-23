import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import close from '@assets/icons/delete.png';
import Divider from '@components/common/elements/Divider';
import { AppConstants, loginSsoUrl } from '@constants';
import useNotification from '@hooks/useNotification';
import routes from '@routes';
import { getCacheAccessToken } from '@services/userService';
import { toast } from 'sonner';

import styles from './index.module.scss';
const { secretId, appId, userKindRoot } = AppConstants;

const ChangePasswordContainer = () => {
    const navigate = useNavigate();
    const userAccessToken = getCacheAccessToken();
    const paramInit = new URLSearchParams({
        secretId,
        userKind: userKindRoot,
        callbackUrl: window.location.href,
        appId,
        token: userAccessToken,
        isMobile: true,
    }).toString();
    const redirectUrl = `${loginSsoUrl}change-password?${paramInit}`;

    useEffect(() => {
        const handleMessage = (event) => {
            if (event.data?.action === 'CLOSE_CHANGE_PASSWORD_MODAL') {
                toast.success('Đổi mật khẩu thành công!');
                window.location.reload();
            } else if (event.data?.action === 'ERROR-ACCOUNT-0003') {
                toast.error('Mật khẩu hiện tại không đúng!');
            }
        };

        window.addEventListener('message', handleMessage);

        return () => {
            window.removeEventListener('message', handleMessage);
        };
    }, []);
    return (
        <div className={styles.wrapper}>
            <div className={styles.header}>
                <div className={styles.title}>
                    <p size="small">Đổi mật khẩu</p>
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
                        onClick={() => navigate(routes.homePage.path)}
                    />
                </div>
            </div>
            <Divider />
            <iframe
                src={redirectUrl}
                allow="camera *;microphone *;display-capture *;"
                allowFullScreen
                style={{
                    width: '100%',
                    minHeight: '480px',
                    border: 'none',
                    outline: 'none',
                    overflow: 'hidden',
                    marginTop: '48px',
                }}
            />
        </div>
    );
};

export default ChangePasswordContainer;
