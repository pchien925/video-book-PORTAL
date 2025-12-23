import React from 'react';
import RichTextViewer from '@components/common/elements/RichTextViewer';
import VideoJsPlayer from '@components/common/form/VideoJsPlayer';
import useDisclosure from '@hooks/useDisclosure';
import classNames from 'classnames';

import BookHeader from './BookHeader';
import LectureContent from './LectureContent';
import NavDrawer from './NavDrawer';

import styles from './index.module.scss';

const BookMobilePage = ({
    dataLecture,
    dataSubject,
    noteRefs,
    contentRefs,
    handleNoteClick,
    handlePlayerReady,
    handleSyncVideoTime,
    handleCopyLecture,
    handleContentClick,
    toggleMenu,
    toggleContent,
    activeNoteId,
    expandedMenus,
    setExpandedMenus,
    expandedContents,
    setExpandedContents,
    searchQuery,
    setSearchQuery,
    navigate,
}) => {
    const [ opened, { open, close } ] = useDisclosure();

    return (
        <div className={styles.container}>
            <BookHeader title={dataSubject?.name || ''} openDrawer={open} navigate={navigate} />
            <div className={styles.content}>
                <div className={classNames(styles.videoContent, 'ql-editor')}>
                    <VideoJsPlayer 
                        handlePlayerReady={handlePlayerReady}
                        source={dataSubject?.link}
                        height="auto"
                        className={styles.videoPlayer}
                    />
                </div>
                <div className={styles.videoInfo}>
                    <div className={styles.videoTitle}>
                        <p>Mô tả bài giảng</p>
                    </div>
                    <div className={styles.videoDescription}>
                        <RichTextViewer content={dataSubject?.description} />
                    </div>
                </div>
            </div>
            <NavDrawer open={opened} onClose={close} direction='right' headerTitle="Nội dung">
                <LectureContent 
                    dataLecture={dataLecture} 
                    expandedMenus={expandedMenus} 
                    noteRefs={noteRefs} 
                    contentRefs={contentRefs}
                    activeNoteId={activeNoteId}
                    handleNoteClick={handleNoteClick}
                    handleSyncVideoTime={handleSyncVideoTime}
                    handleCopyLecture={handleCopyLecture}
                    handleContentClick={handleContentClick}
                    toggleMenu={toggleMenu}
                    toggleContent={toggleContent}
                    expandedContents={expandedContents}
                    setExpandedContents={setExpandedContents}
                    setExpandedMenus={setExpandedMenus}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                />
            </NavDrawer>
        </div>
    );
};
export default BookMobilePage;