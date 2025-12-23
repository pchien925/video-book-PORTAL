import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { SearchOutlined, SyncOutlined } from '@ant-design/icons';
import { ReactComponent as ArrowLeft } from '@assets/icons/ArrowLeft.svg';
import { ReactComponent as ArrownRight, ReactComponent as ArrowRight } from '@assets/icons/rightArrow.svg';
import ImageLogo from '@assets/images/imagelogo.png';
import VideoJsPlayer from '@components/common/form/VideoJsPlayer';
import { storageKeys } from '@constants';
import apiConfig from '@constants/apiConfig';
import useFetch from '@hooks/useFetch';
import routes from '@routes';
import { insertBaseURL } from '@utils';
import { getData } from '@utils/localStorage';
import { Button, Flex, Input } from 'antd';
import { Header } from 'antd/es/layout/layout';
import { clearAllBodyScrollLocks, disableBodyScroll } from 'body-scroll-lock';
import classNames from 'classnames';

import styles from './index.module.scss';
const { USER_VIEW_COURSE } = storageKeys;


export const VideoPage = ({ collapsed, onCollapse }) => {
    const params = useParams();
    const navigate = useNavigate();
    const accessToken = getData(USER_VIEW_COURSE);
    const [ isContentShifted, setContentShifted ] = useState(false);
    const [ isExpanded, setExpanded ] = useState(false);
    const playerRef = useRef(null);
    const [ notes, setNotes ] = useState([]);
    const [ open, setOpen ] = useState(false);

    const [ activeNoteId, setActiveNoteId ] = useState(null);

    function addMarkerRange(startTime) {
        const controlBar = document.querySelector('.vjs-progress-control');
        const duration = playerRef?.current.duration();

        const markerRange = document.createElement('div');
        markerRange.className = 'marker-range';

        const startPercent = (startTime / duration) * 100;
        // const endPercent = (endTime / duration) * 100;
        const widthPercent = startPercent * 0.12;

        markerRange.style.left = `calc(${startPercent}% + 7px)`;
        markerRange.style.width = `calc(${widthPercent}%)`;
        markerRange.style.top = `45%`;

        controlBar.appendChild(markerRange);
    }

    function clearMarkerRanges() {
        const markerRanges = document.querySelectorAll('.marker-range');
        markerRanges.forEach((range) => range.remove());
    }

    const addMarkers = (player, startTime, title) => {
        clearMarkerRanges();
        addMarkerRange(startTime);
    };

    const [ searchLecture, setSearchLecture ] = useState(null);
    const [ searchValue, setSearchValue ] = useState('');

    const {
        execute: lecture,
        loading: lectureLoading,
        data: dataLecture,
    } = useFetch(apiConfig.lecture.getListLecture, {
        immediate: true,
        params: {
            subjectId: params.id,
            token: accessToken,
        },
        mappingData: (data) => {
            try {
                if (data?.data?.length > 0) {
                    if (playerRef?.current) {
                        const current = data?.data?.find((item) => item.id === activeNoteId) || {};
                        if (!current) navigate(routes.notFound.path);
                        addMarkers(current.startTime, current.endTime);
                    }
                }
            } catch (error) {
                // console.error('Error in mappingData:', error);
                return null;
            }
            setNotes(data?.data || []);
            setSearchLecture(data?.data || []);
            return data;
        },
    });

    const {
        execute: lecturee,
        loading: lectureLoadingg,
        data: lectureDataa,
    } = useFetch(apiConfig.subject.getById, {
        immediate: true,
        pathParams: {
            id: params.id,
        },
        params: {
            token: accessToken,
        },
        onErrorInit: (err) => {
            navigate(routes.notFound.path);
        },
    });

    return (
        <div className={styles.wrapper}>
            <Header
                className={styles.appHeader}
                style={{ padding: 0, background: 'transparent', display: 'flex', alignItems: 'center' }}
            >
                <div className={styles.header}>
                    <Flex justify="start" width="100v" align="center" gap={8}>
                        <div>
                            <img
                                className={styles.image}
                                style={{ width: '50px', height: '50px', margin: '24px 0px 0px 24px' }}
                                src={ImageLogo}
                            />
                        </div>

                        <div>
                            <h1 className={styles.titleNote}>{lectureDataa?.data?.name}</h1>
                        </div>
                    </Flex>
                </div>
            </Header>
            <div className={styles.flexGrow}>
                <VideoContent
                    activeNoteId={activeNoteId}
                    notes={notes}
                    data={lectureDataa}
                    dataLecture={dataLecture}
                    isContentShifted={isContentShifted}
                    isExpanded={isExpanded}
                    addMarkers={addMarkers}
                    setActiveNoteId={setActiveNoteId}
                    setOpen={setOpen}
                    open={open}
                    params={params}
                    searchLecture={searchLecture}
                    setSearchValue={setSearchValue}
                    searchValue={searchValue}
                />
            </div>
        </div>
    );
};

export const VectorToggle = ({ setContentShifted, setExpanded, isExpanded, setOpen, open }) => {
    const [ isVector, setIsVector ] = useState(true);

    const toggleList = () => {
        setContentShifted((prev) => !prev);
        setIsVector(!isVector);
        setExpanded((prev) => !prev);
        // setOpen((prev) => !prev);
    };

    return (
        <div className={styles.vectorToggle}>
            {isVector ? (
                <ArrowLeft
                    className={styles.vectorIcon}
                    style={{ width: '20px', height: '20px', cursor: 'pointer', marginLeft: '-3px', marginTop: '5px' }}
                    onClick={toggleList}
                />
            ) : (
                <ArrowRight
                    className={styles.vectorIcon}
                    style={{ width: '20px', height: '20px', cursor: 'pointer', marginLeft: '3px', marginTop: '4px' }}
                    onClick={toggleList}
                />
            )}
        </div>
    );
};

export const VideoContent = ({
    activeNoteId,
    setActiveNoteId,
    notes,
    data,
    open,
    setOpen,
    dataLecture,
    params,
    searchLecture,
    setSearchValue,
    searchValue,
}) => {
    const playerRef = useRef(null);
    const isNoteProcessed = useRef(false);
    const handlePlayerReady = useCallback((player) => {
        playerRef.current = player;
    }, []);
    const [ isContentShifted, setContentShifted ] = useState(false);
    const [ isExpanded, setExpanded ] = useState(false);

    const queryParameters = new URLSearchParams(location.search);
    const startTimeParams = queryParameters.get('startTime');
    const endTimeParams = queryParameters.get('endTime');
    const subjectIdParams = queryParameters.get('subjectId');

    // const isParamsPresent = startTime && endTime && subjectId;

    function clearMarkerRanges() {
        const markerRanges = document.querySelectorAll('.marker-range');
        markerRanges.forEach((range) => range.remove());
    }

    const addMarkers = (player, startTime, endTime, name) => {
        clearMarkerRanges();
        // addMarkerRange(startTime, endTime);
    };

    const noteRefs = useRef({});

    const handleNoteClick = (startTime, endTime, id, name) => {
        if (playerRef.current) {
            playerRef.current.currentTime(startTime);
            playerRef.current.play();
            setActiveNoteId(id);
            if (noteRefs.current[id]) {
                noteRefs.current[id].scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    };

    const [ expandedNotes, setExpandedNotes ] = useState({});

    const toggleNote = (noteId, level) => {
        setExpandedNotes((prev) => ({
            ...prev,
            [noteId]: {
                ...prev[noteId],
                [level]: !prev[noteId]?.[level],
            },
        }));
    };

    const [ isSyncClicked, setIsSyncClicked ] = useState(false);
    const [ isSeeking, setIsSeeking ] = useState(false);
    const [ hasScrolled, setHasScrolled ] = useState(false);
    const [ isFirstNote, setIsFirstNote ] = useState(true);
    useEffect(() => {
        const player = playerRef.current;

        if (player) {
            const handleTimeUpdate = () => {
                const currentTime = player.currentTime();
                let activeNote = notes.find((note) => currentTime >= note.startTime && currentTime < note.endTime);

                if (isFirstNote && activeNote) {
                    setActiveNoteId(activeNote.id);
                    const currentSection = notes
                        .slice(
                            0,
                            notes.findIndex((note) => note.id === activeNote.id),
                        )
                        .reverse()
                        .find((note) => note.kind === 1);

                    setExpandedNotes((prev) => ({
                        ...prev,
                        [currentSection.id]: {
                            ...prev[currentSection.id],
                            lecture: true,
                        },
                    }));

                    addMarkers(player, activeNote.startTime, activeNote.endTime, activeNote.name);

                    if (noteRefs.current[activeNote.id]) {
                        noteRefs.current[activeNote.id].scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                    setIsFirstNote(false);
                } else if (currentTime === 0 && !isFirstNote) {
                    setHasScrolled(false);
                } else if (!activeNote) {
                    setHasScrolled(false);
                }

                if (!startTimeParams && !endTimeParams && !subjectIdParams) {
                    if (isSyncClicked && activeNote) {
                        setActiveNoteId(activeNote.id);

                        const currentSection = notes
                            .slice(
                                0,
                                notes.findIndex((note) => note.id === activeNote.id),
                            )
                            .reverse()
                            .find((note) => note.kind === 1);

                        setExpandedNotes((prev) => ({
                            ...prev,
                            [currentSection.id]: {
                                ...prev[currentSection.id],
                                lecture: true,
                            },
                        }));

                        addMarkers(player, activeNote.startTime, activeNote.endTime, activeNote.name);

                        if (noteRefs.current[activeNote.id]) {
                            noteRefs.current[activeNote.id].scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                    }
                } else {
                    if (activeNote && !isNoteProcessed.current) {
                        setActiveNoteId(activeNote.id);

                        const currentSection = notes
                            .slice(
                                0,
                                notes.findIndex((note) => note.id === activeNote.id),
                            )
                            .reverse()
                            .find((note) => note.kind === 1);

                        setExpandedNotes((prev) => ({
                            ...prev,
                            [currentSection.id]: {
                                ...prev[currentSection.id],
                                lecture: true,
                            },
                        }));

                        isNoteProcessed.current = true;

                        if (noteRefs.current[activeNote.id]) {
                            noteRefs.current[activeNote.id].scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                    }
                }

                if (isSyncClicked && activeNote) {
                    setActiveNoteId(activeNote.id);

                    const currentSection = notes
                        .slice(
                            0,
                            notes.findIndex((note) => note.id === activeNote.id),
                        )
                        .reverse()
                        .find((note) => note.kind === 1);

                    setExpandedNotes((prev) => ({
                        ...prev,
                        [currentSection.id]: {
                            ...prev[currentSection.id],
                            lecture: true,
                        },
                    }));

                    addMarkers(player, activeNote.startTime, activeNote.endTime, activeNote.name);

                    if (noteRefs.current[activeNote.id]) {
                        noteRefs.current[activeNote.id].scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }
            };

            const handleSeekStart = () => setIsSeeking(true);
            const handleSeekEnd = () => setIsSeeking(false);

            // Gắn các sự kiện
            player.on('timeupdate', handleTimeUpdate);
            player.on('seeking', handleSeekStart);
            player.on('seeked', handleSeekEnd);

            return () => {
                player.off('timeupdate', handleTimeUpdate);
                player.off('seeking', handleSeekStart);
                player.off('seeked', handleSeekEnd);
            };
        }
    }, [ notes, isSyncClicked, isSeeking, hasScrolled, isFirstNote ]);

    useEffect(() => {
        const player = playerRef.current;
        if (player && startTimeParams && endTimeParams && subjectIdParams) {
            player.ready(() => {
                handleNoteClick(Number(startTimeParams), Number(endTimeParams), Number(subjectIdParams));
            });
        }
    }, [ startTimeParams, endTimeParams, subjectIdParams, playerRef.current ]);

    const groupedLectures = dataLecture?.data?.reduce?.((acc, lecture) => {
        if (lecture.kind === 1) {
            acc.push({ ...lecture, children: [] });
        } else if (lecture.kind === 3 && acc.length > 0) {
            acc[acc.length - 1].children.push(lecture);
        }
        return acc;
    }, []);

    const [ activeChild, setActiveChild ] = useState(null);

    let lastLectureName = '';

    useEffect(() => {
        toggleNote('7941703267876864', 'lecture');
    }, []);
    const modalRef = useRef();

    useEffect(() => {
        if (open) {
            setTimeout(() => {
                modalRef.current && disableBodyScroll(modalRef.current);
            });
        }

        return () => {
            clearAllBodyScrollLocks();
        };
    }, [ open ]);
    const getLectureContentsResult = (content) => {
        if (!content.lectureLibrary || !Array.isArray(content.lectureLibrary.lectureContents)) {
            return '';
        }

        return content.lectureLibrary.lectureContents
            .filter((item) => item.content && item.content.toLowerCase().includes(searchValue.toLowerCase()))
            .map((item, index, array) => {
                const doc = new DOMParser().parseFromString(item.content, 'text/html');
                const convertToHTLM = [ ...doc.body.children ]?.map((el) => el);
                const file = convertToHTLM?.find((item) =>
                    item?.innerText.toLowerCase().includes(searchValue.toLowerCase()),
                );

                if (!file) {
                    // Trường hợp không tìm thấy phần tử phù hợp
                    return `<div style="border-bottom: ${index < array.length - 1 ? '1px solid #ccc' : 'none'}; padding-left: 45px; padding-top: 15px; padding-bottom: 15px; width: 100%; box-sizing: border-box; height: 60px; display:flex; align-items : center;"><div style="display: -webkit-box; -webkit-line-clamp: 2;-webkit-box-orient: vertical; overflow: hidden;">No matching content found</div></div>`;
                }

                var regEx = new RegExp('(' + searchValue + ')(?!([^<]+)?>)', 'gi');
                var itemSearch = file.outerHTML.replace(regEx, '<strong style="color: blue;">$1</strong>');

                return `<div style="border-bottom: ${index < array.length - 1 ? '1px solid #ccc' : 'none'}; padding-left: 45px; padding-top: 15px; padding-bottom: 15px; width: 100%; box-sizing: border-box; height: 60px; display:flex; align-items : center;"><div style="display: -webkit-box; -webkit-line-clamp: 2;-webkit-box-orient: vertical; overflow: hidden;">${itemSearch}</div></div>`;
            })
            .join('');
    };

    const getContent = (content) => {
        const highlightedContent = (content, searchValue) => {
            return content.toLowerCase().trim().includes(searchValue.toLowerCase().trim())
                ? `<strong style="color: blue; margin-left: 0px; background-color: #ebecf0; padding: 15px 9px 15px 40px; display: block; min-height : 60px; display:flex; align-items : center;">${content}</strong>`
                : `<strong style="margin-left: 0px; background-color: #ebecf0; padding: 15px 9px 15px 40px; display: block; min-height : 60px; display:flex; align-items : center;">${content}</strong>`;
        };

        const highlightedName = highlightedContent(content.name, searchValue);
        const lectureContentsResult = getLectureContentsResult(content);
        return highlightedName + lectureContentsResult;
    };

    const handleSection = (lecture) => {
        const currentSection = notes
            .slice(notes.findIndex((note) => note.id === lecture.id))
            .find((note) => note.kind === 3);
        setExpandedNotes((prev) => ({
            ...prev,
            [lecture.id]: {
                ...prev[lecture.id],
                lecture: true,
            },
        }));
        handleNoteClick(currentSection.startTime, currentSection.endTime, currentSection.id, currentSection.title);
        setSearchValue(null);
    };
    return (
        <div className={classNames(styles.content, 'ql-editor')}>
            <div className={`${styles.contentLeft} `}>
                <div className={styles.videoSrc}>
                    <VideoJsPlayer
                        handlePlayerReady={handlePlayerReady}
                        source={`${data?.data?.link}`}
                        className={styles.video}
                        height="auto"
                        name={data?.data?.name}
                        courseName={data?.data?.author?.fullName}
                        courseImage={data?.data?.subject?.avatarPath}
                    />
                </div>

                <div className={styles.desc}>
                    <div style={{ fontSize: '24px', fontWeight: '500', marginBottom: '10px' }}>
                        <div className={styles.titleVideo}>{data?.data?.name}</div>
                    </div>

                    <div className={styles.description} style={{ overflow: 'hidden' }}>
                        <div
                            className={styles.title}
                            style={{ overflow: 'hidden' }}
                            dangerouslySetInnerHTML={{ __html: data?.data?.description }}
                        />
                    </div>
                </div>
            </div>

            <div className={styles.container}>
                <div
                    className={`${styles.contentRight} ${
                        isExpanded ? styles.contentRightExpanded : styles.contentRightCollapsed
                    }`}
                >
                    <div style={{ width: '100%' }}>
                        <Flex
                            justify="end"
                            align="center"
                            style={{
                                marginBottom: '20px',
                                marginRight: '8px',
                            }}
                            gap={8}
                        >
                            <div className={styles.arrowButton}>
                                <VectorToggle
                                    setContentShifted={setContentShifted}
                                    setExpanded={setExpanded}
                                    isExpanded={isExpanded}
                                />
                            </div>
                            <div style={{ flexGrow: 1 }}>
                                <Input
                                    placeholder="Tìm kiếm..."
                                    value={searchValue}
                                    onChange={(e) => setSearchValue(e.target.value)}
                                    style={{ width: '100%', height: '48px' }}
                                />
                            </div>

                            <Button
                                icon={<SyncOutlined />}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    const currentTime = playerRef.current ? playerRef.current.currentTime() : 0;
                                    let activeNote = notes.find(
                                        (note) => currentTime <= note.startTime + note.duration,
                                    );
                                    if (activeNote) {
                                        const { id } = activeNote;
                                        if (noteRefs.current[id]) {
                                            noteRefs.current[id].scrollIntoView({
                                                behavior: 'smooth',
                                                block: 'start',
                                            });
                                        }
                                    }
                                    setIsSyncClicked(true);
                                    setTimeout(() => setIsSyncClicked(false), 500);
                                }}
                                style={{ padding: '24px' }}
                            />
                        </Flex>
                    </div>
                    <div className={styles.scroll}>
                        {searchValue ? (
                            groupedLectures && groupedLectures.length > 0 ? (
                                groupedLectures.map((lecture, index) => {
                                    const currentLectureName = lecture.name;

                                    const highlightedLectureName = currentLectureName
                                        .toLowerCase()
                                        .includes(searchValue.toLowerCase())
                                        ? `<strong style="color: blue;">${currentLectureName}</strong>`
                                        : currentLectureName;

                                    if (currentLectureName.toLowerCase().includes(searchValue.toLowerCase())) {
                                        return (
                                            <div key={lecture.id} className={styles.item}>
                                                <div
                                                    dangerouslySetInnerHTML={{
                                                        __html: highlightedLectureName,
                                                    }}
                                                    style={{
                                                        marginTop: '20px',
                                                        marginBottom: '20px',
                                                        cursor: 'pointer',
                                                        marginLeft: '15px',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                    }}
                                                    onClick={() => {
                                                        handleSection(lecture);
                                                    }}
                                                />

                                                {lecture.children &&
                                                        lecture.children
                                                            .filter(
                                                                (item) =>
                                                                    (item.lectureContents &&
                                                                        item.lectureContents.some(
                                                                            (contentt) =>
                                                                                contentt.content &&
                                                                                contentt.content
                                                                                    .toLowerCase()
                                                                                    .includes(
                                                                                        searchValue.toLowerCase(),
                                                                                    ),
                                                                        )) ||
                                                                    item.name
                                                                        .toLowerCase()
                                                                        .includes(searchValue.toLowerCase()),
                                                            )
                                                            .map((content) => {
                                                                return (
                                                                    <div
                                                                        key={content.id}
                                                                        style={{ fontSize: '16px' }}
                                                                        onClick={() => {
                                                                            handleNoteClick(
                                                                                content.startTime,
                                                                                content.endTime,
                                                                                content.id,
                                                                                content.title,
                                                                            );
                                                                            const lectureId = lecture.id;
                                                                            if (noteRefs.current[lectureId]) {
                                                                                noteRefs.current[
                                                                                    lectureId
                                                                                ].scrollIntoView({
                                                                                    behavior: 'smooth',
                                                                                    block: 'start',
                                                                                });
                                                                            }
                                                                            setSearchValue();
                                                                            setActiveNoteId(content.id);
                                                                        }}
                                                                    >
                                                                        <div></div>

                                                                        <div
                                                                            dangerouslySetInnerHTML={{
                                                                                __html: getContent(content),
                                                                            }}
                                                                            onClick={(e) => {
                                                                                const currentSection = notes
                                                                                    .slice(
                                                                                        0,
                                                                                        notes.findIndex(
                                                                                            (note) =>
                                                                                                note.id === content.id,
                                                                                        ),
                                                                                    )
                                                                                    .reverse()
                                                                                    .find((note) => note.kind === 1);

                                                                                setExpandedNotes((prev) => ({
                                                                                    ...prev,
                                                                                    [currentSection.id]: {
                                                                                        ...prev[currentSection.id],
                                                                                        lecture: true,
                                                                                    },
                                                                                }));
                                                                                handleNoteClick(
                                                                                    content.startTime,
                                                                                    content.endTime,
                                                                                    content.id,
                                                                                    content.title,
                                                                                );
                                                                                setActiveChild(content);
                                                                            }}
                                                                            style={{
                                                                                cursor: 'pointer',
                                                                                fontSize: '13px',
                                                                                background: 'white',
                                                                                height: '100%',
                                                                                width: '100%',
                                                                            }}
                                                                        />
                                                                    </div>
                                                                );
                                                            })}
                                            </div>
                                        );
                                    } else {
                                        return (
                                            <div key={lecture.id} className={styles.item}>
                                                {lecture.children &&
                                                        lecture.children
                                                            .filter(
                                                                (content) =>
                                                                    (content.lectureLibrary.lectureContents &&
                                                                        content.lectureLibrary.lectureContents.some(
                                                                            (contentt) =>
                                                                                contentt.content &&
                                                                                contentt.content
                                                                                    .toLowerCase()
                                                                                    .includes(
                                                                                        searchValue.toLowerCase(),
                                                                                    ),
                                                                        )) ||
                                                                    content.name
                                                                        .toLowerCase()
                                                                        .includes(searchValue.toLowerCase()),
                                                            )
                                                            .map((content) => {
                                                                const shouldDisplayLectureName =
                                                                    currentLectureName !== lastLectureName;
                                                                lastLectureName = currentLectureName;

                                                                return (
                                                                    <div
                                                                        key={content.id}
                                                                        style={{ fontSize: '16px' }}
                                                                        onClick={() => {
                                                                            handleNoteClick(
                                                                                content.startTime,
                                                                                content.endTime,
                                                                                content.id,
                                                                                content.title,
                                                                            );
                                                                            const lectureId = lecture.id;
                                                                            if (noteRefs.current[lectureId]) {
                                                                                noteRefs.current[
                                                                                    lectureId
                                                                                ].scrollIntoView({
                                                                                    behavior: 'smooth',
                                                                                    block: 'start',
                                                                                });
                                                                            }
                                                                            setSearchValue();
                                                                            setActiveNoteId(content.id);
                                                                        }}
                                                                    >
                                                                        {shouldDisplayLectureName && (
                                                                            <div
                                                                                dangerouslySetInnerHTML={{
                                                                                    __html: highlightedLectureName,
                                                                                }}
                                                                                style={{
                                                                                    marginTop: '20px',
                                                                                    marginBottom: '20px',
                                                                                    cursor: 'pointer',
                                                                                    marginLeft: '30px',
                                                                                    fontSize: '16px',
                                                                                    fontWeight: '500',
                                                                                }}
                                                                                onClick={(e) => {
                                                                                    handleNoteClick(
                                                                                        lecture.startTime,
                                                                                        lecture.endTime,
                                                                                        lecture.id,
                                                                                        lecture.name,
                                                                                    );
                                                                                }}
                                                                            ></div>
                                                                        )}
                                                                        <div></div>
                                                                        <div
                                                                            dangerouslySetInnerHTML={{
                                                                                __html: getContent(
                                                                                    insertBaseURL(content),
                                                                                ),
                                                                            }}
                                                                            onClick={(e) => {
                                                                                const currentSection = notes
                                                                                    .slice(
                                                                                        0,
                                                                                        notes.findIndex(
                                                                                            (note) =>
                                                                                                note.id === content.id,
                                                                                        ),
                                                                                    )
                                                                                    .reverse()
                                                                                    .find((note) => note.kind === 1);

                                                                                setExpandedNotes((prev) => ({
                                                                                    ...prev,
                                                                                    [currentSection.id]: {
                                                                                        ...prev[currentSection.id],
                                                                                        lecture: true,
                                                                                    },
                                                                                }));
                                                                                handleNoteClick(
                                                                                    content.startTime,
                                                                                    content.endTime,
                                                                                    content.id,
                                                                                    content.title,
                                                                                );
                                                                                setActiveChild(content);
                                                                            }}
                                                                            style={{
                                                                                cursor: 'pointer',
                                                                                fontSize: '13px',
                                                                                background: 'white',
                                                                                height: '100%',
                                                                                width: '100%',
                                                                            }}
                                                                        ></div>
                                                                    </div>
                                                                );
                                                            })}
                                            </div>
                                        );
                                    }
                                })
                            ) : (
                                <div>Không tìm thấy kết quả nào.</div>
                            )
                        ) : groupedLectures && groupedLectures.length > 0 ? (
                            groupedLectures.map((lecture, index) => {
                                return (
                                    <div key={lecture.id} className={styles.item}>
                                        <div
                                            className={`${styles.timeTitle} ${activeNoteId === lecture.id ? styles.activeNote : ''} ${
                                                index % 2 === 0 ? styles.evenNote : styles.oddNote
                                            }`}
                                            onClick={() => {
                                                // Cập nhật activeNoteId khi nhấn vào lecture.name
                                                handleNoteClick(
                                                    lecture.startTime,
                                                    // lecture.endTime,
                                                    lecture.id,
                                                    lecture.name,
                                                ),
                                                toggleNote(lecture.id, 'lecture');
                                                // setActiveNoteId(lecture.id);
                                            }}
                                        >
                                            <div
                                                className={`${styles.noteTitle} ${expandedNotes[lecture.id] ? styles.noteTitleExpanded : ''}`}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    toggleNote(lecture.id);
                                                }}
                                            >
                                                <strong>{lecture.name}</strong>
                                            </div>
                                            <div className={styles.iconArrown}>
                                                <ArrownRight
                                                    className={classNames(
                                                        styles.arrow,
                                                        styles.arrowTop,
                                                        expandedNotes[lecture.id]?.lecture && styles.rotated,
                                                    )}
                                                    style={{ cursor: 'pointer' }}
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        toggleNote(lecture.id, 'lecture');
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        {expandedNotes[lecture.id]?.lecture &&
                                                lecture.children.map((child, index1) => {
                                                    const currentTime = playerRef.current
                                                        ? playerRef.current.currentTime()
                                                        : 0;
                                                    return (
                                                        <div
                                                            key={child.id}
                                                            ref={(el) => (noteRefs.current[child.id] = el)}
                                                            className={styles.item}
                                                            style={{
                                                                background: '#ebecf0',
                                                                width: '100%',
                                                                borderRadius: '0px',
                                                                marginBottom: '1px',
                                                                display: 'flex',
                                                                flexDirection: 'column',
                                                                gap: '1px',
                                                            }}
                                                        >
                                                            <div
                                                                className={`${styles.timeTitle} ${activeNoteId === child.id ? styles.activeNote : ''} ${
                                                                    index1 % 2 === 0 ? styles.evenNote : styles.oddNote
                                                                }`}
                                                                onClick={() => {
                                                                    const { startTime, endTime, id, name } = child;
                                                                    handleNoteClick(startTime, endTime, id, name);
                                                                    setActiveChild(child);
                                                                }}
                                                                style={{
                                                                    cursor: 'pointer',
                                                                    display: 'flex',
                                                                    alignItems: 'center',
                                                                    justifyContent: 'space-between',
                                                                }}
                                                            >
                                                                <div
                                                                    className={styles.noteTitle}
                                                                    style={{
                                                                        marginLeft: '15px',
                                                                        fontSize: '14.5px',
                                                                    }}
                                                                >
                                                                    <strong>{child.name}</strong>
                                                                </div>
                                                                <div className={styles.iconArrown}>
                                                                    <ArrownRight
                                                                        className={classNames(
                                                                            styles.arrow,
                                                                            styles.arrowTop,
                                                                            expandedNotes[child.id]?.child &&
                                                                                styles.rotated,
                                                                        )}
                                                                        style={{
                                                                            background: 'transparent',
                                                                            cursor: 'pointer',
                                                                        }}
                                                                        onClick={(e) => {
                                                                            e.stopPropagation();
                                                                            toggleNote(child.id, 'child');
                                                                        }}
                                                                    />
                                                                </div>
                                                            </div>
                                                            {expandedNotes[child.id]?.child &&
                                                            child.lectureLibrary &&
                                                            Array.isArray(child.lectureLibrary.lectureContents) &&
                                                            child.lectureLibrary.lectureContents.length > 0 ? (
                                                                    child.lectureLibrary.lectureContents
                                                                        .filter((i) => i.content)
                                                                        .map((content, index1) => (
                                                                            <div
                                                                                key={content.id}
                                                                                ref={(el) =>
                                                                                    (noteRefs.current[content.id] = el)
                                                                                }
                                                                                className={styles.item}
                                                                                style={{
                                                                                    fontSize: '13px',
                                                                                    paddingLeft: '35px',
                                                                                    background: 'white',
                                                                                    width: '100%',
                                                                                    borderRadius: '0px',
                                                                                    marginBottom: '1px',
                                                                                }}
                                                                                onClick={() => {
                                                                                    const { startTime, endTime, id, name } =
                                                                                    content;
                                                                                    handleNoteClick(
                                                                                        startTime,
                                                                                        endTime,
                                                                                        id,
                                                                                        name,
                                                                                    );
                                                                                    setActiveChild(content);
                                                                                }}
                                                                            >
                                                                                <div
                                                                                    className={`${styles.timeTitle} ${
                                                                                        index1 % 2 === 0
                                                                                            ? styles.evenNote
                                                                                            : styles.oddNote
                                                                                    }`}
                                                                                >
                                                                                    <div
                                                                                        className={styles.noteTitle}
                                                                                        style={{
                                                                                            padding: '10px 15px 10px 0px',
                                                                                        }}
                                                                                    >
                                                                                        <div
                                                                                            className={styles.titleContent}
                                                                                        >
                                                                                            {content?.title}
                                                                                        </div>
                                                                                        {content?.content && (
                                                                                            <div
                                                                                                className={
                                                                                                    styles.lineHeight
                                                                                                }
                                                                                                dangerouslySetInnerHTML={{
                                                                                                    __html: insertBaseURL(
                                                                                                        content.content,
                                                                                                    ),
                                                                                                }}
                                                                                            ></div>
                                                                                        )}
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        ))
                                                                ) : (
                                                                    <div className={styles.emptyContent}></div>
                                                                )}
                                                        </div>
                                                    );
                                                })}
                                    </div>
                                );
                            })
                        ) : (
                            <div> </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
