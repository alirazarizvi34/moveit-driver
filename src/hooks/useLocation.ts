import ReactNativeForegroundService from '@supersami/rn-foreground-service';
import {useState} from 'react';
import Geolocation from 'react-native-geolocation-service';
import {setCoords, setGpsCoords} from '../redux/actions';
import LocationService from '../services/locationService';
import toastService from '../services/toastService';
import {useAppDispatch, useAppSelector} from './useDispatch';
import usePermissions from './usePermissions';

type GeolocationPosition = {
  coords: {
    latitude: number;
    longitude: number;
    // Add other properties if necessary
  };
};
export interface Marker {
  city: string;
  lat: number;
  lon: number;
  map_type: string;
  neighborhood: string;
  state: string;
  title: string;
  type: 'p' | 'd';
}
export interface DriverCoords {
  ride_id?: string;
  vehicle_id: string;
  coordinates: Coordinates;
}
export interface Coordinates {
  lt: number;
  lg: number;
}
const useLocation = () => {
  const {locationPermission, permissionAndgetMyCurrentLocation} =
    usePermissions();
  const dispatch = useAppDispatch();
  const reducerData = useAppSelector(state => state.userReducer);
  const onlineStatus = reducerData?.online;
  const vehicleId = reducerData?.auth?.vehicle_details?.vehicle_id; 

  const setUserCoordinates = (coords: Coordinates) => {
    dispatch(setCoords(coords));
  };

  const updateGpsCoordinates = (coords: Coordinates) =>
    dispatch(setGpsCoords(coords));

    const stopSendCoordTask = () => {
      if (ReactNativeForegroundService.is_task_running('SendCoord')) {
        ReactNativeForegroundService.remove_task('SendCoord');
      }
      return ReactNativeForegroundService.stop();
    }

  const setCurrentLocationHandler = async () => {    
    if (ReactNativeForegroundService.is_task_running('SendCoord')) return;
    let lt = 0;
    let lg = 0;
    ReactNativeForegroundService.add_task(
      () => {
        if (onlineStatus) {
          let latitude;
          let longitude;
          Geolocation.getCurrentPosition(
            position => {
              latitude = position?.coords?.latitude;
              longitude = position?.coords?.longitude;
              lt = position?.coords?.latitude;
              lg = position?.coords?.longitude;
              let coords = {lt: latitude, lg: longitude};
              setUserCoordinates(coords);
              updateGpsCoordinates(coords);
              updateDriverCoords(latitude, longitude);
            },
            error => {
              if (
                error?.code == 3 ||
                error?.message == 'Location request timed out.'
              ) {
                toastService.shortToast('Location permission is incorrect');
              } else if (error?.code == 1) {
                permissionAndgetMyCurrentLocation();
              }
            },
            {enableHighAccuracy: true, timeout: 15000, maximumAge: 0},
          );
        }
      },
      {
        delay: 30000,
        onLoop: true,
        taskId: 'SendCoord',
        onError: e => console.log(`Error logging:`, e),
      },
    );
    ReactNativeForegroundService.start({
      id: 1,
      title: 'Location tracking is enabled',
      message: `Your location is tracked to allocate rides`,
      vibration: false,
      visibility: 'public',
      icon: 'ic_launcher',
      importance: 'max',
      number: String(1),
      button: false,
      buttonText: 'Checking why are you repeating your self',
    });
  };

  // currently it is using
  const updateDriverCoords = (latitude: number, longitude: number) => {
    if (latitude && longitude) {
      
      if (locationPermission !== 'granted') {
        permissionAndgetMyCurrentLocation();
      }
      const coordsData = {
        coordinates: {latitude, longitude},
        vehicle_id: vehicleId,
      };
      LocationService.updateDriverCoordinates(coordsData)
        .then(res => {
          // console.log('this is res==========', res);
        })
        .catch(err => {
          toastService.shortToast(err?.response?.data?.message);
        });
      // });
    }
  };

  const rideAcceptUpdateDriverCoords = async () => {
      Geolocation.getCurrentPosition(
        (position) => {
          const latitude = position?.coords?.latitude;
          const longitude = position?.coords?.longitude;
          if (latitude && longitude) {
            const coordsData = {
              coordinates: {latitude, longitude},
              vehicle_id: vehicleId,
            };
            LocationService.updateDriverCoordinates(coordsData)
            .then(res => {
            })
            .catch(err => {
              toastService.shortToast(err?.response?.data?.message);
            });
          }
        },
        (error) => {
          if (locationPermission !== 'granted') {
            permissionAndgetMyCurrentLocation();
          }
          if (
            error?.code == 3 ||
            error?.message == 'Location request timed out.'
          ) {
            toastService.shortToast('Location permission is incorrect');
          } else {
            toastService.shortToast(error?.message);
          }
        },
        {enableHighAccuracy: true, timeout: 20000, maximumAge: 1000},
      );
  };


  return {setCurrentLocationHandler, updateDriverCoords, rideAcceptUpdateDriverCoords, stopSendCoordTask};
};

export default useLocation;
