// import axios from "axios";
// import { useAuthStore } from "../store/auth";

// const apiClient = axios.create({
//   baseURL: "http://localhost:3000",
//   withCredentials: true, // Enable cookies to be sent with requests
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // gắn Authorization header
// apiClient.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("token");
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// //retry nếu token hết hạn
// apiClient.interceptors.response.use(
//     (response) => {
//         return response;
//     },
//     async (error) => {
//         const originalRequest = error.config;
//         const auth = useAuthStore();
    
//         // Kiểm tra nếu lỗi là do token hết hạn
//         if (error.response && error.response.status === 401 && !originalRequest._retry) {
//         originalRequest._retry = true;
    
//         // Gọi API để làm mới token
//         try {
//             await auth.refreshToken();
//             const newToken = localStorage.getItem("token");

//             if (newToken) {
//                 originalRequest.headers.Authorization = `Bearer ${newToken}`;
//             }
//             return apiClient(originalRequest);
//         } catch (refreshError) {
//             auth.logout(); // Đăng xuất nếu không thể làm mới token
//             return Promise.reject(refreshError);
//         }
//         }
//         if (!error.response) {
//           console.error('Lỗi mạng hoặc không kết nối được tới server:', error)
//           return Promise.reject(new Error('Network error or unable to connect to server'));
//         }
//         return Promise.reject(error);
//     }
//     );

// export default apiClient;

import axios from "axios";
import { useAuthStore } from "../store/auth";

const apiClient = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Gắn Authorization
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  const refreshtoken = localStorage.getItem("refreshtoken")
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Biến để lưu Promise đang refresh token
let isRefreshing = false;
let refreshSubscribers = [];

function subscribeTokenRefresh(cb) {
  refreshSubscribers.push(cb);
}

function onRefreshed(newToken) {
  refreshSubscribers.forEach((cb) => cb(newToken));
  refreshSubscribers = [];
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const auth = useAuthStore();
    const originalRequest = error.config;

    // Nếu token hết hạn và chưa retry
    if (error.response && error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      if (!isRefreshing) {
        isRefreshing = true;
        try {
          await auth.refreshToken(refreshtoken);
          const newToken = localStorage.getItem("token");

          onRefreshed(newToken); // Gọi lại các request đang đợi
          isRefreshing = false;
        } catch (refreshError) {
          isRefreshing = false;
          auth.logout();
          return Promise.reject(refreshError);
        }
      }

      // Tạo Promise mới cho các request đợi token mới
      return new Promise((resolve) => {
        subscribeTokenRefresh((newToken) => {
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          resolve(apiClient(originalRequest));
        });
      });
    }

    return Promise.reject(error);
  }
);
export default apiClient;