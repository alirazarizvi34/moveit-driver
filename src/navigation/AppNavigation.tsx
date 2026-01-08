import React, {useState, useEffect, useRef} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {AppState} from 'react-native'
import BoardingStackComp from './BoardingStack';
import RideStackComp from './RideStack';
import HomeStackComp from './HomeStack';
import {useSelector} from 'react-redux';
import AuthStackComp from './AuthStack';
import useRides from '../hooks/useRides';
import useLocation from '../hooks/useLocation';
import usePermissions from '../hooks/usePermissions';
import {get} from 'lodash';
import useFcmNotification from '../hooks/useFcmNotification';
import ReactNativeForegroundService from '@supersami/rn-foreground-service';
import UseBootMeUp from '../hooks/useBootMeUp';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import GpsPermissionInstruction from '../screens/GpsPermissionInstruction/GpsPermissionInstruction';
import {EventRegister} from 'react-native-event-listeners';
import useClearAuth from '../hooks/useClearAuth';
import SplashScreen from 'react-native-splash-screen';
import {useAppDispatch} from '../hooks/useDispatch';
import {SetUserLoggin} from '../redux/actions';
import toastService from '../services/toastService';
import useLanguage from '../hooks/useLanguage';

const Stack = createNativeStackNavigator();

export type AccountStatus =
  | 'approved'
  | 'under_review'
  | 'suspended'
  | 'rejected'
  | 'pending';
function AppNavigation() {
  const {updateRequired} = UseBootMeUp();
  const dispatch = useAppDispatch();
  const {checkLanguageHandler} = useLanguage();
  const [isSplash, setSplash] = useState(true);
  const [isAppLive, setiAppLive] = useState(AppState.currentState);
  const reducerData = useSelector((state: any) => state.userReducer);
  const isProfileCompleted = reducerData?.auth?.is_profile_completed;
  const accountStatus: AccountStatus = reducerData?.auth?.account_status;
  const getcurrentRideIsCompleted = reducerData?.currentRideIsCompleted;
  const hasGPSPermission = reducerData?.GpsPermission;
  const getLanguage = reducerData?.language;
  const manualRide = get(reducerData, 'manualRide', false);
  const auth = get(reducerData, 'auth', null);
  const onlineStatus = reducerData?.online;
  const currentRideStatus = get(reducerData, 'currentRideStatus', '');
  const appState = useRef(AppState.currentState);
  
  const {
    getManualRide,
    checkCurrentRideRequest,
    setManualRideStatus,
    updateActiveRideHandler,
    updateRideStatus,
  } = useRides();
  const {fcmData, setFcmData} = useFcmNotification();
  const {locationPermission, permissionAndgetMyCurrentLocation} =
    usePermissions();
  const {updateDriverCoords, setCurrentLocationHandler} = useLocation();
  const {clearAuthData} = useClearAuth();

  useEffect(() => {
    checkLanguageHandler();
  }, []);

  useEffect(() => {
    rideNavigationHandler();
  }, [fcmData, reducerData]);

  const rideNavigationHandler = () => {
    if (fcmData?.id == 'bid_accepted') {
      updateRideStatus('accepted');
      setFcmData(null);
    } else if (fcmData?.id == 'account_status_update') { 
      const status = fcmData?.status;  
      const authData = {
        ...reducerData?.auth,
        account_status: status,
      };

      toastService.shortToast('Your account is ' + status);
      dispatch(SetUserLoggin(authData));
      setFcmData(null);
    }
  };

  useEffect(() => {
    setTimeout(() => {
      SplashScreen.hide();
      setSplash(false);
    }, 1000);
  });

  useEffect(() => {
    const authClearEvent: any = EventRegister.addEventListener(
      'clearAuth',
      () => {
        // clearAuthData();
        clearAuthData();
        // logoutUserHandler();
      },
    );
    return () => {
      EventRegister.removeEventListener(authClearEvent);
    };
  }, []);


  useEffect(() => {    
    permissionAndgetMyCurrentLocation();
    if (onlineStatus && accountStatus == 'approved') {
      setCurrentLocationHandler();
    } else {
      if (ReactNativeForegroundService.is_task_running('SendCoord')) {
        ReactNativeForegroundService.remove_task('SendCoord');
      }
      return () => {
        ReactNativeForegroundService.stop();
      };
    }
  }, [
    locationPermission,
    onlineStatus,
    auth,
    updateRequired,
    getcurrentRideIsCompleted,
  ]);

  return (
    <NavigationContainer>
      {!isSplash && 
      <>
      {!hasGPSPermission && getLanguage ? (
        <Stack.Navigator>
          <Stack.Screen
            component={GpsPermissionInstruction}
            name="GpsPermissionInstruction"
            options={{headerShown: false}}
          />
        </Stack.Navigator>
      ) : (
        <>
          {reducerData?.auth ? (
            accountStatus == 'approved' ? (
              currentRideStatus || manualRide ? (
                <RideStackComp />
              ) : (
                <HomeStackComp />
              )
            ) : (
              <BoardingStackComp />
            )
          ) : (
            <AuthStackComp />
          )}
        </>
      )}
      </>
      }
      
    </NavigationContainer>
  );
}

export default AppNavigation;
