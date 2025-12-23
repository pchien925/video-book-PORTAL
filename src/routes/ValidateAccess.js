import React from 'react';
import { useDispatch } from 'react-redux';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { accessRouteTypeEnum, STATUS_LOCK, USER_KIND_ADMIN, USER_KIND_PUBLISHER } from '@constants';
import apiConfig from '@constants/apiConfig';
import useBrowserTabChange from '@hooks/useBrowserTabChange';
import useFetch from '@hooks/useFetch';
import { getCacheAccessToken, removeCacheToken } from '@services/userService';
import { accountActions } from '@store/actions';
import { actions } from '@store/actions/app';

import routes from '.';

const ValidateAccess = ({ authRequire, component: Component, componentProps, isAuthenticated, title }) => {
    const location = useLocation();
    const userAccessToken = getCacheAccessToken();
    const dispatch = useDispatch();

    const { execute: executeCheckToken } = useFetch(apiConfig.account.checkToken, {
        immediate: false,
    });
    const { execute: executeGetProfile } = useFetch(apiConfig.account.getProfile, {
        immediate: false,
    });

    const onLogout = () => {
        removeCacheToken();
        dispatch(accountActions.logout());
    };


    useBrowserTabChange(
        () => { },
        () => {
            if (userAccessToken) {
                executeCheckToken({
                    onCompleted: (res) => { },
                    onError: (err) => {
                        removeCacheToken();
                        window.location.reload();
                    },
                });
                executeGetProfile({
                    onCompleted: ({ data }) => {
                        if (data?.status == STATUS_LOCK)
                            onLogout();
                    },
                    onError: (err) => {
                        if (err?.code == 'ERROR-ACCOUNT-0000')
                            onLogout();
                    },
                });
            }
        },
    );
    const getRedirect = (authRequire) => {
        if (authRequire === accessRouteTypeEnum.NOT_LOGIN && isAuthenticated) {
            return routes.homePage.path;
        }

        if (authRequire === accessRouteTypeEnum.REQUIRE_LOGIN && !isAuthenticated) {
            return routes.loginPage.path;
        }
        

        // check permistion

        return false;
    };

    const redirect = getRedirect(authRequire);

    if (redirect) {
        return <Navigate state={{ from: location }} key={redirect} to={redirect} replace />;
    }

    return (
        <Component {...(componentProps || {})}>
            <Outlet />
        </Component>
    );
};

export default ValidateAccess;
