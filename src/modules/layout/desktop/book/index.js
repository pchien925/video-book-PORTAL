import React, { useEffect, useState } from 'react';
import classNames from 'classnames';

import BookHeader from './BookHeader';
import Sidebar from './Sidebar';
import VideoContent from './VideoContent';

import styles from './index.module.scss';

const BookPage = ({ 
    dataLecture, 
    dataSubject, 
    noteRefs,
    contentRefs,
    handleNoteClick,
    handleContentClick,
    handlePlayerReady,
    handleSyncVideoTime,
    handleCopyLecture,
    toggleMenu,
    activeNoteId,
    expandedMenus,
    setExpandedMenus,
    toggleContent,
    expandedContents,
    setExpandedContents,
    searchQuery,
    setSearchQuery,
    navigate,
}) => {
    const [ isExpanded, setIsExpanded ] = React.useState(false);
    const toggleSidebar = () => {
        setIsExpanded(!isExpanded);
    };
    return (
        <div className={styles.container}>
            <BookHeader title={dataSubject?.name} navigate={navigate}/>
            <div className={`${styles.content} ${classNames('ql-editor')} ${isExpanded ? styles.expanded : ''}`}>
                <div className={styles.videoContent}>
                    <VideoContent dataSubject={dataSubject} handlePlayerReady={handlePlayerReady} />
                </div>
                <div className={styles.lectureContent}>
                    <Sidebar 
                        dataLecture={dataLecture}
                        noteRefs={noteRefs}
                        contentRefs={contentRefs}
                        isExpanded={isExpanded}
                        handleNoteClick={handleNoteClick}
                        handleContentClick={handleContentClick}
                        handleSyncVideoTime={handleSyncVideoTime}
                        handleCopyLecture={handleCopyLecture}
                        toggleMenu={toggleMenu}
                        toggleContent={toggleContent}
                        toggleSidebar={toggleSidebar}
                        activeNoteId={activeNoteId}
                        expandedMenus={expandedMenus}
                        setExpandedMenus={setExpandedMenus}
                        expandedContents={expandedContents}
                        setExpandedContents={setExpandedContents}
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                    />
                </div>
            </div>
        </div>
    );
};
export default BookPage;