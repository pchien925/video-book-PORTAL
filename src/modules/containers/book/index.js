import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import RenderContext from '@components/common/elements/RenderContext';
import { storageKeys } from '@constants';
import apiConfig from '@constants/apiConfig';
import useFetch from '@hooks/useFetch';
import useQueryParams from '@hooks/useQueryParams';
import BookPage from '@modules/layout/desktop/book';
import BookMobilePage from '@modules/layout/mobile/book';
import routes from '@routes';
import { copyToClipboard } from '@utils';
import { getData } from '@utils/localStorage';
const { USER_VIEW_COURSE } = storageKeys;


const BookContainer = () => {
    const { id } = useParams();
    const { params } = useQueryParams();
    const navigate = useNavigate();
    const currentTime = parseInt(params.get('currentTime'), 10);
    const location = useLocation();

    const accessToken = getData(USER_VIEW_COURSE);
    const playerRef = useRef(null);
    const noteRefs = useRef({});
    const contentRefs = useRef({});
    const [ activeNoteId, setActiveNoteId ] = useState(null);
    const [ expandedMenus, setExpandedMenus ] = useState({});
    const [ expandedContents, setExpandedContents ] = useState({});
    const [ searchQuery, setSearchQuery ] = useState('');
    
    const handleNoteClick = (startTime, endTime, id, name) => {
        if (playerRef.current) {
            playerRef.current.currentTime(startTime);
            playerRef.current.play();
            setActiveNoteId(id);
            setSearchQuery('');
            if (noteRefs.current[id]) {
                noteRefs.current[id].scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    };

    const handleContentClick = (startTime, endTime, id, name, lectureId) => {
        if (playerRef.current) {
            playerRef.current.currentTime(startTime);
            playerRef.current.play();
            setActiveNoteId(lectureId);
            setSearchQuery('');
            if (contentRefs.current[id]) {
                contentRefs.current[id].scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    };

    const handleSyncVideoTime = () => {
        if (!playerRef.current) return;
        const currentTime = playerRef.current.currentTime();
        setSearchQuery('');
        dataLecture?.data?.some((item, index) => {
            if (item.kind === 3) {
                if (currentTime >= item.startTime && currentTime < item.endTime) {
                    setActiveNoteId(item.id);
                    if (noteRefs.current[item.id]) {
                        noteRefs.current[item.id].scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }

                    for (let i = index - 1; i >= 0; i--) {
                        if (dataLecture.data[i].kind === 1) {
                            setExpandedMenus(prev => ({
                                ...prev,
                                [dataLecture.data[i].id]: true,
                            }));
                            break; 
                        }
                    }
                    return true;
                }
            }
            return false;
        });
    };

    const toggleMenu = (index) => {
        setExpandedMenus((prev) => ({
            ...prev,
            [index]: !prev[index],
        }));
    };

    const toggleContent = (index) => {
        setExpandedContents((prev) => ({
            ...prev,
            [index]: !prev[index],
        }));
    };

    const handlePlayerReady = useCallback((player) => {
        playerRef.current = player;
    }, []);

    const { data: dataLecture } = useFetch(apiConfig.lecture.getListLecture, {
        immediate: true,
        params: {
            subjectId: id,
            token: accessToken,
        },
    });

    const handleCopyLecture = (startTime) => {
        const baseUrl = window.location.origin;

        const currentUrl = new URL(window.location.href);
        const searchParams = new URLSearchParams(currentUrl.search);
        searchParams.set('currentTime', Math.floor(startTime));

        const finalUrl = `${baseUrl}${location.pathname}?${searchParams.toString()}`;
        copyToClipboard(finalUrl);
    };

    const {
        data: dataSubject,
        error: errorSubject,
    } = useFetch(apiConfig.subject.getById, {
        immediate: true,
        pathParams: {
            id,
        },
        params: {
            token: accessToken,
        },
    });

    useEffect(() => {
        if (errorSubject) {
            if (errorSubject?.response?.data?.result === false){
                const errorCode = errorSubject?.response?.data?.code;
                if (errorCode === 'ERROR-SUBJECT-0000'){
                    navigate(routes.notFound.path);
                }
            }
        }
    }, [ errorSubject ]);

    useEffect(() => {
        if (playerRef.current && currentTime >= 0) {
            playerRef.current.currentTime(currentTime);
            handleSyncVideoTime(currentTime, dataLecture?.data);
        }
    }, [ currentTime, playerRef.current, dataLecture?.data ]);

    useEffect(() => {
        const player = playerRef.current;

        const handleTimeUpdate = () => {
            if (!player) return;

            const currentTime = player.currentTime();
            const lectures = dataLecture?.data || [];

            lectures.some((item, i) => {
                if (item.kind === 3 && currentTime >= item.startTime && currentTime < item.endTime) {
                    setActiveNoteId(prevActiveNoteId => {
                        if (prevActiveNoteId !== item.id) {
                            if (noteRefs.current[item.id]) {
                                noteRefs.current[item.id].scrollIntoView({ behavior: 'smooth', block: 'center' });
                            }

                            for (let j = i - 1; j >= 0; j--) {
                                if (lectures[j].kind === 1) {
                                    setExpandedMenus(prev => ({
                                        ...prev,
                                        [lectures[j].id]: true,
                                    }));
                                    break;
                                }
                            }
                            return item.id;
                        }
                        return prevActiveNoteId;
                    });
                    return true;
                }
                return false;
            });
        };

        if (player) {
            player.on('timeupdate', handleTimeUpdate);
        }

        return () => {
            if (player) {
                player.off('timeupdate', handleTimeUpdate);
            }
        };
    }, [ dataLecture?.data, playerRef.current ]);

    return (
        <RenderContext
            components={{
                desktop: {
                    defaultTheme: BookPage,
                },
                mobile: {
                    defaultTheme: BookMobilePage,
                },
            }}
            dataLecture={dataLecture?.data || []}
            dataSubject={dataSubject?.data || {}}
            noteRefs={noteRefs}
            contentRefs={contentRefs}
            handleNoteClick={handleNoteClick}
            handleContentClick={handleContentClick}
            handlePlayerReady={handlePlayerReady}
            handleSyncVideoTime={handleSyncVideoTime}
            handleCopyLecture={handleCopyLecture}
            toggleMenu={toggleMenu}
            activeNoteId={activeNoteId}
            expandedMenus={expandedMenus}
            setExpandedMenus={setExpandedMenus}
            toggleContent={toggleContent}
            expandedContents={expandedContents}
            setExpandedContents={setExpandedContents}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            navigate={navigate}
        />
    );
};
export default BookContainer;