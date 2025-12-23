import React from 'react';
import { ReactComponent as IconEmail } from '@assets/icons/email-mail-svgrepo-com.svg';
import { ReactComponent as IconLocation } from '@assets/icons/location-pin-alt-1-svgrepo-com.svg';
import { ReactComponent as IconPhone } from '@assets/icons/phone-call-svgrepo-com.svg';
import { ReactComponent as IconSearch } from '@assets/icons/search-outline-svgrepo-com.svg';
import LogoImage from '@assets/images/imagelogoo.png';
import Input from '@components/common/elements/Input';
import Empty from '@components/common/elements/PageEmpty';
import Loading from '@components/common/loading';
import UserInfo from '@modules/layout/common/desktop/UserInfo';

import Book from './Book';

import styles from './index.module.scss';
const LandingPageDesktop = ({
    dataSubjectList,
    loadingSubjectList,
    handleBookClick,
    handleLoadMore,
    searchQuery,
    setSearchQuery,
    handleSearch,
    totalPages,
    currentPage,
    navigate,
    profile,
}) => {

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.logo}>
                    <img src={LogoImage} alt="Logo"/>
                    <p>VBook</p>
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
                <div className={styles.actions}>
                    {profile ? (
                        <UserInfo />
                    ) : (
                        <button className={styles.loginButton} onClick={() => navigate('/login')}>Đăng nhập</button>
                    )}
                </div>
            </div>
            {dataSubjectList?.length === 0 ? (        
                <Empty/>
            ) : (
                <div className={styles.body} id='scrollDiv'>
                    <div className={styles.title}>
                        <p>VBook của bạn</p>
                    </div>
                    <div className={styles.content}>
                        <div className={styles.books}>
                            {dataSubjectList?.map((book) => (
                                <Book key={book.id} book={book} handleBookClick={handleBookClick} />
                            ))}
                        </div>
                    </div>
                    {currentPage + 1 >= totalPages ? null : (
                        <div className={styles.more}>
                            <button className={styles.loadMoreButton} onClick={handleLoadMore}>Xem thêm</button>
                        </div>
                    )}
                </div>
            )}
            <div className={styles.footer}>
                <div className={styles.footerInfo}>
                    <IconPhone className={styles.footerIcon} />
                    <p> 1900 1009</p>
                </div>
                <div className={styles.footerInfo}>
                    <IconEmail className={styles.footerIcon} />
                    <p>contact@vbook.com</p>
                </div>
                <div className={styles.footerInfo}>
                    <IconLocation className={styles.footerIcon} />
                    <p>123 Đường ABC, Phường XYZ, Quận 1, TP.HCM</p>
                </div>
            </div>
            <Loading show={loadingSubjectList} />
        </div>
    );
};

export default LandingPageDesktop;
