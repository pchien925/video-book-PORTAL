import React from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useDispatch } from 'react-redux';
import { ReactComponent as IconEmail } from '@assets/icons/email-mail-svgrepo-com.svg';
import { ReactComponent as IconLock } from '@assets/icons/lockKey.svg';
import { ReactComponent as IconPhone } from '@assets/icons/phone-call-svgrepo-com.svg';
import { ReactComponent as IconLogout } from '@assets/icons/power-button-svgrepo-com.svg';
import { ReactComponent as IconSearch } from '@assets/icons/search-outline-svgrepo-com.svg';
import { ReactComponent as IconUser } from '@assets/icons/User.svg';
import LogoImage from '@assets/images/imagelogoo.png';
import { useConfirmModal } from '@components/common/elements/ConfirmModalWrapper';
import Input from '@components/common/elements/Input';
import Loading from '@components/common/elements/Loading';
import Empty from '@components/common/elements/PageEmpty';
import { AppConstants, loginSsoUrl } from '@constants';
import useDisclosure from '@hooks/useDisclosure';
import routes from '@routes';
import { getCacheAccessToken, removeCacheToken } from '@services/userService';
import { accountActions } from '@store/actions';

import NavDrawer from '../book/NavDrawer';

import Book from './Book';

import styles from './index.module.scss';

const { secretId, appId } = AppConstants;
const LandingPageMobile = ({ 
    dataSubjectList,
    loadingSubjectList,
    handleBookClick,
    handleLoadMore,
    searchQuery,
    setSearchQuery,
    handleSearch,
    totalPages,
    currentPage,
    profile,
    navigate,   
}) => {
    const [ opened, { open, close } ] = useDisclosure();
    const { confirm } = useConfirmModal();
    const dispatch = useDispatch();
    
    const userAccessToken = getCacheAccessToken();
    const paramInit = new URLSearchParams({
        secretId,
        callbackUrl: window.location.href,
        appId,
        token: userAccessToken,
    }).toString();
    const redirectUrl = `${loginSsoUrl}change-password?${paramInit}`;
    

    const handleNavigate = (path) => {
        close();
        navigate(path);
    };

    const handleLogout = () => {
        close();
        confirm({
            title: 'Bạn có chắc chắn muốn đăng xuất không?',
            width: '50rem', 
            classNamesTitle: {
                title: styles.title,
            },
            classNameTitle: styles.customTitle, 
            classNameActions: styles.customActions,
            onConfirm: () => {
                removeCacheToken();
                dispatch(accountActions.logout());
            },
        });
    };


    const renderNavDrawerContent = () => (
        <NavDrawer open={opened} onClose={close} direction='left' headerTitle="Menu">
            <div className={styles.navDrawerContent}>
                <div className={styles.navItem} onClick={() => handleNavigate('/profile')}>
                    <IconUser className={styles.navIcon} />
                    <p>Thông tin cá nhân</p>
                </div>
                <div className={styles.navItem} onClick={() => handleNavigate(routes.changePasswordPage.path)}>
                    <IconLock className={styles.navIcon} />
                    <p>Đổi mật khẩu</p>
                </div>
                <div className={styles.navItem} onClick={() => handleLogout()}>
                    <IconLogout className={styles.navIcon} />
                    <p style={{ color: "red" }}>Đăng xuất</p>
                </div>
            </div>
        </NavDrawer>
    );

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.logo}>
                    <img src={LogoImage} alt="Logo" onClick={() => open()} />
                </div>
                <div className={styles.search}>
                    <Input
                        className={styles.searchInput}
                        placeholder="Tìm tựa sách..."
                        rightSection={
                            <IconSearch 
                                className={styles.searchIcon} 
                                onClick={handleSearch}
                            />
                        }
                        rightSectionWidth="60px"
                        rightSectionPointerEvents="auto"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                handleSearch();
                            }
                        }}
                    />
                </div>
            </div>
            <div id="scrollDiv" className={styles.scrollDiv}>
                <InfiniteScroll
                    dataLength={dataSubjectList.length}
                    next={handleLoadMore}
                    hasMore={currentPage < totalPages - 1}
                    scrollableTarget="scrollDiv"
                >
                    {dataSubjectList?.length === 0 ? (
                        <Empty />
                    ) : (
                        <div className={styles.body}>
                            <div className={styles.bodyTitle}>
                                <h3>VBook của bạn</h3>
                            </div>

                            <div className={styles.content}>
                                <div className={styles.books}>
                                    {dataSubjectList?.map((book) => (
                                        <Book key={book.id} book={book} handleBookClick={handleBookClick} />
                                    ))}
                                </div>
                            </div>
                            <Loading show={loadingSubjectList} />
                        </div>
                    )}                    
                    <div className={styles.footer}>
                        <div className={styles.phoneNumber}>
                            <IconPhone className={styles.phoneIcon} />
                            <p> 1900 1009</p>
                        </div>
                        <div className={styles.email}>
                            <IconEmail className={styles.emailIcon} />
                            <p> contact@vbook.com</p>
                        </div>
                    </div>
                </InfiniteScroll>
            </div>
            {renderNavDrawerContent()}
        </div>
    );
};

export default LandingPageMobile;