export const storeTokens = (tokens: { access?: string; refresh?: string }) => {
  if (tokens.access) {
    localStorage.setItem("accessToken", tokens.access);
  }
  if (tokens.refresh) {
    localStorage.setItem("refreshToken", tokens.refresh);
  }
};

export const refreshToken = async () => {
  const refresh = localStorage.getItem("refreshToken");
  if (!refresh) return;
  try {
    const apiUrl = `${import.meta.env.VITE_API_BASE_URL}auth/token/refresh/`;
    const res = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh }),
    });
    if (!res.ok) {
      console.error("refresh failed", await res.text());
      return;
    }
    const data = await res.json();
    if (data.access) {
      localStorage.setItem("accessToken", data.access);
    }
  } catch (err) {
    console.error("refresh token error", err);
  }
};
