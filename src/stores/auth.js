import { writable } from 'svelte/store';

// 安全地访问 localStorage
const getStoredAuth = () => {
  if (typeof window !== 'undefined') {
    try {
      const storedAuth = localStorage.getItem('auth');
      return storedAuth ? JSON.parse(storedAuth) : { isAuthenticated: false, token: null };
    } catch (error) {
      console.error('Failed to parse stored auth:', error);
      return { isAuthenticated: false, token: null };
    }
  }
  return { isAuthenticated: false, token: null };
};

const initialAuth = getStoredAuth();

export const authStore = writable(initialAuth);

// 只在浏览器环境中订阅
if (typeof window !== 'undefined') {
  authStore.subscribe(value => {
    try {
      localStorage.setItem('auth', JSON.stringify(value));
    } catch (error) {
      console.error('Failed to save auth to localStorage:', error);
    }
  });
}

export function login(username, password) {
  // 简单的认证逻辑，实际项目中应该调用后端API
  if (username && password) {
    const token = btoa(`${username}:${password}`);
    authStore.set({ isAuthenticated: true, token, username });
    return true;
  }
  return false;
}

export function logout() {
  authStore.set({ isAuthenticated: false, token: null, username: null });
}
