import axios from "axios";
import { toast } from "react-toastify";

export const axiosClient = axios.create({
  baseURL: process.env.REACT_APP_BASEURL,
  headers: {
    Accept: "application/json",
    "Content-Type": "multipart/form-data",
  },
});
axiosClient.interceptors.request.use((req) => {
  let token = localStorage.getItem("admin_token");
  if (token) {
    req.headers.authorization = `Bearer ${token}`;
  }
  return req;
});
axiosClient.interceptors.response.use(
  function (response) {
    return { data: response.data.data, message: response.data.message };
  },
  function (error) {
    let res = error.response;
    if (res.status == 400) {
      toast(error.response.data.message, { type: "error" });
    }
    console.error("Looks like there was a problem. Status Code: " + res.status);
    return Promise.reject(error);
  }
);
