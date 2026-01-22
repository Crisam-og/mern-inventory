import axios from './axios'


export const loginRequest = user => axios.post(`/login-user`, user)
export const verifyTokenRequest = user => axios.get(`/verify`, user)
export const logoutRequest = user => axios.post(`/logout`, user)