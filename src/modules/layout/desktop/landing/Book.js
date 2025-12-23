import React from 'react';
import avatar from "@assets/images/imagelogoo.png";
import { AppConstants } from '@constants';

import styles from './Book.module.scss';

const Book = ({
    book,
    handleBookClick,
}) => {
    return (
        <div className={styles.book} onClick={() => handleBookClick(book.id)}>
            <div className={styles.thumbnail}>
                {book?.avatarPath ? (
                    <img
                        src={`${AppConstants.contentRootUrl}${book.avatarPath}`}
                        alt={book?.name}
                        loading="lazy"
                    />
                ) : (
                    <div className={styles.defaultAvatar}>
                        <img
                            src={avatar}
                            alt="default"
                            loading="lazy"
                            className={styles.defaultImg}
                        />
                    </div>
                )}
            </div>
            <div className={styles.info}>
                <div className={styles.tag}>
                    <p>{book?.category?.name}</p>
                </div>
                <div className={styles.bookContent}>
                    <p className={styles.title}>{book?.name}</p>
                    <p className={styles.author}>{book?.author?.fullName}</p>
                </div>
            </div>
        </div>
    );
};

export default Book;