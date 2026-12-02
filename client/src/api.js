const API_URL = import.meta.env.VITE_API_URL;

export async function apiRequest(endpoint, method = "GET", data = null) {
    const options = {
        method,
        credentials: "include",
        headers: {}
    };

    if (data) {
        options.headers["Content-Type"] = "application/json";
        options.body = JSON.stringify(data);
    }

    const response = await fetch(`${API_URL}${endpoint}`, options);

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(result.detail || "Something went wrong");
    }

    return result;
}