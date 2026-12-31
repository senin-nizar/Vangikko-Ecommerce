// true only if a token exists and hasn't expired
export const hasValidToken = (key) => {
  const token = localStorage.getItem(key);
  if (!token) return false;
  try {
    // a JWT is header.payload.signature; the middle part holds "exp"
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const { exp } = JSON.parse(atob(payload)); // atob decodes base64
    if (exp * 1000 > Date.now()) return true; // exp is in seconds
  } catch {
    // a damaged token ends up here
  }
  localStorage.removeItem(key);
  return false;
};