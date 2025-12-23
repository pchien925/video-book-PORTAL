import React, { useEffect, useState } from 'react';
import { defineMessages } from 'react-intl';
import { useDispatch } from 'react-redux';
import Avatar from '@assets/icons/avatar.svg';
import { ReactComponent as IconClose } from '@assets/icons/close.svg';
import { ReactComponent as IconLock } from '@assets/icons/lockKey.svg';
import { ReactComponent as IconPower } from '@assets/icons/power-button-svgrepo-com.svg';
import { ReactComponent as IconUserCircle } from '@assets/icons/User.svg';
import Button from '@components/common/elements/Button';
import { useConfirmModal } from '@components/common/elements/ConfirmModalWrapper';
import Divider from '@components/common/elements/Divider';
import DropdownMenu from '@components/common/elements/DropdownMenu';
import Flex from '@components/common/elements/Flex';
import { Form } from '@components/common/elements/Form';
import { InputField } from '@components/common/elements/Input';
import Modal from '@components/common/elements/Modal';
import CropImageLink from '@components/common/form/CropImageField/CropImageLink';
import { AppConstants, loginSsoUrl } from '@constants';
import apiConfig from '@constants/apiConfig';
import { commonMessage } from '@constants/intl';
import useAuth from '@hooks/useAuth';
import useBasicForm from '@hooks/useBasicForm';
import useDisclosure from '@hooks/useDisclosure';
import useFetch from '@hooks/useFetch';
import useFetchAction from '@hooks/useFetchAction';
import useTranslate from '@hooks/useTranslate';
import { getCacheAccessToken, removeCacheToken } from '@services/userService';
import { accountActions } from '@store/actions';
import { toast } from 'sonner';

import styles from './UserInfo.module.scss';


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
    passwordMismatch: 'The new password and confirmation password do not match',
});
const { secretId, appId } = AppConstants;
const UserInfo = () => {
    const { profile: user } = useAuth();
    const dispatch = useDispatch();
    const { confirm } = useConfirmModal();
    const translate = useTranslate();
    const [ imageUrl, setImageUrl ] = useState(user?.avatarPath);

    const [ opened, { open, close } ] = useDisclosure();

    const { execute: executeUpdateProfile, loading } = useFetch(apiConfig.account.changePassword);
    const { execute: executeUpFile } = useFetch(apiConfig.file.upload);
    const [ dropdownOpen, setDropdownOpen ] = useState(false);
    const { execute: executeGetProfile } = useFetchAction(accountActions.getProfile, {
        loading: useFetchAction.LOADING_TYPE.APP,
    });

    const userAccessToken = getCacheAccessToken();
    const [ openedChangePass, handlerChangePass ] = useDisclosure(false);
    const paramInit = new URLSearchParams({
        secretId,
        callbackUrl: window.location.href,
        appId,
        token: userAccessToken,
    }).toString();
    const redirectUrl = `${loginSsoUrl}change-password?${paramInit}`;

    const uploadFileThumbnail = (file) => {
        executeUpFile({
            data: {
                type: 'AVATAR',
                file: file,
            },
            onCompleted: (response) => {
                if (response.result === true) {
                    setImageUrl(response.data.filePath);
                }
            },
            onError: (error) => {
                // console.log(error);
            },
        });
    };

    const handleClose = () => {
        close();
        setImageUrl(user?.avatarPath);
        form.resetFields();
    };

    const onFinish = (values) => {
        if (values.password && values.password !== values.confirmPassword) {
            toast.error(translate.formatMessage(messages.passwordMismatch));
            return;
        }
        executeUpdateProfile({
            data: {
                ...values,
                avatarPath: imageUrl,
            },
            onCompleted: (res) => {
                toast.success(translate.formatMessage(commonMessage.success));
                executeGetProfile();
                handleClose();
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

    const onLogout = () => {
        confirm({
            title: 'Bạn có chắc chắn muốn đăng xuất không?',
            classNameTitle: styles.modalTitle,
            onConfirm: () => {
                removeCacheToken();
                dispatch(accountActions.logout());
            },
        });
    };


    const { form, mixinFuncs } = useBasicForm({
        onSubmit: onFinish,
    }); 

    useEffect(() => {
        const handleMessage = (event) => {
            if (event.data?.action === 'CLOSE_CHANGE_PASSWORD_MODAL') {
                handlerChangePass.close();
                toast.success(translate.formatMessage(commonMessage.changePasswordSuccess));
                setTimeout(() => {
                    window.location.reload();
                }, 500);
            } else if (event.data?.action === 'ERROR-ACCOUNT-0003') {
                toast.error(translate.formatMessage(commonMessage.changePasswordFail));
            }
        };

        window.addEventListener('message', handleMessage);

        return () => {
            window.removeEventListener('message', handleMessage);
        };
    }, []);

    return (
        <>
            <DropdownMenu
                align="end"
                side="bottom"
                className={styles.popoverContent}
                open={dropdownOpen}
                onOpenChange={setDropdownOpen}
                trigger={
                    <div className={styles.userInfo}>
                        <div className={styles.avatar}>
                            <img alt="avatar" src={user?.avatarPath ? `${AppConstants.contentSsoUrl}` + user?.avatarPath : Avatar} />
                        </div>
                    </div>
                }
            >
                <div className={styles.contentProfile}>
                    <div className={styles.contentProfile}>
                        <Flex direction="column">
                            <div className={styles.item} onClick={() => {
                                open();
                                setDropdownOpen(false);
                                form.setFieldsValue({
                                    email: user?.email,
                                    fullName: user?.fullName,
                                    phone: user?.phone,
                                });
                                setImageUrl(user?.avatarPath);
                            }}>
                                <IconUserCircle style={{ width: '20px', height: '20px', margin: '0px 4px' }} />
                                <span>Thông tin cá nhân</span>
                            </div>
                            <Divider margin="4px 0px" />
                            <div className={styles.item} onClick={() => {
                                setDropdownOpen(false);
                                handlerChangePass.open();
                            }}>
                                <IconLock style={{ width: '20px', height: '18px', margin: '0px 4px' }} />
                                <span>Đổi mật khẩu</span>
                            </div>
                            <Divider margin="4px 0px" />
                            <div onClick={onLogout} className={styles.item} style={{ color: '#E85848' }}>
                                <IconPower style={{ stroke: 'red', width: '20px', height: '20px', margin: '0px 4px' }} />
                                <span>Đăng xuất</span>
                            </div>
                        </Flex>
                    </div>
                </div>
            </DropdownMenu>
            <Modal
                open={opened}
                style={{ width: '48rem' }}
                centered
                title="Thông tin cá nhân"
                showHeader
                maskClosable={false}
                onCancel={handleClose}
            >
                <Form className={styles.form} form={form} onFinish={mixinFuncs.handleSubmit} >
                    <div className={styles.body}>
                        <Flex direction="column" rowGap="0.8rem">
                            <CropImageLink
                                id="image-uploader"
                                placeholder="Upload Image"
                                uploadFileThumbnail={uploadFileThumbnail}
                                shape="round"
                                required
                                defaultImage={
                                    imageUrl ? `${AppConstants.contentSsoUrl}${imageUrl}` : Avatar
                                }
                                name="avatar"
                                className={styles.avatar}
                                disabled
                            />
                            <InputField
                                name="fullName"
                                required
                                label={translate.formatMessage(commonMessage.fullName)}
                                placeholder={translate.formatMessage(messages.enterFullName)}
                                className={styles.inputField}
                                disabled
                            />
                            <InputField
                                name="email"
                                label={translate.formatMessage(commonMessage.email)}
                                placeholder={translate.formatMessage(messages.enterEmail)}
                                className={styles.inputField}
                                disabled
                            />
                            <InputField
                                name="phone"
                                required
                                label={translate.formatMessage(commonMessage.phone)}
                                placeholder={translate.formatMessage(messages.enterPhone)}
                                className={styles.inputField}
                                disabled
                            />
                            <Button buttonType="submit" className={styles.updateProfile} disabled>
                                {translate.formatMessage(commonMessage.update)}
                            </Button>     
                        </Flex>
                    </div>
                </Form>
            </Modal>
            <Modal
                cancelButtonProps={{ danger: true }}
                onCancel={() => handlerChangePass.close()}
                open={openedChangePass}
                maskClosable={false}
                showHeader={false} 
                footer={null}
                style={{ minWidth: '500px', padding: 0 }}
                flexStyle={{ gap: 0 }}
            >
                <div
                    style={{
                        position: 'absolute',
                        top: '16px',
                        right: '16px',
                        zIndex: 10,
                        cursor: 'pointer',
                        padding: '4px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                    onClick={() => {handlerChangePass.close();}}
                >
                    <IconClose width={14} height={14} style={{ fontSize: 16, color: '#8c8c8c' }} />
                </div>
                <iframe
                    src={redirectUrl}
                    allow="camera *;microphone *;display-capture *;"
                    allowFullScreen
                    style={{
                        width: '100%',
                        height: '442px',
                        border: 'none',
                        outline: 'none',
                        overflow: 'hidden',
                    }}
                />
            </Modal>
        </>
    );
};

export default UserInfo;
