import ReactNativeForegroundService from '@supersami/rn-foreground-service';

import {
  USER_IS_lOGGED,
  USER_IS_LOGOUT,
  LANGUAGE,
  MYEARNINGS,
  MY_RIDES_LIST,
  MY_MANUAL_RIDE,
  MY_ACTIVEL_RIDE,
  ONLINE,
  MY_COORDS,
  MY_GPS_COORDS,
  MY_Current_RIDE_Completed,
  Remove_GPS_COORDS,
  Gps_permission,
  MY_Driver_bid_Threshold,
  My_Rides_Info,
  MYRides,
  MY_Ride_Request_Duration,
  CURRENT_RIDE_STATUS,
  INTERNET_CONNECTION_STATUS,
  BOOT_ME_UP_EXPIRY,
  BOOT_ME_UP_DATA,
  UPDATE_MANUAL_RIDE_DATA,
  SET_DraggableFAB_POSITION,
  GET_ONBOARDING_DATA,
  MY_MOVE_REQUEST,
  setMyWeeklyEarnings,
  setMyMonthlyEarnings,
  MY_EARNINGS_WEEKLY,
  MY_EARNINGS_MONTHLY,
  MY_EARNING_EXPIRY,
  MY_EARNING_WEEKLY_EXPIRY,
  MY_EARNING_MONTHLY_EXPIRY,
  UPDATE_RIDE_PAGINATION,
} from '../actions/index';

const initialState = {
  auth: null,
  language: null,
  rides: [],
  myEarnings: null,
  myEarningsWeekly: {
    myEarnings: [],
    expired: null,
  },
  myEarningsMonthly: {
    myEarnings: [],
    expired: null,
  },
  myEarningsExpiry: null,
  ridesList: [],
  ridePaginationCount: 1,
  manualRide: false,
  onboardingData: null,
  myActiveRides: null,
  online: true,
  coords: null,
  GpsCoordinates: [],
  currentRideIsCompleted: false,
  GpsPermission: false,
  driverBidThreshold: null,
  bootmeUpExpiry: null,
  bootmeUpData: null,
  ridesInfo: null,
  rideRequestDuration: 0,
  currentRideStatus: false,
  internetConnection: null,
  manualRideData: null,
  fabPosition: {x: 0, y: 0},
  hasMoveRequest: false,
};

function userReducer(state = initialState, action) {
  switch (action.type) {
    case USER_IS_lOGGED:
      const users = action.payload;
      return {
        ...state,
        auth: users,
        online: true,
      };

    case USER_IS_LOGOUT:
      if (
        ReactNativeForegroundService.is_task_running('SendCoord') ||
        ReactNativeForegroundService.is_task_running('GpsCoordinates')
      ) {
        ReactNativeForegroundService.remove_task('SendCoord');
        ReactNativeForegroundService.remove_task('GpsCoordinates');
      }
      ReactNativeForegroundService.stop();
      return{
        ...initialState,
        language : state.language,
        GpsPermission: state.GpsPermission,
        bootmeUpData: state.bootmeUpData,
        bootmeUpExpiry: state.bootmeUpExpiry,
      }

    case MY_Driver_bid_Threshold:
      const getDriverBidThreshold = action.payload;
      return {
        ...state,
        driverBidThreshold: getDriverBidThreshold,
      };

    case CURRENT_RIDE_STATUS:
      const getCurrentRideStatus = action.payload;
      return {
        ...state,
        currentRideStatus: getCurrentRideStatus,
      };

    case INTERNET_CONNECTION_STATUS:
      const getInternetConnectionStatus = action.payload;
      return {
        ...state,
        internetConnection: getInternetConnectionStatus,
      };

    case MY_Ride_Request_Duration:
      const getRideRequestDuration = action.payload;
      return {
        ...state,
        rideRequestDuration: getRideRequestDuration,
      };

    case My_Rides_Info:
      const getRidesInfo = action.payload;
      return {
        ...state,
        ridesInfo: getRidesInfo,
      };

    case LANGUAGE:
      const languages = action.payload;
      return {
        ...state,
        language: (state.language = languages),
      };
    case MYRides:
      const getRides = action.payload;
      return {
        ...state,
        rides: getRides,
      };
    case MYEARNINGS:
      const earnings = action.payload;
      return {
        ...state,
        myEarnings: (state.myEarnings = earnings),
      };

    case MY_EARNINGS_WEEKLY:
      return {
        ...state,
        myEarningsWeekly: {
          ...state.myEarningsWeekly,
          myEarnings: action.payload,
        },
      };

    case MY_EARNINGS_MONTHLY:
      return {
        ...state,
        myEarningsMonthly: {
          ...state.myEarningsMonthly,
          myEarnings: action.payload,
        },
      };

    case MY_EARNING_EXPIRY:
      return {
        ...state,
        myEarningsExpiry: action.payload,
      };

    case MY_EARNING_WEEKLY_EXPIRY:
      return {
        ...state,
        myEarningsWeekly: {
          ...state.myEarningsWeekly,
          expired: action.payload,
        },
      };

    case MY_EARNING_MONTHLY_EXPIRY:
      return {
        ...state,
        myEarningsMonthly: {
          ...state.myEarningsMonthly,
          expired: action.payload,
        },
      };
    case MY_RIDES_LIST:
      const getRidesList = action.payload;
      return {
        ...state,
        ridesList: (state.ridesList = getRidesList),
      };

    case MY_MANUAL_RIDE:
      const getManualRide = action.payload;
      return {
        ...state,
        manualRide: (state.manualRide = getManualRide),
      };

    case MY_ACTIVEL_RIDE:
      const activeRides = action.payload;
      return {
        ...state,
        myActiveRides: activeRides,
        //This will remove after testing
        // myActiveRides: (state.myActiveRides = activeRides),
      };

    case ONLINE:
      const getOnlineStatus = action.payload;
      return {
        ...state,
        online: (state.online = getOnlineStatus),
      };
    case MY_COORDS:
      const getcoords = action.payload;
      return {
        ...state,
        coords: (state.coords = getcoords),
      };

    case MY_GPS_COORDS:
      return {
        ...state,
        GpsCoordinates: [...state.GpsCoordinates, action.payload],
      };
    case MY_Current_RIDE_Completed:
      return {
        ...state,
        currentRideIsCompleted: (state.currentRideIsCompleted = action.payload),
      };

    case Remove_GPS_COORDS:
      return {
        ...state,
        GpsCoordinates: (state.GpsCoordinates = []),
      };

    case Gps_permission:
      return {
        ...state,
        GpsPermission: (state.GpsPermission = action.payload),
      };

    case BOOT_ME_UP_EXPIRY:
      return {
        ...state,
        bootmeUpExpiry: action.payload,
      };

    case BOOT_ME_UP_DATA:
      return {
        ...state,
        bootmeUpData: action.payload,
      };

    case UPDATE_MANUAL_RIDE_DATA:
      return {
        ...state,
        manualRideData: action.payload,
      };
    case 'SET_DraggableFAB_POSITION':
      return {
        ...state,
        fabPosition: action.payload,
      };

    case GET_ONBOARDING_DATA:
      return {
        ...state,
        onboardingData: action.payload,
      };

    case MY_MOVE_REQUEST:
      return {
        ...state,
        hasMoveRequest: action.payload,
      };

    case UPDATE_RIDE_PAGINATION:
      return {
        ...state,
        ridePaginationCount: action.payload,
      };

    default:
      return state;
  }
}

export default userReducer;
