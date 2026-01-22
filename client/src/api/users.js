import axios from "./axios";

export const getUsersRequest = () => axios.get('/users')
export const createUserRequest = (user) => axios.post('/create-user',user)
export const updateUserRequest = (user) => axios.put(`/update-user/${user._id}`,user)
export const deleteUserRequest = (id) => axios.delete(`/delete-user/${id}`)