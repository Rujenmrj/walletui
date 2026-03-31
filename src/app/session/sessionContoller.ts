import { isTokenExpired } from "@/app/utils/jwtUtils";

export function getSession() {
    const token = sessionStorage.getItem("token");
    if (!token) {
        return null;
    }
    if (isTokenExpired(token)) {
        clearSession();
        return null;
    }
    return token;
}

export function setSession(token: string, refreshToken: string) {
    sessionStorage.setItem("token", token);
    setRefreshToken(refreshToken);
}

export function clearSession() {
    sessionStorage.removeItem("token");
}

export function logout() {
    sessionStorage.clear();
    localStorage.clear();
}

export function setRefreshToken(token: string) {
    localStorage.setItem("refreshToken", token);
}

export function getRefreshToken() {
    const refresh = localStorage.getItem("refreshToken");
    if (!refresh) {
        return null;
    }
    if (isTokenExpired(refresh)) {
        clearRefreshToken();
        return null;
    }
    return refresh;
}

export function clearRefreshToken() {
    localStorage.removeItem("refreshToken");
}