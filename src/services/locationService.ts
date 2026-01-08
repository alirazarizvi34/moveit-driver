import ApiConstants from '../api';
import {DriverCoords} from '../hooks/useLocation';
import APIClient from './apiClient';

class LocationService {
  updateDriverCoordinates(coordsData: DriverCoords) {
    const apiClient = new APIClient(ApiConstants.updateCoords);
    return apiClient.post(coordsData);
  }
}

export default new LocationService();
