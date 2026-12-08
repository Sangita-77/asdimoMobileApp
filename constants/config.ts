export const API_BASE_URL =
  "https://dreamgroupsindia.com/dev/asDimoBackend/api";

// export const API_BASE_URL =
// "http://localhost:4000/api";



export const AUTH_ENDPOINTS = {
  login: "/auth/login",
  // googleLogin: "/auth/googleLogin",
  googleLoginMain: "/auth/googleLoginMain",
  facebookLogin: "/auth/facebookLogin",
  googleSignup: "/auth/googleSignup",
  facebookSignup: "/auth/facebookSignup",
  refreshToken: "/auth/refresh-token",
  logout: "/auth/logout",
  verifyEmail: "/auth/send-email-otp",
  validateOtp: "/auth/validate-email-otp",
  register: "/auth/register",
  addChildInformation: "/auth/add-child-information",
  getAllUsers: "/auth/getAllUsers",
  getAllUsersById: "/auth/getAllUsersById",
  getTherapistAvailability: "/therapists/get_availability",
  appointments: "/appointments",
  getAppointmentsById: "/appointments/getAppointmentsById",
  getAppointmentsForParent: "/appointments/getAppointmentsForParent",
  updatePaymentStatus: "/appointments/updatePaymentStatus",
  paymentKey: "/payments/key",
  createOrder: "/payments/create-order",
  verifyPayment: "/payments/verify-payment",
  saveGameResult: "/games/save-result",
} as const;
