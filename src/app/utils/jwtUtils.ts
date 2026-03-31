export const isTokenExpired = (token: string): boolean => {
    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const expiration = payload.exp * 1000;
        return Date.now() >= expiration;
    } catch (error) {
        return true;
    }
};

export const getUserNameFromToken = (token: string): string | null => {
    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        return payload.sub;
    } catch (error) {
        return null;
    }
};

export const getTokenExpirationTime = (token: string): number | null => {
    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        return payload.exp * 1000;
    } catch (error) {
        return null;
    }
};
export const getClaimsFromToken = (token: string): string[] => {
    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        return payload.permissions || [];
    } catch (error) {
        return [];
    }
};