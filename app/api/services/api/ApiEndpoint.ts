// const BASE_API_URL = process.env.NEXT_PUBLIC_BASE_API_URL;
import { BASE_API_URL } from "./constant"

export default {
  LOGIN : BASE_API_URL + "auth/login",
  SignUp : BASE_API_URL + "auth/signup",
  OTPVerify : BASE_API_URL + "auth/verification",
  ForgotPassword : BASE_API_URL + "auth/forgotpassword",
  AddProduct : BASE_API_URL + "api/upload",
  GetCustomers : BASE_API_URL + "admin/getUsers",
  GetOrders : BASE_API_URL + "admin/getOredr",
  GetOverview : BASE_API_URL + "admin/getDashboardData",
  GetProducts : BASE_API_URL + "admin/getProducts",
  GetUpdateProducts : BASE_API_URL + "admin/updateProduct",
  StatusChange : BASE_API_URL + "admin/getStatusChange",
  UpdateStatus : BASE_API_URL + "admin/updateStatus",
  GetCat : BASE_API_URL + "admin/getCat",
  GetInvoive : BASE_API_URL + "product/download-invoice",
  DeleteProduct : BASE_API_URL + "admin/deleteProduct"
}