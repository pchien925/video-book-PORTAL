import { storageKeys } from "@constants";
import { getData, removeItem, setData } from "@utils/localStorage";

const { USER_ACCESS_TOKEN, USER_REFRESH_TOKEN, USER_VIEW_COURSE, USER_KIND, USER_EMAIL, RESTAURANT_ACTIVE, X_TENANT } = storageKeys;

export const getCacheAccessToken = () => getData(USER_ACCESS_TOKEN);

export const getCacheRefreshToken = () => getData(USER_REFRESH_TOKEN);

export const getCacheX_tenant = () => getData(X_TENANT);

export const setCacheAccessToken = (accessToken) => setData(USER_ACCESS_TOKEN, accessToken);

export const setCacheRefreshToken = (refreshToken) => setData(USER_REFRESH_TOKEN, refreshToken);

export const setCacheUserViewCourseToken = (userViewCourseToken) => setData(USER_VIEW_COURSE, userViewCourseToken);

export const setUserKind = (userKind) => setData(USER_KIND, userKind);

export const setCacheToken = (accessToken, refreshToken) => {
    setCacheAccessToken(accessToken);
    setCacheRefreshToken(refreshToken);
};
export const setRestaurant_Active = (data) => setData(RESTAURANT_ACTIVE, data);
export const setCacheX_tenant = (data) => setData(X_TENANT, data);

export const removeCacheAccessToken = () => removeItem(USER_ACCESS_TOKEN);
export const removeCacheUserViewCourseToken = () => removeItem(USER_VIEW_COURSE);
export const removeCacheRefreshToken = () => removeItem(USER_REFRESH_TOKEN);
export const removeUserKind = () => removeItem(USER_KIND);
export const removeRestaurantAcitve = () => removeItem(RESTAURANT_ACTIVE);

export const removeCacheToken = () => {
    removeCacheAccessToken();
    removeCacheRefreshToken();
    removeCacheUserViewCourseToken();
    removeUserKind();
};

export const setCacheUserEmail = email => setData(USER_EMAIL, email);

export const getCacheUserEmail = () => getData(USER_EMAIL);
