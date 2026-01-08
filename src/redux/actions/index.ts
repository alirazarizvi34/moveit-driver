import {Dispatch} from 'redux';
import {bootmeUpData} from '../../hooks/useBootMeUp';
import {Coordinates} from '../../hooks/useLocation';
import {myRides, rideData} from '../../hooks/useRides';
import {authData} from '../../hooks/useUser';
import {RideInfo} from '../../screens/Home/Home';
import {onBoardingData} from '../../screens/OnBoarding/OnBoardingScreen';

export const USER_IS_lOGGED = 'USER_IS_lOGGED';
export const USER_IS_LOGOUT = 'USER_IS_LOGOUT';
export const CURRENT_RIDE_STATUS = 'CURRENT_RIDE_STATUS';
export const LANGUAGE = 'LANGUAGE';
export const MYRides = 'MYRides';
export const MYEARNINGS = 'MYEARNINGS';
export const MY_RIDES_LIST = 'MY_RIDE_LIST';
export const MY_Driver_bid_Threshold = 'MY_Driver_bid_Threshold';
export const MY_MANUAL_RIDE = 'MY_MANUAL_RIDE';
export const MY_ACTIVEL_RIDE = 'MY_ACTIVEL_RIDE';
export const ONLINE = 'MY_ONLINE';
export const MY_COORDS = 'MY_COORDS';
export const MY_GPS_COORDS = 'MY_GPS_COORDS';
export const MY_Current_RIDE_Completed = 'MY_Current_RIDE_Completed';
export const Remove_GPS_COORDS = 'Remove_GPS_COORDS';
export const Gps_permission = 'Gps_permission';
export const My_Rides_Info = 'My_Rides_Info';
export const MY_Ride_Request_Duration = 'MY_Ride_Request_Duration';
export const INTERNET_CONNECTION_STATUS = 'INTERNET_CONNECTION_STATUS';
export const UPDATE_MANUAL_RIDE_DATA = 'UPDATE_MANUAL_RIDE_DATA';
export const SET_DraggableFAB_POSITION = 'SET_DraggableFAB_POSITION';
export const BOOT_ME_UP_EXPIRY = 'BOOT_ME_UP_EXPIRY';
export const BOOT_ME_UP_DATA = 'BOOT_ME_UP_DATA';
export const GET_ONBOARDING_DATA = 'GET_ONBOARDING_DATA';
export const MY_MOVE_REQUEST = 'MY_MOVE_REQUEST';
export const MY_EARNINGS_WEEKLY = 'MY_EARNINGS_WEEKLY';
export const MY_EARNINGS_MONTHLY = 'MY_EARNINGS_MONTHLY';
export const MY_EARNING_EXPIRY = 'MY_EARNING_EXPIRY';
export const MY_EARNING_MONTHLY_EXPIRY = 'MY_EARNING_MONTHLY_EXPIRY';
export const MY_EARNING_WEEKLY_EXPIRY = 'MY_EARNING_WEEKLY_EXPIRY';
export const UPDATE_RIDE_PAGINATION = 'UPDATE_RIDE_PAGINATION';

export const SetUserLoggin = (user: authData) => (dispatch: Dispatch) => {
  dispatch({
    type: USER_IS_lOGGED,
    payload: user,
  });
};

export const setCurrentRideStatus =
  (status: string | boolean) => (dispatch: Dispatch) => {
    dispatch({
      type: CURRENT_RIDE_STATUS,
      payload: status,
    });
  };

export const emptyuser = () => (dispatch: Dispatch) => {
  dispatch({
    type: USER_IS_LOGOUT,
  });
};

export const setLanguage = (language: string) => (dispatch: Dispatch) => {
  dispatch({
    type: LANGUAGE,
    payload: language,
  });
};

export const setMyRides = (rides: myRides[]) => (dispatch: Dispatch) => {
  dispatch({
    type: MYRides,
    payload: rides,
  });
};

export const setMyEarnings = (earnings: any) => (dispatch: Dispatch) => {
  dispatch({
    type: MYEARNINGS,
    payload: earnings,
  });
};

export const setMyWeeklyEarnings = (earnings: any) => (dispatch: Dispatch) => {
  dispatch({
    type: MY_EARNINGS_WEEKLY,
    payload: earnings,
  });
};
export const setMyMonthlyEarnings = (earnings: any) => (dispatch: Dispatch) => {
  dispatch({
    type: MY_EARNINGS_MONTHLY,
    payload: earnings,
  });
};

export const setMyEarningWeeklyExpiry =
  (expiry: any) => (dispatch: Dispatch) => {
    dispatch({
      type: MY_EARNING_WEEKLY_EXPIRY,
      payload: expiry,
    });
  };

export const setMyEarningMonthlyExpiry =
  (expiry: any) => (dispatch: Dispatch) => {
    dispatch({
      type: MY_EARNING_MONTHLY_EXPIRY,
      payload: expiry,
    });
  };

export const setDriverRideList =
  (ridesList: rideData[]) => (dispatch: Dispatch) => {
    dispatch({
      type: MY_RIDES_LIST,
      payload: ridesList,
    });
  };

export const setDriverUperBidThreshold = threshold => dispatch => {
  dispatch({
    type: MY_Driver_bid_Threshold,
    payload: threshold,
  });
};

export const setRideRequestDuration = timeDuration => dispatch => {
  dispatch({
    type: MY_Ride_Request_Duration,
    payload: timeDuration,
  });
};

export const setUserRidesInfo =
  (ridesInfo: RideInfo) => (dispatch: Dispatch) => {
    dispatch({
      type: My_Rides_Info,
      payload: ridesInfo,
    });
  };

export const setManualRide = (manualRide: boolean) => (dispatch: Dispatch) => {
  dispatch({
    type: MY_MANUAL_RIDE,
    payload: manualRide,
  });
};

export const setActiveRides =
  (activeRide: rideData | null) => (dispatch: Dispatch) => {
    dispatch({
      type: MY_ACTIVEL_RIDE,
      payload: activeRide,
    });
  };

export const setOnline = (online: boolean) => (dispatch: Dispatch) => {
  dispatch({
    type: ONLINE,
    payload: online,
  });
};

export const setCoords = (coords: Coordinates) => (dispatch: Dispatch) => {
  dispatch({
    type: MY_COORDS,
    payload: coords,
  });
};

export const setGpsCoords = (coords: Coordinates) => (dispatch: Dispatch) => {
  dispatch({
    type: MY_GPS_COORDS,
    payload: coords,
  });
};

export const CurrentRideCompleted =
  (status: boolean) => (dispatch: Dispatch) => {
    dispatch({
      type: MY_Current_RIDE_Completed,
      payload: status,
    });
  };

export const emptyGpsCoordsArray = () => dispatch => {
  dispatch({
    type: Remove_GPS_COORDS,
  });
};

export const GpsLocationPermission = status => dispatch => {
  dispatch({
    type: Gps_permission,
    payload: status,
  });
};

export const setInternetConnectionStatus = status => dispatch => {
  dispatch({
    type: INTERNET_CONNECTION_STATUS,
    payload: status,
  });
};

export const setBootmeUpExpiryTime = status => dispatch => {
  dispatch({
    type: BOOT_ME_UP_EXPIRY,
    payload: status,
  });
};

export const setBootmeUpData =
  (status: bootmeUpData) => (dispatch: Dispatch) => {
    dispatch({
      type: BOOT_ME_UP_DATA,
      payload: status,
    });
  };

export const updateManualRideData =
  (rideData: rideData | null) => (dispatch: Dispatch) => {
    dispatch({
      type: UPDATE_MANUAL_RIDE_DATA,
      payload: rideData,
    });
  };

export const updateRidePaginationData =
  (paginationCount: number) => (dispatch: Dispatch) => {
    dispatch({
      type: UPDATE_RIDE_PAGINATION,
      payload: paginationCount,
    });
  };

export const draggableFABPosition = (position: {x: number; y: number}) => ({
  type: SET_DraggableFAB_POSITION,
  payload: position,
});

export const getOnboardingData = (onboardingData: onBoardingData) => ({
  type: GET_ONBOARDING_DATA,
  payload: onboardingData,
});

export const setHasMoveRequest = (request: boolean) => ({
  type: MY_MOVE_REQUEST,
  payload: request,
});
