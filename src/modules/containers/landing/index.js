import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import RenderContext from '@components/common/elements/RenderContext';
import { DEFAULT_PAGE_SIZE } from '@constants';
import apiConfig from '@constants/apiConfig';
import useAuth from '@hooks/useAuth';
import useDevices from '@hooks/useDevices';
import useFetch from '@hooks/useFetch';
import LandingPageDesktop from '@modules/layout/desktop/landing';
import LandingPageMobile from '@modules/layout/mobile/landing';
import routes from '@routes';
import { selectListSubject, selectSearchQuery } from '@selectors/app';
import { appActions } from '@store/actions';

const LandingPageContainer = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const device = useDevices();
    const { profile } = useAuth();

    const { content: subjectList, currentPage, totalPages } = useSelector(selectListSubject);
    const searchQuery = useSelector(selectSearchQuery);
    const isSearching = useSelector((state) => state.app.isSearching);
    const currentPosition = useSelector((state) => state.app.currentPosition);

    const { execute: executeSubjectList, loading: loadingSubjectList } = useFetch(apiConfig.subject.getList, {
        immediate: false,
    });

    const handleBookClick = (bookId) => {
        const scrollElement = device.isMobile ? document.getElementById('scrollDiv') : document.body;
        dispatch(appActions.setCurrentPosition(scrollElement.scrollTop));
        navigate(routes.bookPage.path.replace(':id', bookId));
    };

    const handleLoadMore = () => {
        executeSubjectList({
            params: { 
                page: currentPage + 1,
                size: DEFAULT_PAGE_SIZE,
                name: searchQuery || undefined,
            },
            onCompleted: (res) => {
                if (!res?.data?.content?.length) return;
                dispatch(appActions.appendSubjectList({ content: res.data.content }));
            },
        });
    };

    const handleSearch = () => {
        dispatch(appActions.setIsSearching(true));
        executeSubjectList({
            params: {
                page: 0,
                size: DEFAULT_PAGE_SIZE,
                name: searchQuery || undefined, 
            },
            onCompleted: (res) => {
                dispatch(appActions.setSubjectList({
                    content: res?.data?.content || [],
                    totalPages: res?.data?.totalPages || 0,
                }));
            },
        });
    };

    useEffect(() => {
        const scrollElement = device.isMobile ? document.getElementById('scrollDiv') : document.body;
        if (scrollElement && currentPosition) {
            scrollElement.scrollTo(0, currentPosition);
            dispatch(appActions.setCurrentPosition(null));
        }
    }, [ currentPosition, subjectList ]); 

    useEffect(() => {
        if (isSearching && searchQuery === '') {
            dispatch(appActions.setIsSearching(false));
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
    }, [ searchQuery, isSearching ]);

    return (
        <RenderContext
            components={{
                desktop: { defaultTheme: LandingPageDesktop },
                mobile: { defaultTheme: LandingPageMobile },
            }}
            dataSubjectList={subjectList || []}
            loadingSubjectList={loadingSubjectList}
            handleBookClick={handleBookClick}
            handleLoadMore={handleLoadMore}
            searchQuery={searchQuery}
            setSearchQuery={(query) => dispatch(appActions.setSearchQuery(query))}
            handleSearch={handleSearch}
            currentPage={currentPage}
            totalPages={totalPages}
            navigate={navigate}
            profile={profile}
        />
    );
};

export default LandingPageContainer;