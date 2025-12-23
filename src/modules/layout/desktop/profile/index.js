import React, { useEffect, useRef, useState } from 'react';
import { defineMessages } from 'react-intl';
import { generatePath, useNavigate, useParams } from 'react-router-dom';
import Avatar from '@assets/icons/avatar.svg';
import { ReactComponent as IconClose } from '@assets/icons/closeModal.svg';
import Button from '@components/common/elements/Button';
import Flex from '@components/common/elements/Flex';
import { Form } from '@components/common/elements/Form';
import { InputField } from '@components/common/elements/Input';
import { PasswordField } from '@components/common/elements/PasswordInput';
import CropImageLink from '@components/common/form/CropImageField/CropImageLink';
import { AppConstants, MALE } from '@constants';
import apiConfig from '@constants/apiConfig';
import { commonMessage } from '@constants/intl';
import useAuth from '@hooks/useAuth';
import useBasicForm from '@hooks/useBasicForm';
import useFetch from '@hooks/useFetch';
import useTranslate from '@hooks/useTranslate';
import routes from '@routes';
import { toast } from 'sonner';

import styles from './index.module.scss';

const messages = defineMessages({
    profileUser: 'User Information',
    avatarUser: 'Profile Picture',
    fullName: 'Full Name',
    email: 'E-mail Address',
    enterFullName: 'Enter your full name',
    enterEmail: 'Enter your email',
    birthday: 'Date of Birth',
    enterBirthday: 'Enter date of birth',
    address: 'Address',
    enterAddress: 'Enter address',
    phone: 'Phone Number',
    enterPhone: 'Enter phone number',
    profileIdentify: 'Identification Information',
    idNumber: 'ID Number',
    enterIdNumber: 'Enter ID number',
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
    profilePage: 'Personal Data',
    shortDescription: 'This should be the name that should appear on all booking information.',
    personalInformation: 'Personal Information',
});
const ProfileComponent = (props) => {
    const { formId, actions, dataDetail, onSubmit, setIsChangedFormValues, groups, branchs, data } = props;
    const { profile: user } = useAuth();
    const translate = useTranslate();
    const navigation = useNavigate();
    const params = useParams();
    const [ avatar, setAvatar ] = useState(null);

    const { execute: executeUpdateProfile, loading } = useFetch(apiConfig.account.updateUserProfile);

    const { form, mixinFuncs, onValuesChange } = useBasicForm({
        onSubmit,
        setIsChangedFormValues,
    });

    const [ imageUrl, setImageUrl ] = useState(null);
    const { execute: executeUpFile } = useFetch(apiConfig.file.upload);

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

    useEffect(() => {
        if (imageUrl) {
            form.setFieldValue('avatarPath', imageUrl);
        }
    }, [ imageUrl ]);

    const onFinish = () => {
        const values = form.getFieldsValue();
        executeUpdateProfile({
            data: {
                ...values,
                avatarPath: avatar,
            },
            onCompleted: (res) => {
                toast.success(translate.formatMessage(commonMessage.success));
            },
            onError: (err) => {
                if (err?.response?.data?.result === false) {
                    const errorCode = err?.response?.data?.code;
                    if (errorCode === 'ERROR-ACCOUNT-0015') {
                        toast.error('Sai mật khẩu');
                        return;
                    }
                    else {
                        toast.error(translate.formatMessage(commonMessage.fail));
                    }
                }
            },
        });
    };

    useEffect(() => {
        if (user) {
            form.setFieldsValue({
                email: user?.email,
                fullName: user?.fullName,
                phone: user?.phone,
            });
            setImageUrl(user?.avatarPath);
        }
    }, [ user, form ]);

    const handleClose = () => {
        navigation(routes.homePage.path);
    };

    return (
        <div className={styles.wrapper}>
            <Form className={styles.form} form={form} onFinish={onFinish} >
                <div className={styles.header}>
                    <div className={styles.titleProfile}>{translate.formatMessage(messages.profilePage)}</div>
                    <IconClose style={{ width: '18px', height: '18px', cursor: 'pointer' }} onClick={handleClose} />
                </div>
                <div className={styles.body}>
                    <Flex direction="column" rowGap="24px">
                        <CropImageLink
                            id="image-uploader"
                            placeholder="Upload Image"
                            uploadFileThumbnail={uploadFileThumbnail}
                            shape="round"
                            required
                            defaultImage={
                                imageUrl ? AppConstants.contentSsoUrl + imageUrl : Avatar
                            }
                            name="avatar"
                            className={styles.avatar}
                        />
                        <InputField
                            name="fullName"
                            required
                            label={translate.formatMessage(messages.fullName)}
                            placeholder={translate.formatMessage(messages.enterFullName)}
                        />
                        <InputField
                            name="email"
                            label={translate.formatMessage(messages.email)}
                            placeholder={translate.formatMessage(messages.enterEmail)}
                        />
                        <InputField
                            name="phone"
                            required
                            label={translate.formatMessage(messages.phone)}
                            placeholder={translate.formatMessage(messages.enterPhone)}
                        />
                        <PasswordField
                            required
                            name="oldPassword"
                            label="Mật khẩu cũ"
                            placeholder="Mật khẩu cũ"
                        />  
                        <PasswordField
                            name="password"
                            label="Mật khẩu mới"
                            placeholder="Mật khẩu mới"
                        />      
                        <Button buttonType="submit" className={styles.updateProfile} disabled={loading}>
                            Cập nhật
                        </Button>                  
                    </Flex>
                </div>
            </Form>
        </div>
    );
};

export default ProfileComponent;
