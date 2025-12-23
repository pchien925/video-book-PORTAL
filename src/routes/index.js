import PageNotAllowed from '@components/common/page/PageNotAllowed';
import PageNotFound from '@components/common/page/PageNotFound';
import BookContainer from '@modules/containers/book';
import ChangePasswordContainer from '@modules/containers/changePassword';
import LandingPageContainer from '@modules/containers/landing';
import LoginPageContainer from '@modules/containers/login';
import ProfilePageContainer from '@modules/containers/profile';
import RegisterContainer from '@modules/containers/register/register';
import VerifyPage from '@modules/containers/verify';
import ReviewVideoDesignPageContainer from '@modules/containers/video';
import PublicLayout from '@modules/layout/common/PublicLayout';

/*
	auth
		+ null: access login and not login
		+ true: access login only
		+ false: access not login only
*/
const routes = {
    pageNotAllowed: {
        path: '/not-allowed',
        component: PageNotAllowed,
        auth: null,
        title: 'Page not allowed',
    },
    homePage: {
        path: '/',
        component: LandingPageContainer,
        auth: true,
        title: 'Home',
    },
    loginPage: {
        path: '/login',
        component: LoginPageContainer,
        auth: false,
        title: 'Home',
    },
    registerPage: {
        path: '/register',
        component: RegisterContainer,
        auth: false,
        title: 'Home',
    },
    profilePage: {
        path: '/profile',
        component: ProfilePageContainer,
        auth: null,
        title: 'Profile',
        componentProps: {
            title: 'Hồ sơ',
        },
    },
    bookPage: {
        path: '/book/:id',
        component: BookContainer,
        auth: null,
        title: 'Book',
        componentProps: {
            title: 'Book',
        },
    },
    changePasswordPage: {
        path: '/change-password',
        component: ChangePasswordContainer,
        auth: true,
        title: 'Change Password',
        componentProps: {
            title: 'Đổi mật khẩu',
        },
    },
    verifyPage: {
        path: '/verify/:id',
        component: VerifyPage,
        auth: null,
        title: 'Verify',
        componentProps: {
            title: 'Verify',
        },
    },
    reviewVideoCMSDesignPage: {
        path: '/video/:id',
        component: ReviewVideoDesignPageContainer,
        auth: true,
        title: 'Review Video CMS Design',
        componentProps: {
            title: 'Review Video CMS Design',
        },
    },
    pageNotFound: {
        path: '/page-not-found',
        component: PageNotFound,
        auth: false,
        title: 'Page not found',
    },
    notFound: {
        component: PageNotFound,
        auth: null,
        title: 'Page not found',
        path: '*',
        layout: PublicLayout,
    },
};

export default routes;
