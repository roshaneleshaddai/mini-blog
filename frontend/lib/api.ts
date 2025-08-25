export const apiBase = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:4000";

export const getToken = () => (typeof window !== "undefined" ? localStorage.getItem("token") : null);
export const saveToken = (t: string) => { if (typeof window !== "undefined") localStorage.setItem("token", t); };
export const clearToken = () => { if (typeof window !== "undefined") localStorage.removeItem("token"); };

export const authHeaders = () => {
  const t = getToken();
  return t ? { Authorization: `Bearer ${t}` } : {};
};
