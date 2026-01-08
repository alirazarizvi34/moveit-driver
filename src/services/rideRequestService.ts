import ApiConstants from '../api';
import {Coordinates} from '../hooks/useLocation';
import {bidRequest, manualRideAcceptData} from '../hooks/useRides';
import APIClient from './apiClient';

class RideRequestService {
  accept(requestData: manualRideAcceptData) {
    const apiClient = new APIClient(ApiConstants.acceptRide);
    return apiClient.post(requestData);
  }

  ignore(rideId: {ride_id: number}) {
    const apiClient = new APIClient(ApiConstants.rejectRide);
    return apiClient.post(rideId);
  }

  RideRequestList(coordinates: Coordinates) {
    const apiClient = new APIClient(ApiConstants.fetchRides);
    return apiClient.get(coordinates);
  }

  rideInvoice(params: {ride_id: number}) {
    const apiClient = new APIClient(ApiConstants.rideInvoice);
    return apiClient.get(params);
  }

  currentRide() {
    const apiClient = new APIClient(ApiConstants.currentRide);
    return apiClient.get();
  }

  manualRide() {
    const apiClient = new APIClient(ApiConstants.manualRide);
    return apiClient.get();
  }

  updateRideState(requestData: manualRideAcceptData) {
    const apiClient = new APIClient(ApiConstants.updateRideState);
    return apiClient.post(requestData);
  }

  completionRide(params: any) {
    const apiClient = new APIClient(ApiConstants.completionRide);
    return apiClient.post(params);
  }

  maxBidding(customerThreshold: any, biddingAmount: any) {
    const amount_of_percent = +(
      (customerThreshold / 100) *
      biddingAmount
    ).toFixed(2);
    const maxBiddingAmount = +(biddingAmount + amount_of_percent).toFixed(2);
    return parseFloat(maxBiddingAmount.toString());
  }

  sendOffer(bidData: bidRequest) {
    const apiClient = new APIClient(ApiConstants.makeBid);
    return apiClient.post(bidData);
  }

  myRides(params: {page: number}) {
    const apiClient = new APIClient(ApiConstants.myRides);
    return apiClient.get(params);
  }

  myEarnings(params: {type: string}) {
    const apiClient = new APIClient(ApiConstants.myEarnings);
    return apiClient.get(params);
  }

}

export default new RideRequestService();
