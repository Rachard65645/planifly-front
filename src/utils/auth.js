import * as jwt_decode from "jwt-decode";

export function isTokenValid(token) {
  if (!token) return false;
  try {
    const { exp } = jwt_decode(token);
    return exp ? Date.now() < exp * 1000 : false;
  } catch {
    return false;
  }
}