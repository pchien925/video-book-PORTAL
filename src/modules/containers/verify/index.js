import React, { useEffect } from 'react';
import { generatePath, useNavigate, useParams } from 'react-router-dom';
import { storageKeys } from '@constants';
import useQueryParams from '@hooks/useQueryParams';
import routes from '@routes';
import { setData } from '@utils/localStorage';
const { USER_VIEW_COURSE } = storageKeys;

const VerifyPage = () => {
    const { id } = useParams();
    const { params } = useQueryParams();
    const navigate = useNavigate();
    useEffect(() => {
        const token = params.get('accessToken');
        if (token) {
            setData(USER_VIEW_COURSE, params.get('accessToken'));
        }
        navigate(generatePath(routes.bookPage.path, { id }));
    }, []);
    return <div>VerifyPage</div>;
};

export default VerifyPage;
