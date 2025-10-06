/**
 * Converts a query object to URL query parameters string
 *
 * @param {Object} queryObj - The query object to convert
 * @returns {string} URL query parameters string
 */
export const queryObjectToParams = (queryObj) => {
    if (!queryObj) return '';

    const params = new URLSearchParams();

    // Add simple parameters
    if (queryObj.page) params.append('page', queryObj.page);
    if (queryObj.search) params.append('search', queryObj.search);
    if (queryObj.listing_ref) params.append('listing_ref', queryObj.listing_ref);

    // Convert complex objects to JSON strings
    if (queryObj.sort) params.append('sort', JSON.stringify(queryObj.sort));
    if (queryObj.filters) params.append('filters', JSON.stringify(queryObj.filters));

    return params.toString();
};

/**
 * Converts URL query parameters back to a query object
 *
 * @param {string} queryString - The URL query parameters string (without the leading '?')
 * @returns {Object} The reconstructed query object
 */
export const paramsToQueryObject = (queryString) => {
    if (!queryString) {
        return {
            page: 1,
            search: '',
            sort: { enquiry_date: "desc" },
            filters: {},
            listing_ref: ""
        };
    }

    const params = new URLSearchParams(queryString);
    return {
        page: params.get('page') ? parseInt(params.get('page'), 10) : 1,
        search: params.get('search') || '',
        sort: params.get('sort') ? JSON.parse(params.get('sort')) : {enquiry_date: "desc"},
        filters: params.get('filters') ? JSON.parse(params.get('filters')) : {},
        listing_ref: params.get('listing_ref') || '',
    };
};