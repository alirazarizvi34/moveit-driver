import {
  View,
  Text,
  ScrollView,
  AppState,
  TouchableOpacity,
  Platform,
  PermissionsAndroid,
  ActivityIndicator,
  Image,
} from 'react-native';
import React, {useEffect, useState, useRef, useCallback} from 'react';
import getStyles from './styles';
import {useTranslation} from 'react-i18next';
import Header from '../../components/Header/Header';
import HomeCard from '../../components/HomeCard/HomeCard';
import HomeDetailCard from '../../components/HomeDetailCard/HomeDetailCard';
import {AppImages} from '../../constants/AppImages';
import {ColorConstants} from '../../constants/ColorConstants';
import DraggableFAB from '../../components/DraggableFAB/DraggableFAB';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {Switch} from 'react-native-switch';
import BookedMoves from '../../components/BookedMovesCard/BookedMoves';
import {useAppDispatch, useAppSelector} from '../../hooks/useDispatch';
import {get} from 'lodash';
import homeService from '../../services/homeService';
import {
  setOnline,
  setUserRidesInfo,
  setHasMoveRequest,
} from '../../redux/actions';
import useLocation from '../../hooks/useLocation';
import analytics from '@react-native-firebase/analytics';
import useFcmNotification from '../../hooks/useFcmNotification';
import useRides, {rideData} from '../../hooks/useRides';
import ReactNativeForegroundService from '@supersami/rn-foreground-service';
import useNetInfo from '../../hooks/useNetInfo';
import NoInternetModal from '../../components/NoInternetModal/NoInternetModal';
import Sound from 'react-native-sound';
import toastService from '../../services/toastService';
import {version} from '../../../package.json';
import ForceUpdateModal from '../../components/ForceUpdateModal/ForceUpdateModal';
import {useIsFocused} from '@react-navigation/native';
import usePermissions from '../../hooks/usePermissions';
import UseBootMeUp from '../../hooks/useBootMeUp';
import {AccountStatus} from '../../navigation/AppNavigation';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {AppConstants} from '../../constants/AppConstants';
import DocumentScanner from 'react-native-document-scanner-plugin';
import ImageResizer from '@bam.tech/react-native-image-resizer';
import useUpdateDocuments from '../../hooks/useUpdateDocuments';
interface Props {
  navigation: any;
}
export interface RideInfo {
  total_earning: number;
  total_rides: number;
}

export interface scanDocument {
  name: string;
  type: string;
  uri: string;
}

const Home: React.FC<Props> = ({navigation}) => {
  const {t, i18n} = useTranslation();
  const dispatch = useAppDispatch();
  const reducerData = useAppSelector(state => state.userReducer);
  const onlineStatus = reducerData?.online;
  const hasMoveRequest = reducerData?.hasMoveRequest;
  const {netInfo} = useNetInfo(navigation);
  const {updateDriverCoords} = useLocation();
  const {fcmData, setFcmData} = useFcmNotification();
  const {updateRequired} = UseBootMeUp();
  const {
    setManualRideStatus,
    updateActiveRideHandler,
    updateRideStatus,
    checkCurrentRideRequest,
    getManualRide,
  } = useRides();
  const {scanDocumentApiHandler, isLoading} = useUpdateDocuments();
  const {locationPermission} = usePermissions();
  const accountStatus: AccountStatus = reducerData?.auth?.account_status;
  const getcurrentRideIsCompleted = reducerData?.currentRideIsCompleted;
  const manualRideStatus = get(reducerData, 'manualRide', false);
  const totalRidesCount = get(reducerData, 'ridesInfo.total_rides', 0);
  const auth = get(reducerData, 'auth', null);
  const totalRidesEarnings = get(reducerData, 'ridesInfo.total_earning', 0);
  const bootMeUpData = reducerData?.bootmeUpData;
  const [isEnabled, setIsEnabled] = useState(true);
  const [ringtone, setRingtone] = useState<Sound | undefined>();
  const [isTriggerApi, setTriggerApi] = useState(false);

  const styles = getStyles(i18n.language);
  const isFocused = useIsFocused();
  const appState = useRef(AppState.currentState);
  useEffect(() => {
    // Load the sound file
    const soundObject = new Sound('ding.mp3', Sound.MAIN_BUNDLE, error => {
      if (error) {
        return;
      }
      if (soundObject) {
        setRingtone(soundObject);
      }
    });

    // Unload the sound file when the component unmounts
    return () => {
      if (ringtone) {
        ringtone.release();
      }
    };
  }, []);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextAppState => {
      if (
        appState.current.match(/inactive|background|active/) &&
        nextAppState === 'active'
      ) {
        if (onlineStatus && accountStatus == 'approved' && !isTriggerApi) {
          setTriggerApi(true);
          getManualRide();
          checkCurrentRideRequest();
        } else {
          setTriggerApi(false);
        }
      }
      appState.current = nextAppState;
    });

    if (!isFocused) {
      setTriggerApi(false);
      subscription.remove();
    } else {
      if (onlineStatus && accountStatus == 'approved' && !isTriggerApi) {
        setTriggerApi(true);
        getManualRide();
        checkCurrentRideRequest();
      } else {
        setTriggerApi(false);
      }
    }

    return () => {
      subscription.remove();
    };
  }, [
    isFocused,
    locationPermission,
    onlineStatus,
    auth,
    updateRequired,
    getcurrentRideIsCompleted,
  ]);

  useEffect(() => {
    if (manualRideStatus) {
      navigation.navigate('ManualRideRequest');
    }
  }, [manualRideStatus]);

  useEffect(() => {
    setIsEnabled(onlineStatus);
  }, [onlineStatus]);
  useEffect(() => {
    ridesInfoRequestHandler();
    // updateDriverCoords();
  }, []);

  useEffect(() => {
    if (fcmData) {
      rideNavigationHandler();
    }
  }, [fcmData]);

  const setOnlineStatus = (status: boolean) => {
    dispatch(setOnline(status));
  };
  const playSound = () => {
    if (ringtone) {
      ringtone.play(success => {
        if (success) {
          // console.log('Sound played successfully');
        } else {
          // console.log('Error playing sound');
        }
      });
    }
  };
  const rideNavigationHandler = () => {
    if (fcmData?.id == 'new_ride') {
      playSound();
      dispatch(setHasMoveRequest(true));
      setFcmData(null);
    } else if (fcmData?.id == 'manual_ride') {
      if (hasMoveRequest) {
        dispatch(setHasMoveRequest(false));
      }
      setManualRideStatus(true);
      setFcmData(null);
    } else if (fcmData.id == 'bid_accepted') {
      checkCurrentRideRequest();
      // updateRideStatus(true)
      // setFcmData(null);
    }
    // else if (fcmData?.id == "ride_cancelled") {
    //   setManualRideStatus(false)
    //   updateActiveRideHandler(null);
    //   updateRideStatus(false);
    // }
  };

  const setUserRideInfoHandler = (ridesInfo: RideInfo) => {
    dispatch(setUserRidesInfo(ridesInfo));
  };

  const ridesInfoRequestHandler = () => {
    homeService
      .ridesInfo()
      .then(res => {
        if (res?.data?.success) {
          setUserRideInfoHandler(res?.data?.data);
          if (res?.data?.data?.state) {
            const isOnline = res?.data?.data?.state;
            setOnlineStatus(isOnline == 'available' ? true : false);
          }
        }
      })
      .catch(err => {
        // console.log("this is err rides info request handler=========", err)
      });
  };

  const changeAvailablityHandler = (status: boolean) => {
    const apiData = {state: status ? 'available' : 'unavailable'};
    homeService
      .changeAvailablity(apiData)
      .then(res => {
        // console.log("This is response=======", res.data)
        // if (res?.data?.message) {
        //   toastService.shortToast(res?.data?.message)
        // }
      })
      .catch(err => {
        // console.log("This is err======", err)
      });
  };
  const toggleSwitch = () => {
    setOnlineStatus(!isEnabled);
    changeAvailablityHandler(!isEnabled);
    if (ReactNativeForegroundService.is_task_running('SendCoord')) {
      ReactNativeForegroundService.remove_task('SendCoord');
    }
    return ReactNativeForegroundService.stop();
  };

  const onMoveRquestsPressHandler = async () => {
    await analytics().logEvent('riderequestView');
    navigation.navigate('MoveRequests');
  };

  const scanDocumentHandler = async () => {
    if (
      Platform.OS === 'android' &&
      (await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
      )) !== PermissionsAndroid.RESULTS.GRANTED
    ) {
      toastService.shortToast(
        'User must grant camera permissions to use document scanner.',
      );
      return;
    }

    const {scannedImages} = await DocumentScanner.scanDocument({
      croppedImageQuality: 1.0,
      maxNumDocuments: undefined,
    });

    if (scannedImages && scannedImages.length > 0) {
      const compressionPromises = scannedImages.map(path =>
        compressImage(path),
      );
      const compressedImages = await Promise.all(compressionPromises);
      const scanDocuments = new FormData();
      compressedImages.forEach(image => {
        scanDocuments.append('scanned_documents[]', {
          uri: image?.uri,
          type: image?.type,
          name: image?.name,
        });
      });
      scanDocumentApiHandler(scanDocuments);
    }
  };

  const compressImage = async (imageUri: any) => {
    try {
      const resizedImage = await ImageResizer.createResizedImage(
        imageUri,
        800, // new width
        1000, // new height
        'JPEG',
        100, // quality
      );
      if (resizedImage) {
        const compressedImage = {
          uri: resizedImage.uri,
          name: imageUri.split('/').pop(), // Extract the name from the original URI
          type: 'image/jpeg',
        };
        return compressedImage;
      }
    } catch (error) {
      // console.error(error);
    }
  };

  return (
    <GestureHandlerRootView style={styles.container}>
      <View style={styles.container}>
        <Header home navigation={navigation} />
        {bootMeUpData &&
          bootMeUpData?.force_update &&
          bootMeUpData?.app_version != version && (
            <ForceUpdateModal
              visible={true}
              currentVersion={version}
              updatedVersion={bootMeUpData?.app_version}
            />
          )}
        <DraggableFAB />
        <ScrollView>
          <View style={styles.innerContainer}>
            <View style={styles.activeRideContainer}>
              <HomeCard
                title={t('moveRequest')}
                subTitle={t('activeRidesDescription')}
                onPress={onMoveRquestsPressHandler}
              />
            </View>
            {/* <View style={styles.bookedMovesContainer}> */}
            {/* <BookedMoves bookedMoves={0} /> */}
            {/* </View> */}

            <View style={styles.detailCards}>
              <HomeDetailCard
                valueLabel="PKR"
                icon={AppImages.money}
                title={t('myEarnings')}
                onPress={() => navigation.navigate('MyEarnings')}
                value={totalRidesEarnings}
              />
              <HomeDetailCard
                onPress={() => navigation.navigate('MyMoves')}
                valueLabel={t('total')}
                icon={AppImages.loadedTruck}
                title={t('myRides')}
                value={totalRidesCount}
              />
            </View>
            <View style={styles.switchContainer}>
              <Switch
                value={isEnabled}
                onValueChange={toggleSwitch}
                disabled={false}
                activeText={t('online')}
                inActiveText={t('offline')}
                inactiveTextStyle={styles.switchText}
                circleSize={22}
                barHeight={28}
                activeTextStyle={styles.switchText}
                circleBorderWidth={0}
                circleActiveColor={ColorConstants.secondaryYellow}
                circleInActiveColor={ColorConstants.lightGrey}
                backgroundActive={ColorConstants.primaryPurple}
                backgroundInactive={ColorConstants.grey}
                switchWidthMultiplier={4.5}
              />
            </View>
           
            <TouchableOpacity
            disabled={isLoading ? true : false}
              onPress={scanDocumentHandler}
              activeOpacity={AppConstants.activeOpacity}
              style={styles.documentScannerView}>
              {isLoading ? (
                <View
                  style={styles.loaderView}>
                  <ActivityIndicator size={40} color={ColorConstants.primaryPurple} />
                </View>
              ) : (
                <Image
                  resizeMode="contain"
                  style={styles.documentScannerImage}
                  source={AppImages.documentScan}
                />
              )}
            </TouchableOpacity>
            {isLoading &&
            <Text style={styles.loaderText}>Documents uploading...</Text>
           }
          </View>
        </ScrollView>
      </View>
      {!netInfo && <NoInternetModal visible={true} />}
    </GestureHandlerRootView>
  );
};

export default Home;
