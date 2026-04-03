import {http} from "@/app/lib/requests";

export const getUserInfo = () => {
  return http.get('/user');
}

export interface ChangePasswordFormData {
  oldPassword: string;
  newPassword: string;
}

export const changePassword = (formData) => {
  return http.post('/user/change-password', formData);
}
