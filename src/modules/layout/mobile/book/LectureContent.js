import React, { useEffect, useMemo } from "react";
import { ReactComponent as ArrowRight } from "@assets/icons/arrow-right.svg";
import { ReactComponent as CopyIcon } from "@assets/icons/copy-icon.svg";
import { ReactComponent as SyncIcon } from "@assets/icons/sync-icon.svg";
import Button from "@components/common/elements/Button";
import Input from "@components/common/elements/Input";
import { stripHtml } from "@utils";

import styles from "./LectureContent.module.scss";

const LectureContent = ({ 
    dataLecture, 
    activeNoteId, 
    noteRefs,
    contentRefs,
    handleNoteClick,
    handleCopyLecture,
    toggleMenu,
    toggleContent,
    handleSyncVideoTime, 
    handleContentClick,
    expandedContents,
    setExpandedContents,
    expandedMenus, 
    setExpandedMenus,
    searchQuery,
    setSearchQuery, 
}) => {
    const highlightText = (text, query) => {
        if (!query || typeof text !== 'string') return text;

        const trimmedQuery = query.trim();
        if (!trimmedQuery) return text;

        const escapedQuery = trimmedQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(`(${escapedQuery})`, 'gi');

        const parts = text.split(regex);

        return parts.map((part, index) =>
            regex.test(part) ? (
                <span key={index} style={{ color: 'blue' }}>
                    {part}
                </span>
            ) : (
                <span key={index} style={{ whiteSpace: 'pre-wrap' }}>
                    {part}
                </span>
            ),
        );
    };

    const highlightHtmlContent = (html, query) => {
        if (!query || typeof html !== "string") return html;

        const trimmedQuery = query.trim();
        if (!trimmedQuery) return html;

        const parser = new DOMParser();
        const doc = parser.parseFromString(html, "text/html");

        const pElements = doc.getElementsByTagName("p");
        const matchedPElements = [];

        const escapedQuery = trimmedQuery.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const regex = new RegExp(`(${escapedQuery})`, "gi");

        for (let p of pElements) {
            if (p.textContent.toLowerCase().includes(trimmedQuery.toLowerCase())) {
                p.innerHTML = p.innerHTML.replace(
                    regex,
                    '<span style="color: blue; display: inline">$1</span>',
                );
                matchedPElements.push(p.outerHTML);
            }
        }

        return matchedPElements.length > 0 ? matchedPElements.join("") : "";
    };

    const groupedLectures = useMemo(() => {
        if (!Array.isArray(dataLecture)) return [];
        return dataLecture.reduce((acc, lecture) => {
            if (lecture.kind === 1) {
                acc.push({ ...lecture, children: [] });
            } else if (lecture.kind === 3 && acc.length > 0) {
                acc[acc.length - 1].children.push(lecture);
            }
            return acc;
        }, []);
    }, [ dataLecture ]);

    const filteredLectures = useMemo(() => {
        if (!searchQuery) return groupedLectures;

        const lowerQuery = searchQuery.toLowerCase();

        return groupedLectures
            .map((lecture) => {
                const isParentMatch = lecture.name?.toLowerCase().includes(lowerQuery);

                const matchedChildren = lecture.children
                    .map((child) => {
                        const isChildMatch = child.name?.toLowerCase().includes(lowerQuery);

                        const matchedContents = child?.lectureLibrary?.lectureContents
                            ?.filter((content) =>
                                stripHtml(content.content)?.toLowerCase().includes(lowerQuery) ||
                                content.title?.toLowerCase().includes(lowerQuery),
                            )
                            .map((content) => ({
                                ...content,
                                plainContent: stripHtml(content.content),
                            }));

                        if (isChildMatch || matchedContents?.length > 0) {
                            return {
                                ...child,
                                lectureLibrary: {
                                    ...child.lectureLibrary,
                                    lectureContents: isChildMatch
                                        ? child.lectureLibrary?.lectureContents
                                        : matchedContents,
                                },
                            };
                        }
                        return null;
                    })
                    .filter(Boolean);

                if (isParentMatch || matchedChildren.length > 0) {
                    return {
                        ...lecture,
                        children: isParentMatch ? lecture.children : matchedChildren,
                    };
                }
                return null;
            })
            .filter(Boolean);
    }, [ searchQuery, groupedLectures ]);

    useEffect(() => {
        if (!searchQuery) {
            setExpandedMenus({ ...expandedMenus });
            setExpandedContents({ ...expandedContents });
            return;
        }

        const newExpandedMenus = {};
        const newExpandedContents = {};

        filteredLectures.forEach((lecture) => {
            const hasMatchingChildren = lecture.children.some((child) =>
                child.name?.toLowerCase().includes(searchQuery.toLowerCase()),
            );
            const hasMatchingContents = lecture.children.some((child) =>
                child.lectureLibrary?.lectureContents?.some(
                    (content) =>
                        stripHtml(content.content)?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            content.title?.toLowerCase().includes(searchQuery.toLowerCase()),
                ),
            );

            newExpandedMenus[lecture.id] = hasMatchingChildren || hasMatchingContents;

            lecture.children.forEach((child) => {
                const hasContentMatch = child.lectureLibrary?.lectureContents?.some(
                    (content) =>
                        stripHtml(content.content)?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            content.title?.toLowerCase().includes(searchQuery.toLowerCase()), 
                );
                newExpandedContents[child.id] = hasContentMatch;
            });
        });

        setExpandedMenus(newExpandedMenus);
        setExpandedContents(newExpandedContents);
    }, [ searchQuery, filteredLectures ]);
    
    useEffect(() => {
        if (groupedLectures.length > 0) {
            const allMenus = {};
                
            groupedLectures.forEach((lecture) => {
                allMenus[lecture.id] = true;
            });
    
            setExpandedMenus(allMenus);
        }
    }, [ groupedLectures ]);

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <Input placeholder="Tìm kiếm..." className={styles.inputSearch} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                <div className={styles.action}>
                    <Button
                        size="small"
                        variant="secondary"
                        className={styles.refreshButton}
                        onClick={() => handleSyncVideoTime()}
                    >
                        <SyncIcon className={styles.syncIcon} />
                    </Button>
                </div>
            </div>

            <div className={styles.content}>
                {filteredLectures?.map((lecture) => (
                    <div key={lecture.id} className={styles.lectureWrapper}>
                        <div
                            className={styles.lectureParent}
                            onClick={() => toggleMenu(lecture.id)}
                        >
                            <div className={styles.lectureTitle}>
                                {highlightText(lecture.name, searchQuery)}
                            </div>
                            <ArrowRight
                                className={`${styles.arrowIcon} ${
                                    expandedMenus[lecture.id] ? styles.rotate : ""
                                }`}
                            />
                        </div>

                        {expandedMenus[lecture.id] && lecture.children.length > 0 && (
                            <div className={styles.lectureChildren}>
                                {lecture.children.map((child) => (
                                    <div key={child.id} className={styles.lectureChildrenWrapper}>
                                        <div 
                                            className={`${styles.lectureChild} ${activeNoteId === child.id ? styles.active : ""}`}
                                            ref={(el) => (noteRefs.current[child.id] = el)}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleNoteClick(child.startTime, child.endTime, child.id, child.name);
                                                toggleContent(child.id);
                                            }}
                                        >
                                            <span>{highlightText(child.name, searchQuery)}</span>
                                            <div className={styles.action}>
                                                <CopyIcon 
                                                    className={styles.copyIcon} 
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleCopyLecture(child?.startTime);
                                                    }} 
                                                />
                                                <ArrowRight
                                                    className={`${styles.childArrowIcon} ${expandedContents[child.id] ? styles.rotate : ""}`}
                                                    // onClick={(e) => {
                                                    //     e.stopPropagation();
                                                    //     toggleContent(child.id);
                                                    // }}
                                                />
                                            </div>
                                        </div>
                                        <div className={`${styles.libraryContent} ${expandedContents[child.id] ? styles.expanded : ""}`}>
                                            {child?.lectureLibrary?.lectureContents?.map((content) => (
                                                <div 
                                                    key={content.id} 
                                                    className={styles.contentItem}
                                                    ref={(el) => (contentRefs.current[content.id] = el)}
                                                    onClick={() => {
                                                        handleContentClick(content.startTime, content.endTime, content.id, child.name, child.id);
                                                    }}
                                                >
                                                    <div className={styles.contentItemTitle}>
                                                        {highlightText(content.title, searchQuery)}
                                                    </div>
                                                    <div className={styles.contentItemDescription}>
                                                        <div
                                                            style={{ overflow: "hidden", textAlign: "justify" }}
                                                            dangerouslySetInnerHTML={{
                                                                __html: searchQuery
                                                                    ? highlightHtmlContent(content.content, searchQuery)
                                                                    : content.content,
                                                            }}
                                                        />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LectureContent;
