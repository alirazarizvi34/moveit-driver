import { useState } from "react";
import { useTranslation } from "react-i18next";
import { PermissionsAndroid, Platform } from "react-native";
import Geolocation from 'react-native-geolocation-service';
import { useAppDispatch } from "./useDispatch";
import {GpsLocationPermission} from '../redux/actions';

const usePermissions = () => {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const [locationPermission, setLocationPermission] = useState<"granted" | "declined" | "">("")

    const permissionAndgetMyCurrentLocation = async () => {
        if (Platform.OS === 'ios') {
            const auth = await Geolocation.requestAuthorization('whenInUse');
            if (auth === 'granted') {
                // setCurrentLocationHandler();
                dispatch(GpsLocationPermission(true));
                setLocationPermission("granted")
            }
            return;
        }
        let granted: boolean | string = await PermissionsAndroid.check(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );
        if (granted) {
            dispatch(GpsLocationPermission(true));
            setLocationPermission("granted")
        } else {
            granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                {
                    title: t("locationPermissionTitle"),
                    message: t("locationPermissionDescription"),
                    buttonPositive: ""
                },
            );
            if (granted === PermissionsAndroid.RESULTS.GRANTED) {
                dispatch(GpsLocationPermission(true));
                // setCurrentLocationHandler();
            } else {
                dispatch(GpsLocationPermission(false));
                setLocationPermission("declined")
                // toastService.shortToast('Geolocation permission is denied');Z
            }
        }
    };
    return { permissionAndgetMyCurrentLocation, locationPermission }
}

export default usePermissions