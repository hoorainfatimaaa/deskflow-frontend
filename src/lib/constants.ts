export const ACCESS_COOKIE = 'df_access';
export const REFRESH_COOKIE = 'df_refresh';
export const ACCESS_MAX_AGE = 15 * 60; // same lifetime as the access JWT
export const REFRESH_MAX_AGE = 7 * 24 * 60 * 60;

export const BACKEND_URL = process.env.BACKEND_URL ?? 'http://localhost:3000';
export const API = `${BACKEND_URL}/api/v1`;