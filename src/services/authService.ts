import ApiConstants from '../api';

import {authenticateUser, otpData} from '../hooks/useAuth';
import APIClient from './apiClient';

class AuthServices {
  sendOtp(data: otpData) {
    const apiClient = new APIClient(ApiConstants.sendOtp);
    return apiClient.post(data);
  }

  authenticateUser(data: authenticateUser) {
    const apiClient = new APIClient(ApiConstants.authenticate);
    return apiClient.post(data);
  }

  logoutUser() {
    const apiClient = new APIClient(ApiConstants.logout);
    return apiClient.post(null);
  }
}

export default new AuthServices();
