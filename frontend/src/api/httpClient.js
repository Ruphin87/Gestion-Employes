// Client HTTP très simple, sans dépendance externe (juste fetch),
// pointant vers le backend Spring Boot (ControllerEmploye / ControllerDepartement).

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";

class ApiError extends Error {
  constructor(message, status, body) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.body = body;
  }
}

async function request(path, { method = "GET", body, headers } = {}) {
  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch (networkError) {
    // Le backend n'est probablement pas démarré, ou CORS/port incorrect.
    throw new ApiError(
      `Impossible de joindre le backend (${BASE_URL}${path}). Vérifie que le serveur Spring Boot est lancé et que VITE_API_BASE_URL pointe vers le bon port.`,
      0,
      networkError
    );
  }

  // 204 No Content ou réponses vides (ex : DELETE)
  if (response.status === 204) return null;

  const contentType = response.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");
  const data = isJson ? await response.json().catch(() => null) : await response.text();

  if (!response.ok) {
    throw new ApiError(
      (isJson && data && (data.message || data.error)) ||
        `Erreur ${response.status} sur ${method} ${path}`,
      response.status,
      data
    );
  }

  return data;
}

export const http = {
  get: (path) => request(path, { method: "GET" }),
  post: (path, body) => request(path, { method: "POST", body }),
  put: (path, body) => request(path, { method: "PUT", body }),
  del: (path) => request(path, { method: "DELETE" }),
};

export { ApiError };
