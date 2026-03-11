const AUTH_TOKEN_KEY_NAME = 'rent-service-token';
const AUTH_USER_EMAIL_KEY_NAME = 'rent-service-user-email';

export type Token = string;

export const getToken = (): Token => {
    const token = localStorage.getItem(AUTH_TOKEN_KEY_NAME);
    return token ?? '';
};

export const saveToken = (token: Token): void => { 
    localStorage.setItem(AUTH_TOKEN_KEY_NAME, token);
};

export const dropToken = (): void => { 
    localStorage.removeItem(AUTH_TOKEN_KEY_NAME);
};

export const getUserEmail = (): string => {
    const email = localStorage.getItem(AUTH_USER_EMAIL_KEY_NAME);
    return email ?? '';
};

export const saveUserEmail = (email: string): void => {
    localStorage.setItem(AUTH_USER_EMAIL_KEY_NAME, email);
};

export const dropUserEmail = (): void => {
    localStorage.removeItem(AUTH_USER_EMAIL_KEY_NAME);
};
