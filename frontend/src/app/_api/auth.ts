import {http} from "@/app/lib/requests";

export interface SignFormData {
  username: string;
  password: string;
}

export const signIn = (data: SignFormData) => {
  return http.post('/auth/sign-in', data)
}

export const signUp = (data: SignFormData) => {
  return http.put('/auth/sign-up', data)
}

export const forgotPassword = (data: SignFormData) => {
  return http.post('/auth/forgot-password', data)
}
