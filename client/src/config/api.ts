import { Platform } from 'react-native';

/**
 * CẤU HÌNH ĐỊA CHỈ BACKEND CHUẨN CHO CẢ WEB & MOBILE
 */
const DEV_LAN_IP = '192.168.1.243'; // IPv4 máy tính Windows chạy Backend (port 5000)

const PROD_API_URL = 'https://resifix-sourcecode-c1se-52-juy8.onrender.com/api';

export const getApiBaseUrl = (): string => {
  if (process.env.EXPO_PUBLIC_API_URL) {
    return process.env.EXPO_PUBLIC_API_URL.replace(/\/+$/, '');
  }

  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined' && window.location?.hostname) {
      const host = window.location.hostname;
      if (host === 'localhost' || host === '127.0.0.1') {
        return `http://${host}:5000/api`;
      }
      return PROD_API_URL;
    }
    return 'http://localhost:5000/api';
  }

  // Trên thiết bị di động (Expo Go iOS / Android) trong môi trường phát triển cục bộ
  if (__DEV__) {
    return `http://${DEV_LAN_IP}:5000/api`;
  }

  // Môi trường Production release (không dùng IP LAN)
  return PROD_API_URL;
};

export const API_BASE_URL = getApiBaseUrl();
export const AUTH_SESSION_STORAGE_KEY = 'resifix.auth.session';

