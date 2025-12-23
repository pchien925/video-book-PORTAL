import React from 'react';
import RenderContext from '@components/common/elements/RenderContext';
import ProfileComponent from '@modules/layout/desktop/profile';
import ProfileMobileComponent from '@modules/layout/mobile/profile';
const ProfilePageContainer = ({ title }) => {
    return (
        <RenderContext
            components={{
                // desktop: {
                //     defaultTheme: (props) => (
                //         <ProfileComponent
                //             layoutProps={{ title: title }}
                //         />
                //     ),
                // },
                mobile: {
                    defaultTheme: (props) => (
                        <ProfileMobileComponent
                            layoutProps={{ title: title }}
                        />
                    ),
                },
            }}
        />
    );
};

export default ProfilePageContainer;
