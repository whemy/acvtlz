import { request } from '@/utils';

const BASE_API = import.meta.env.VITE_APP_BASEAPI;

export function login(data) {
  return request({
    url: BASE_API + '/user/login',
    method: 'post',
    data,
  });
}
