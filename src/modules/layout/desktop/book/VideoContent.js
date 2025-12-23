import React, { useCallback, useRef } from 'react';
import RichTextViewer from '@components/common/elements/RichTextViewer';
import VideoJsPlayer from '@components/common/form/VideoJsPlayer';

import styles from './VideoContent.module.scss';
const VideoContent = ({
    dataSubject,
    handlePlayerReady,
}) => {

    return (
        <div className={styles.videoContent}>
            <div className={styles.videoSrc}>
                <VideoJsPlayer 
                    handlePlayerReady={handlePlayerReady}
                    source={dataSubject?.link}
                    height="auto"
                    className={styles.videoPlayer}
                />
            </div>
            <div className={styles.info}>
                <div className={styles.description}>
                    <p>Mô tả bài giảng</p>
                </div>
                <div className={styles.contentDescription}>
                    <RichTextViewer 
                        content={dataSubject?.description}
                    />
                </div>
            </div>
        </div>
    );
};
export default VideoContent;