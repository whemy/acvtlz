import { login as loginAPI } from '@/api/user';

export const useUser = () => {
  function login(data) {
    return loginAPI(data);
  }

  return {
    login,
  };
};
