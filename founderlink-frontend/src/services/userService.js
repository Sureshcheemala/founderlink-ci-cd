import API from "./api";
import { requireList } from "./responseValidation";

export const createOrUpdateProfile = (data) =>
  API.post("/users/profile", data);

export const getProfile = () =>
  API.get("/users/profile");

export const getUserById = (id) =>
  API.get(`/users/${id}`);

export const getAllUsers = () =>
  API.get("/users/all").then(requireList);

export const searchUsers = (query) =>
  API.get("/users/search", { params: { query } }).then(requireList);