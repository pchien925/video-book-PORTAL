import React from 'react';
import RenderContext from '@components/common/elements/RenderContext';
import useDevices from '@hooks/useDevices';
import { VideoPage } from '@modules/layout/desktop/video';
import { VideoMobilePage } from '@modules/layout/mobile/video';

const ReviewVideoDesignPageContainer = () => {
    const { isMobile } = useDevices();

    const layout = isMobile
        ? {
            defaultTheme: (props) => (
                <VideoMobilePage />
            ),
        }
        : {
            defaultTheme: (props) => (
                <VideoPage />
            ),
        };
    

    return (
        <RenderContext
            components={{
                desktop: {
                    defaultTheme: VideoPage,
                },
                mobile: {
                    defaultTheme: VideoMobilePage,
                },
            }}
            layout={layout}
        />
    );
};

export default ReviewVideoDesignPageContainer;