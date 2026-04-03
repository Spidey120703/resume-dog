'use client'

import axios from "axios";
import qs from 'qs';
import {useUserStore} from "@/app/_stores/user-store";

export const http = axios.create({
  baseURL: `/api`,
  paramsSerializer: params => qs.stringify(params, {
    arrayFormat: 'comma',
  })
})

http.interceptors.request.use((request) => {
  const token: string = useUserStore.getState().user?.token
  if (token !== undefined && ! request.url?.startsWith('/auth/')) {
    request.headers.Authorization = `Bearer ${token}`
  }
  return request;
})

http.interceptors.response.use(
  (response) => {
    if (Math.trunc(response.status / 100) != 2) {
      console.error(response);
      return Promise.reject(response);
    }
    return Promise.resolve(response);
  },
  (err) => {
    if (err.response.data instanceof Blob) {
      err.response.data.text().then((text: string) => {
        const data = JSON.parse(text);
        console.error(err, data);
      })
    } else {
      process.env.NODE_ENV === 'development' && console.error(err);
    }
    if (err.response.status === 401) {
      const { signOut } = useUserStore.getState();
      signOut();
    }
    return Promise.reject(err);
  }
)
