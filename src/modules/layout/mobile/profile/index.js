import React, { useEffect, useState } from 'react';
import { defineMessages } from 'react-intl';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Avatar from '@assets/icons/avatar.svg';
import close from '@assets/icons/delete.png';
import Button from '@components/common/elements/Button';
import Divider from '@components/common/elements/Divider';
import Flex from '@components/common/elements/Flex';
import { Form } from '@components/common/elements/Form';
import { InputField } from '@components/common/elements/Input';
import { PasswordField } from '@components/common/elements/PasswordInput';
import CropImageLink from '@components/common/form/CropImageField/CropImageLink';
import { AppConstants, FEMALE, MALE } from '@constants';
import apiConfig from '@constants/apiConfig';
import { commonMessage } from '@constants/intl';
import useAuth from '@hooks/useAuth';
import useBasicForm from '@hooks/useBasicForm';
import useFetch from '@hooks/useFetch';
import useFetchAction from '@hooks/useFetchAction';
import useTranslate from '@hooks/useTranslate';
import routes from '@routes';
import { accountActions } from '@store/actions';
import { toast } from 'sonner';

import styles from './index.module.scss';

const messages = defineMessages({
    profileUser: 'User Information',
    avatarUser: 'Profile Picture',
    fullName: 'Full Name',
    email: 'Email',
    enterFullName: 'Enter full name',
    enterEmail: 'Enter your email',
    birthday: 'Date of Birth',
    enterBirthday: 'Enter date of birth',
    address: 'Address',
    enterAddress: 'Enter address',
    phone: 'Phone Number',
    enterPhone: 'Enter phone number',
    profileIdentify: 'Identification Information',
    idNumber: 'ID Card',
    enterIdNumber: 'Enter ID card number',
    dateIssue: 'Date of Issue',
    enterDateIssue: 'Enter date of issue',
    placeIssue: 'Place of Issue',
    enterPlaceIssue: 'Enter place of issue',
    gender: 'Gender',
    enterGender: 'Enter gender',
    firstName: 'First Name',
    lastName: 'Last Name',
    enterFirstName: 'Enter first name',
    enterLastName: 'Enter last name',
    profile: 'Profile',
    passwordMismatch: 'New password and confirm password do not match',
});

const ProfileMobileComponent = () => {
    const { profile: user } = useAuth();
    const navigate = useNavigate();
    const translate = useTranslate();
    const [ avatar, setAvatar ] = useState(null);

    const { execute: executeUpdateProfile } = useFetch(apiConfig.account.changePassword);
    const { execute: executeUpFile } = useFetch(apiConfig.file.upload);
    const { execute: executeGetProfile } = useFetchAction(accountActions.getProfile, {
        loading: useFetchAction.LOADING_TYPE.APP,
    });

    const uploadFileThumbnail = (file) => {
        executeUpFile({
            data: {
                type: 'AVATAR',
                file: file,
            },
            onCompleted: (response) => {
                if (response.result === true) {
                    setAvatar(response.data.filePath);
                }
            },
            onError: (error) => {
                // console.log(error);
            },
        });
    };



    
    const onFinish = (values) => {
        if (values.password && values.password !== values.confirmPassword) {
            toast.error(translate.formatMessage(messages.passwordMismatch));
            return;
        }
        executeUpdateProfile({
            data: {
                ...values,
                avatarPath: avatar,
            },
            onCompleted: (res) => {
                toast.success(translate.formatMessage(commonMessage.success));
                executeGetProfile();
            },
            onError: (err) => {
                toast.error(translate.formatMessage(commonMessage.fail));
            },
        });
    };

    const { form, mixinFuncs } = useBasicForm({
        onSubmit: onFinish,
    });

    useEffect(() => {
        if (user) {
            form.setFieldsValue({
                email: user?.email,
                fullName: user?.fullName,
                phone: user?.phone,
                avatar: user?.avatarPath,
            });
            setAvatar(user?.avatarPath);
        }
    }, [ user, form ]);

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.title}>
                    <p size="small">Thông tin cá nhân</p>
                </div>
                <div className={styles.close}>
                    <img
                        style={{
                            width: '24px',
                            height: '24px',
                            marginTop: '3px',
                        }}
                        src={close}
                        alt=""
                        onClick={() => navigate(routes.homePage.path)}
                    />
                </div>
            </div>
            <Divider />
            <div className={styles.wrapper}>
                <Form form={form} onFinish={mixinFuncs.handleSubmit} >
                    <Flex direction="column" rowGap="24px">
                        <CropImageLink
                            id="image-uploader"
                            placeholder="Upload Image"
                            uploadFileThumbnail={uploadFileThumbnail}
                            shape="round"
                            required
                            defaultImage={
                                avatar ? `${AppConstants.contentSsoUrl}${avatar}` : Avatar
                            }
                            name="avatar"
                            className={styles.avatar}
                            disabled
                        />
                        <InputField
                            name="fullName"
                            required
                            label={translate.formatMessage(messages.fullName)}
                            placeholder={translate.formatMessage(messages.enterFullName)}
                            disabled
                        />
                        <InputField
                            name="email"
                            label={translate.formatMessage(messages.email)}
                            placeholder={translate.formatMessage(messages.enterEmail)}
                            disabled
                        />
                        <InputField
                            name="phone"
                            required
                            label={translate.formatMessage(messages.phone)}
                            placeholder={translate.formatMessage(messages.enterPhone)}
                            disabled
                        />  
                        <Button buttonType="submit" className={styles.updateProfile} disabled>
                            {translate.formatMessage(commonMessage.update)}
                        </Button>                 
                    </Flex>
                </Form>
            </div>
        </div>
    );
};

export default ProfileMobileComponent;
