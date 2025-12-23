import { apiSsoUrl, apiUrl, AppConstants } from '.';

const baseHeader = {
    'Content-Type': 'application/json',
};

const multipartFormHeader = {
    'Content-Type': 'multipart/form-data',
};

const apiConfig = {
    account: {
        checkLoginSso: {
            baseURL: `${apiUrl}sso/check-login-sso`,
            method: 'GET',
            headers: baseHeader,
        },
        loginBasic: {
            baseURL: `${apiSsoUrl}api/token`,
            method: 'POST',
            headers: baseHeader,
        },
        loginSSO: {
            baseURL: `${apiUrl}sso/login`,
            method: 'POST',
            headers: baseHeader,
        },
        tokenSSO: {
            baseURL: `${apiUrl}sso/token`,
            method: 'POST',
            headers: baseHeader,
        },
        checkToken: {
            baseURL: `${apiUrl}sso/check-token`,
            method: "GET",
            headers: baseHeader,
        },
        login: {
            baseURL: `${apiUrl}v1/account/login`,
            method: 'POST',
            headers: baseHeader,
        },
        logout: {
            baseURL: `${apiUrl}v1/account/logout`,
            method: 'GET',
            headers: baseHeader,
        },
        verifyCredential: {
            baseURL: `${apiUrl}v1/account/verify-credential`,
            method: 'POST',
            headers: baseHeader,
        },
        verifyOtp: {
            baseURL: `${apiUrl}v1/account/verify-otp`,
            method: 'POST',
            headers: baseHeader,
        },
        getProfile: {
            baseURL: `${apiUrl}v1/account/profile`,
            method: 'GET',
            headers: baseHeader,
        },
        register: {
            baseURL: `${apiUrl}v1/customer/register`,
            method: 'POST',
            headers: baseHeader,
        },
        updateProfile: {
            baseURL: `${apiUrl}v1/account/update_admin`,
            method: 'PUT',
            headers: baseHeader,
        },
        getById: {
            baseURL: `${apiUrl}v1/account/get/:id`,
            method: 'GET',
            headers: baseHeader,
        },
        requestForgetPassword: {
            baseURL: `${apiUrl}v1/account/request-forget-password`,
            method: 'POST',
            headers: baseHeader,
        },
        forgetPassword: {
            baseURL: `${apiUrl}v1/account/forget-password`,
            method: 'POST',
            headers: baseHeader,
        },
        updateUserProfile: {
            baseURL: `${apiUrl}v1/account/update-profile`,
            method: 'PUT',
            headers: baseHeader,
        },
        changePassword: {
            baseURL: `${apiUrl}v1/account/change-password`,
            method: 'PUT',
            headers: baseHeader,
        },
    },
    user: {
        register: {
            baseURL: `${apiUrl}v1/user/register`,
            method: 'POST',
            headers: baseHeader,
        },
        getProfile: {
            baseURL: `${apiUrl}v1/user/profile`,
            method: 'GET',
            headers: baseHeader,
            isRequiredTenantId: false,
        },
        updateProfile: {
            baseURL: `${apiUrl}v1/user/update-profile`,
            method: 'PUT',
            headers: baseHeader,
            isRequiredTenantId: false,
        },
    },
    subject: {
        getById: {
            baseURL: `${apiUrl}v1/subject/get/:id`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'SUB_V',
        },
        getList: {
            baseURL: `${apiUrl}v1/subject/list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'SUB_L',
        },
    },
    lecture: {
        autocomplete: {
            baseURL: `${apiUrl}v1/lecture/auto-complete`,
            method: 'GET',
            headers: baseHeader,

        },
        create: {
            baseURL: `${apiUrl}v1/lecture/create`,
            method: 'POST',
            headers: baseHeader,
            permissionCode: 'LEC_C',
        },
        delete: {
            baseURL: `${apiUrl}v1/lecture/delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
            permissionCode: 'LEC_D',
        },
        getBySubject: {
            baseURL: `${apiUrl}v1/lecture/get-by-subject/:subjectId`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'LEC_V_B_S',
        },
        getList: {
            baseURL: `${apiUrl}v1/lecture/list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'LEC_L',
        },
        getListLecture: {
            baseURL: `${apiUrl}v1/lecture/list-by-subject`,
            method: `GET`,
            headers: baseHeader,
        },
        getById: {
            baseURL: `${apiUrl}v1/lecture/get/:id`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'LEC_V',
        },
        update: {
            baseURL: `${apiUrl}v1/lecture/update`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'LEC_U',
        },
        updateSort: {
            baseURL: `${apiUrl}v1/lecture/update-sort`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'LEC_U_S',
        },
    },
    lectureLibrary: {
        create: {
            baseURL: `${apiUrl}v1/lecture-library/create`,
            method: 'POST',
            headers: baseHeader,
            permissionCode: 'LEC_L_C',
        },
        delete: {
            baseURL: `${apiUrl}v1/lecture-library/delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
            permissionCode: 'LEC_L_D',
        },
        getBySubject: {
            baseURL: `${apiUrl}v1/lecture-library/get-by-subject/:subjectId`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'LEC_V_B_S',
        },
        getList: {
            baseURL: `${apiUrl}v1/lecture-library/list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'LEC_L_L',
        },
        getById: {
            baseURL: `${apiUrl}v1/lecture-library/get/:id`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'LEC_L_V',
        },
        update: {
            baseURL: `${apiUrl}v1/lecture-library/update`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'LEC_L_U',
        },
        updateSort: {
            baseURL: `${apiUrl}v1/lecture/update-sort`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'LEC_U_S',
        },
        autocomplete: {
            baseURL: `${apiUrl}v1/lecture-library/auto-complete`,
            method: 'GET',
            headers: baseHeader,

        },
        autocompleteTag: {
            baseURL: `${apiUrl}v1/lecture-library/auto-complete-tag`,
            method: 'GET',
            headers: baseHeader,

        },
        changeStatus: {
            baseURL: `${apiUrl}v1/lecture-library/change-status`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'LEC_L_CS',
        },
    },
    lectureContent: {
        autocomplete: {
            baseURL: `${apiUrl}v1/lecture-content/auto-complete`,
            method: 'GET',
            headers: baseHeader,
        },
        create: {
            baseURL: `${apiUrl}v1/lecture-content/create`,
            method: 'POST',
            headers: baseHeader,
            permissionCode: 'LEC_C_C',
        },
        getByLecture: {
            baseURL: `${apiUrl}v1/lecture-content/get-by-lecture/:lectureId`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'LEC_C_V_B_L',
        },
        delete: {
            baseURL: `${apiUrl}v1/lecture-content/delete/:id`,
            method: 'DELETE',
            headers: baseHeader,
            permissionCode: 'LEC_C_D',
        },
        getList: {
            baseURL: `${apiUrl}v1/lecture-content/list`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'LEC_C_L',
        },
        getById: {
            baseURL: `${apiUrl}v1/lecture-content/get/:id`,
            method: 'GET',
            headers: baseHeader,
            permissionCode: 'LEC_C_V',
        },
        update: {
            baseURL: `${apiUrl}v1/lecture-content/update`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'LEC_C_U',
        },
        updateSort: {
            baseURL: `${apiUrl}v1/lecture-content/update-sort`,
            method: 'PUT',
            headers: baseHeader,
            permissionCode: 'LEC_C_U_S',
        },
    },
    file: {
        download_video_resource: {
            path: `${AppConstants.mediaRootUrl}v1/file/download-video-resource`,
            method: 'GET',
            headers: multipartFormHeader,
        },
        upload_video: {
            path: `${AppConstants.mediaRootUrl}v1/file/upload-video`,
            method: 'POST',
            headers: multipartFormHeader,
            permissionCode: 'FILE_U_V',
        },
        upload: {
            baseURL: `${AppConstants.mediaRootUrl}v1/file/upload`,
            method: 'POST',
            headers: multipartFormHeader,
            // permissionCode: 'FILE_U',
        },
        image: {
            path: `${AppConstants.mediaRootUrl}admin/v1/image/upload`,
            method: 'POST',
            headers: multipartFormHeader,
        },
        video: {
            path: `${AppConstants.mediaRootUrl}admin/v1/video/upload`,
            method: 'POST',
            headers: multipartFormHeader,
        },
    },
};

export default apiConfig;
