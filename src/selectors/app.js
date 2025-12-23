import { createSelector } from 'reselect';

export const selectAppLoading = createSelector(
    (state) => state.app.appLoading,
    (appLoading) => appLoading > 0,
);

export const selectActionLoading = (type) =>
    createSelector(
        (state) => state.app[type],
        (loading) => loading,
    );

export const selectAppTheme = createSelector(
    (state) => state.app.theme,
    (theme) => theme,
);

export const selectAppLocale = createSelector(
    (state) => state.app.locale,
    (locale) => locale,
);

export const selectRestaurantId = createSelector(
    (state) => state.app.restaurantId,
    (restaurantId) => restaurantId,
);

export const selectCart = createSelector(
    (state) => state.cart.data,
    (cart) => cart,
);
export const selectListSubject = createSelector(
    (state) => state.app.listSubject,
    (listSubject) => listSubject,
);

export const selectSearchQuery = createSelector(
    (state) => state.app.searchQuery,
    (searchQuery) => searchQuery,
);
export const selectCurrentPosition = createSelector(
    (state) => state.app.currentPosition,
    (currentPosition) => currentPosition,
);
export const selectIsSeacrching = createSelector(
    (state) => state.app.isSearching,
    (isSearching) => isSearching,
);