import React, { useEffect, useState } from 'react';
import { defineMessages, useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';
import loadingImage from '@assets/icons/loading.svg';
import Button from '@components/common/elements/Button';
import { appAccount, AppConstants, brandName, DEFAULT_PAGE_SIZE, loginSsoUrl, storageKeys, USER_KIND_OPTIONS, USER_KIND_PUBLISHER, USER_KIND_READER } from '@constants';
import apiConfig from '@constants/apiConfig';
import { commonMessage } from '@constants/intl';
import useFetch from '@hooks/useFetch';
import useQueryParams from '@hooks/useQueryParams';
import useTranslate from '@hooks/useTranslate';
import { showErrorMessage } from '@services/notifyService';
import { getCacheAccessToken, removeCacheToken, setCacheAccessToken, setCacheUserViewCourseToken } from '@services/userService';
import { accountActions, appActions } from '@store/actions';
import { getData, setData } from '@utils/localStorage';

import styles from './index.module.scss';

const message = defineMessages({
    login: 'Đăng nhập',
    forgetpassword: 'Quên mật khẩu',
    noAccount: 'Bạn chưa có tài khoản?',
    required: 'Yêu cầu ngay',
    loginFail: 'Sai tên đăng nhập hoặc mật khẩu !!!',
    verifyFailOTP: 'Mã OTP không đúng!!!',
    verifySuccessOTP: 'Xác thực OTP thành công!!!',
    loginNoAccess: 'Loại tài khoản không phù hợp!!!',
    loginFaied: 'Đăng nhập không thành công!!!',
    username: 'Username',
    otp: 'OTP',
    password: 'Password',
    cancel: 'Hủy',
});
const { secretId, appId, userKinds } = AppConstants;

const LoginPageContainer = () => {
    const translate = useTranslate();
    const intl = useIntl();
    const userKind = getData(storageKeys.USER_KIND);
    const [ isRedirect, setIsRedirect ] = useState(false);
    const dispatch = useDispatch();
    const { params } = useQueryParams();
    const hashCache = params.get('hash');
    const userKindParam = params.get('userKind');
    const base64Credentials = Buffer.from(`${appAccount.APP_USERNAME}:${appAccount.APP_PASSWORD}`).toString('base64');
    const { execute: executeToken, loading } = useFetch({
        ...apiConfig.account.loginBasic,
        authorization: `Basic ${base64Credentials}`,
    });

    const { execute: executeGetSubjectList } = useFetch(apiConfig.subject.getList, {
        immediate: false,
    });

    const { execute: executeGetProfile } = useFetch(apiConfig.account.getProfile, {
        immediate: false,
    });

    const onLogin = (values) => {
        executeToken({
            data: {
                hash: values,
                grant_type: 'open_id',
                secretId,
                appId,
                userKind: userKindParam,
            },
            onCompleted: (responeLogin) => {
                handleLoginSuccess(responeLogin);
            },
            onError: () => showErrorMessage(translate.formatMessage(message.loginFail)),
        });
    };

    useEffect(() => {
        if (hashCache) {
            const safeHash = decodeURIComponent(hashCache);
            onLogin(safeHash);
        }
    }, [ hashCache ]);

    useEffect(() => {
        const handleRemoveCache = (event) => {
            //check bf cache
            if (event.persisted) {
                window.location.reload();
            }
        };

        window.addEventListener('pageshow', handleRemoveCache);

        return () => window.removeEventListener('pageshow', handleRemoveCache);
    }, []);

    const handleLoginSuccess = (res) => {
        const kind = res?.userKind;
        if (kind != USER_KIND_PUBLISHER && kind != USER_KIND_READER) {
            window.location.replace(window.location.origin + window.location.pathname);
            return;
        }
        setCacheAccessToken(res.access_token);
        setCacheUserViewCourseToken(res.access_token);
        setData(storageKeys.USER_KIND, kind);
        executeGetProfile({
            onCompleted: (res) => {
                dispatch(accountActions.getProfileSuccess(res));
            },
            onError: (err) => {
                removeCacheToken();
            },
        });
        executeGetSubjectList({
            params: { page: 0, size: DEFAULT_PAGE_SIZE },
            onCompleted: (res) => {
                dispatch(appActions.setSubjectList({
                    content: res?.data?.content || [],
                    totalPages: res?.data?.totalPages || 0,
                }));
            },
        });
        dispatch(appActions.setIsSearching(false));
        dispatch(appActions.setSearchQuery(''));
    };


    useEffect(() => {
        const handleChangeLocale = () => {
            dispatch(appActions.changeLanguage('vi'));
        };
        handleChangeLocale();
    }, []);

    
    const handleSelectKind = (userKind) => {
        setIsRedirect(true);
        const paramInit = new URLSearchParams({
            appId,
            secretId,
            callbackUrl: window.location.href,
            userKind,
            appName: brandName,
        }).toString();

        const redirectUrl = `${loginSsoUrl}?${paramInit}`;
        setTimeout(() => {
            window.location.href = redirectUrl;
        }, 500);
        
    };

    return (
        <>
            {(userKind || hashCache || isRedirect)  ? (       
                <div className={styles.loginPage}>
                    <img alt="not-found-background" src={loadingImage} className={styles.img} />
                    <span className={styles.textItalic}>{intl.formatMessage(commonMessage.redirecting)}</span>
                </div>
            ) : (
                <div className={styles.loginPage}>
                    <div className={styles.loginForm}>
                        <h1>BẠN LÀ</h1>
                        <div className={styles.action}>
                            {USER_KIND_OPTIONS.filter(option => userKinds.includes(option.value)).map((option) => (
                                <Button
                                    key={option.value}
                                    onClick={() => handleSelectKind(option.value)}
                                    type="primary"
                                    style={{ margin: '0 8px' }}
                                >
                                    {option.label}
                                </Button>
                            ))}
                        </div>
                    </div>
                </div>
            )}</>
        
    );
};

export default LoginPageContainer;
