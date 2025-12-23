import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Loading from '@components/common/loading';
import PageNotFound from '@components/common/page/PageNotFound';
import { DEFAULT_PAGE_SIZE } from '@constants';
import apiConfig from '@constants/apiConfig';
import useAuth from '@hooks/useAuth';
import useFetch from '@hooks/useFetch';
import AppNavigate from '@modules/layout/common/AppNavigate';
import { appActions } from '@store/actions';

import InitRoute from './initRoute';
import ValidateAccess from './ValidateAccess';
import routes from '.';
const routesArray = Object.values(routes);

const AppRoutes = () => {
    const { isAuthenticated, loading: loadingProfile, profile } = useAuth();
    const dispatch = useDispatch();

    const { loading: loadingSubjectList, execute: executeSubjectList } = useFetch(apiConfig.subject.getList, {
        immediate: false, 
    });

    const renderRoute = (route) => {
        // TODO: handle render component by site config
        const component = route.component || PageNotFound;

        return (
            <Route
                key={route.path || 'not-found'}
                path={route.path}
                index={route.index}
                element={
                    loadingSubjectList ||
                    loadingProfile ? (
                            <Loading show />
                        ) : (
                            <ValidateAccess
                                authRequire={route.auth}
                                component={component}
                                componentProps={route.componentProps}
                                isAuthenticated={isAuthenticated}
                                profile={profile}
                                title={route?.title}
                            />
                        )
                }
            />
        );
    };

    useEffect(() => {
        if (isAuthenticated){
            executeSubjectList({
                params: { page: 0, size: DEFAULT_PAGE_SIZE },
                onCompleted: (res) => {
                    dispatch(appActions.setSubjectList({
                        content: res?.data?.content || [],
                        totalPages: res?.data?.totalPages || 0,
                    }));
                },
            });
        }
    }, [ isAuthenticated ]);

    return (
        <BrowserRouter>
            <InitRoute />
            <Routes>
                <Route element={<AppNavigate />}>{routesArray.map(renderRoute)}</Route>
            </Routes>
        </BrowserRouter>
    );
};

export default AppRoutes;
