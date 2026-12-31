import axios from 'axios';
import type { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';


// 创建实例并指定配置类型
const service: AxiosInstance = axios.create({
  timeout: 30000,
});

// 请求拦截器（参数 config 类型自动推导）
service.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(new Error(error.message)),
);

// 响应拦截器：将后端数据转换为统一的 ApiResponse<T>
service.interceptors.response.use(
  (response: AxiosResponse) => {
    const { code, msg: message } = response.data;
    if (code !== 0 && code === 1) {
      // 业务错误，统一抛出
      return Promise.reject(new Error(message || '请求失败'));
    }
    return response.data;
  },
  (error: AxiosError) => {
    // HTTP 错误处理
    if (error.response?.status === 401) {
      // 跳转登录...
    }
    return Promise.reject(new Error(error.message));
  },
);

export default service;
