import React, { useState } from "react";
import { ReactComponent as ArrowLeft } from '@assets/icons/ArrowLeft.svg';
import { ReactComponent as ArrowRight } from '@assets/icons/rightArrow.svg';
import { ReactComponent as SyncIcon } from '@assets/icons/sync-icon.svg';
import Button from "@components/common/elements/Button";
import Input from "@components/common/elements/Input";

import LectureContent from "./LectureContent";

import styles from './Sidebar.module.scss';

const Sidebar = ({ 
    isExpanded,
    dataLecture,
    noteRefs,
    contentRefs,
    handleNoteClick,
    handleContentClick,
    handleSyncVideoTime,
    handleCopyLecture,
    toggleSidebar,
    toggleMenu,
    toggleContent,
    activeNoteId,
    expandedMenus,
    setExpandedMenus,
    expandedContents,
    setExpandedContents,
    searchQuery,
    setSearchQuery,
}) => {

    return (
        <div className={`${styles.sidebar} ${isExpanded ? styles.expanded : ''}`}>
            <div className={styles.header}>
                <div className={styles.toggleButton}>
                    <Button variant="primary" size="small" onClick={toggleSidebar} className={styles.button}>
                        {isExpanded ? <ArrowRight className={styles.arrowIcon} /> : <ArrowLeft className={styles.arrowIcon} />}
                    </Button>
                </div>
                <Input placeholder="Tìm kiếm..." className={styles.inputSearch} onChange={(e) => setSearchQuery(e.target.value)} value={searchQuery} />
                <div className={styles.action}>
                    <Button 
                        size="small" 
                        variant="secondary" 
                        className={styles.refreshButton}
                        onClick={() => handleSyncVideoTime()}
                    >
                        <SyncIcon  className={styles.refreshIcon} />
                    </Button>
                </div>
            </div>
            <div className={styles.contentWrapper}>
                <LectureContent 
                    dataLecture={dataLecture}
                    noteRefs={noteRefs}
                    contentRefs={contentRefs}
                    handleNoteClick={handleNoteClick}
                    handleContentClick={handleContentClick}
                    handleCopyLecture={handleCopyLecture}
                    toggleMenu={toggleMenu}
                    toggleContent={toggleContent}
                    activeNoteId={activeNoteId}
                    expandedMenus={expandedMenus}
                    setExpandedMenus={setExpandedMenus}
                    expandedContents={expandedContents}
                    setExpandedContents={setExpandedContents}
                    searchQuery={searchQuery}
                />
            </div>
        </div>
    );
};

export default Sidebar;