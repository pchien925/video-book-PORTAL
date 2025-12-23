import { createAction } from '@store/utils';

export const showAppLoading = createAction('app/SHOW_LOADING');
export const hideAppLoading = createAction('app/HIDE_LOADING');
export const toggleActionLoading = createAction('app/ACTION_LOADING');
export const changeLanguage = createAction('app/CHANGE_LANGUAGE');
export const uploadFile = createAction('app/UPLOAD_FILE');

export const showCollapse = createAction('app/SHOW_COLLAPSE');
export const hideCollapse = createAction('app/HIDE_COLLAPSE');
export const showAppCartModal = createAction('app/SHOW_CART_MODAL');
export const hideAppCartModal = createAction('app/HIDE_CART_MODAL');
export const setRestaurantId = createAction('app/SET_RESTAURANT_ID');

export const setSubjectList = createAction('app/SET_SUBJECT_LIST');
export const appendSubjectList = createAction('app/APPEND_SUBJECT_LIST');
export const setSearchQuery = createAction('app/SET_SEARCH_QUERY');
export const setIsSearching = createAction('app/SET_IS_SEARCHING');
export const setCurrentPosition = createAction('app/SET_CURRENT_POSITION');

export const actions = {
    showAppLoading,
    hideAppLoading,
    toggleActionLoading,
    changeLanguage,
    uploadFile,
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
};
