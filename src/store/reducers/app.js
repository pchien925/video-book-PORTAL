import { defaultLocale } from '@constants';
import { appActions } from '@store/actions';
import { createReducer } from '@store/utils';

const {
    hideAppLoading,
    showAppLoading,
    toggleActionLoading,
    changeLanguage,
    showAppCartModal,
    hideAppCartModal,
    showCollapse,
    hideCollapse,
    setRestaurantId,
    setSubjectList,
    appendSubjectList,
    setSearchQuery,
    setIsSearching,
    setCurrentPosition,
} = appActions;

const initialState = {
    appLoading: 0,
    locale: defaultLocale,
    siteInfo: null,
    cartModal: false,
    cartProduct: {},
    listSubject: {
        content: [],
        currentPage: 0,
        totalPages: 0,
    },
    searchQuery: '',
    isSearching: false,
    currentPosition: null,
    collapse: true,
};

const appReducer = createReducer(
    {
        reducerName: 'app',
        initialState,
        storage: {
            whiteList: [ 'theme', 'locale' ],
        },
    },
    {
        [showAppLoading.type]: (state) => {
            state.appLoading++;
        },
        [hideAppLoading.type]: (state) => {
            state.appLoading = Math.max(0, state.appLoading - 1);
        },
        [toggleActionLoading.type]: (state, action) => {
            if (action.payload.isLoading) {
                state[action.payload.type] = true;
            } else {
                delete state[action.payload.type];
            }
        },
        [changeLanguage.type]: (state, { payload }) => {
            state.locale = payload;
        },
        [showAppCartModal.type]: (state, { product }) => {
            state.cartModal = true;
            state.cartProduct = product;
        },
        [hideAppCartModal.type]: (state) => {
            state.cartModal = false;
            state.cartProduct = {};
        },
        [showCollapse.type]: (state) => {
            state.collapse = true;
        },
        [hideCollapse.type]: (state) => {
            state.collapse = false;
        },
        [setRestaurantId.type]: (state, { payload }) => {
            state.restaurantId = payload;
        },
        [setSubjectList.type]: (state, { payload }) => {
            state.listSubject.content = payload.content || [];
            state.listSubject.totalPages = payload.totalPages || 0;
            state.listSubject.currentPage = 0;
        },
        [appendSubjectList.type]: (state, { payload }) => {
            state.listSubject.content.push(...(payload.content || []));
            state.listSubject.currentPage += 1;
        },
        [setSearchQuery.type]: (state, { payload }) => {
            state.searchQuery = payload;
        },
        [setIsSearching.type]: (state, { payload }) => {
            state.isSearching = payload;
        },
        [setCurrentPosition.type]: (state, { payload }) => {
            state.currentPosition = payload;
        },
    },
);

export default appReducer;
