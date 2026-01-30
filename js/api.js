// API Service Module
const API = {
  // Get auth token from localStorage
  getToken() {
    return localStorage.getItem(CONFIG.TOKEN_KEY);
  },

  // Set auth token in localStorage
  setToken(token) {
    localStorage.setItem(CONFIG.TOKEN_KEY, token);
  },

  // Remove auth token
  removeToken() {
    localStorage.removeItem(CONFIG.TOKEN_KEY);
  },

  // Get stored user
  getUser() {
    const user = localStorage.getItem(CONFIG.USER_KEY);
    return user ? JSON.parse(user) : null;
  },

  // Set user in localStorage
  setUser(user) {
    localStorage.setItem(CONFIG.USER_KEY, JSON.stringify(user));
  },

  // Remove user
  removeUser() {
    localStorage.removeItem(CONFIG.USER_KEY);
  },

  // Make authenticated request
  async request(endpoint, options = {}) {
    const token = this.getToken();
    
    const config = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      }
    };

    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${CONFIG.API_URL}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || data.errors?.[0]?.msg || 'Request failed');
    }

    return data;
  },

  // Auth API
  auth: {
    async register(name, email, password) {
      const data = await API.request('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, password })
      });
      API.setToken(data.token);
      API.setUser({ _id: data._id, name: data.name, email: data.email });
      return data;
    },

    async login(email, password) {
      const data = await API.request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      API.setToken(data.token);
      API.setUser({ _id: data._id, name: data.name, email: data.email });
      return data;
    },

    logout() {
      API.removeToken();
      API.removeUser();
    },

    isAuthenticated() {
      return !!API.getToken();
    }
  },

  // Contacts API
  contacts: {
    async getAll() {
      return await API.request('/contacts');
    },

    async getById(id) {
      return await API.request(`/contacts/${id}`);
    },

    async create(contact) {
      return await API.request('/contacts', {
        method: 'POST',
        body: JSON.stringify(contact)
      });
    },

    async update(id, contact) {
      return await API.request(`/contacts/${id}`, {
        method: 'PUT',
        body: JSON.stringify(contact)
      });
    },

    async delete(id) {
      return await API.request(`/contacts/${id}`, {
        method: 'DELETE'
      });
    }
  }
};
