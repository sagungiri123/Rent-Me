const TOKEN_KEY = "rentme_auth_token";

export function getStoredToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token) {
  try {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
  } catch {
    // Ignore storage unavailability
  }
}

async function request(path, options = {}) {
  const token = getStoredToken();
  const headers = new Headers(options.headers || {});

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const isFormData = options.body instanceof FormData;
  if (!isFormData && options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const res = await fetch(path, {
    ...options,
    headers,
  });

  const payload = await res.json().catch(() => ({
    success: false,
    message: "Unexpected server response",
  }));

  if (!res.ok || !payload.success) {
    throw new Error(payload.message || payload.error || `Request failed (${res.status})`);
  }

  return payload;
}

export const api = {
  // Auth
  async register(body) {
    const res = await request("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(body),
    });
    return res.data;
  },

  async login(body) {
    const res = await request("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(body),
    });
    return res.data;
  },

  async getMe() {
    const res = await request("/api/auth/me");
    return res.data?.user;
  },

  // Listings (Public + Owner + Student)
  async getListings(filters = {}) {
    const params = new URLSearchParams();
    if (filters.district) params.set("district", filters.district);
    if (filters.area) params.set("area", filters.area);
    if (filters.minRent) params.set("minRent", filters.minRent);
    if (filters.maxRent) params.set("maxRent", filters.maxRent);
    if (filters.roomType) params.set("roomType", filters.roomType);
    if (filters.nearbyCollege) params.set("nearbyCollege", filters.nearbyCollege);
    if (filters.amenities && filters.amenities.length > 0) {
      params.set("amenities", filters.amenities.join(","));
    }
    if (filters.sort && filters.sort !== "newest") params.set("sort", filters.sort);
    if (filters.page) params.set("page", String(filters.page));
    if (filters.limit) params.set("limit", String(filters.limit));
    if (filters.available === false) params.set("available", "false");

    const qs = params.toString();
    const res = await request(`/api/listings${qs ? `?${qs}` : ""}`);
    return res.data;
  },

  async getListing(id) {
    const res = await request(`/api/listings/${id}`);
    return res.data?.listing;
  },

  async createListing(formData) {
    const res = await request("/api/listings", {
      method: "POST",
      body: formData,
    });
    return res;
  },

  async updateListing(id, formData) {
    const res = await request(`/api/listings/${id}`, {
      method: "PUT",
      body: formData,
    });
    return res;
  },

  async toggleAvailability(id) {
    const res = await request(`/api/listings/${id}/availability`, {
      method: "PATCH",
    });
    return res;
  },

  async deleteListing(id) {
    return request(`/api/listings/${id}`, {
      method: "DELETE",
    });
  },

  async revealContact(id) {
    const res = await request(`/api/listings/${id}/contact`, {
      method: "POST",
    });
    return res.data?.contact;
  },

  // Users
  async getProfile() {
    const res = await request("/api/users/profile");
    return res.data?.user;
  },

  async updateProfile(formData) {
    const res = await request("/api/users/profile", {
      method: "PUT",
      body: formData,
    });
    return res;
  },

  async getSavedListings() {
    const res = await request("/api/users/saved");
    return res.data?.listings;
  },

  async toggleSaveListing(listingId) {
    const res = await request(`/api/users/saved/${listingId}`, {
      method: "POST",
    });
    return res.data?.saved;
  },

  async getMyListings() {
    const res = await request("/api/users/my-listings");
    return res.data?.listings;
  },

  async submitVerification(documentType, documentFile) {
    const formData = new FormData();
    formData.append("documentType", documentType);
    formData.append("document", documentFile);
    return request("/api/users/verification", {
      method: "POST",
      body: formData,
    });
  },

  // Admin
  async getAdminAnalytics() {
    const res = await request("/api/admin/analytics");
    return res.data?.analytics;
  },

  async getAdminListings(status = "pending", page = 1) {
    const params = new URLSearchParams({ status, page: String(page), limit: "20" });
    const res = await request(`/api/admin/listings?${params.toString()}`);
    return res.data;
  },

  async reviewAdminListing(id, status, rejectionReason) {
    return request(`/api/admin/listings/${id}/status`, {
      method: "PUT",
      body: JSON.stringify({ status, rejectionReason }),
    });
  },

  async getAdminVerifications(status = "pending") {
    const params = new URLSearchParams({ status });
    const res = await request(`/api/admin/verifications?${params.toString()}`);
    return res.data?.verifications;
  },

  async reviewAdminVerification(id, status, reviewNotes) {
    return request(`/api/admin/verifications/${id}`, {
      method: "PUT",
      body: JSON.stringify({ status, reviewNotes }),
    });
  },

  async getAdminUsers(role) {
    const params = new URLSearchParams({ limit: "50" });
    if (role) params.set("role", role);
    const res = await request(`/api/admin/users?${params.toString()}`);
    return res.data;
  },

  async toggleSuspendUser(id) {
    return request(`/api/admin/users/${id}/suspend`, {
      method: "PUT",
    });
  },

  async fetchAuthorizedBlobUrl(url) {
    const token = getStoredToken();
    const res = await fetch(url, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (!res.ok) throw new Error("Could not load private document");
    const blob = await res.blob();
    return URL.createObjectURL(blob);
  },
};
