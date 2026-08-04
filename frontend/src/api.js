export const API_URL = "http://localhost:5000";

// Returns an axios config object with the saved JWT attached,
// for use on any protected route: axios.get(url, authHeader())
export function authHeader() {
  const token = localStorage.getItem("token");
  return token ? { headers: { Authorization: `Bearer ${token}` } } : {};
}