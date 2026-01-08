import {View, Text, ScrollView, Pressable} from 'react-native';
import React, {memo, useEffect, useState} from 'react';
import getStyles from './styles';
import {useTranslation} from 'react-i18next';
import Header from '../../components/Header/Header';
import ImagesRowThumb from '../../components/ImagesListThumb/ImagesListThumb';
import Pill from '../../components/Pill/Pill';
import MediaSliderModal from '../../components/MediaSliderModal/MediaSliderModal';
import MarkerRow from '../../components/MarkerRow/MarkerRow';
import {get} from 'lodash';
import {useAppSelector} from '../../hooks/useDispatch';
import {Marker} from '../../hooks/useLocation';
import useRides, {rideData} from '../../hooks/useRides';
import toastService from '../../services/toastService';
import analytics from '@react-native-firebase/analytics';
interface Props {
  navigation: any;
}

const ManualRideRequest: React.FC<Props> = ({navigation}) => {
  const {i18n, t} = useTranslation();
  const styles = getStyles(i18n.language);
  const reducerData = useAppSelector(state => state.userReducer);
  const getRidesList: rideData[] = reducerData?.ridesList;
  const {
    rejectRideRequestHandler,
    acceptRideRequestHandler,
    getManualRide,
    setDriverRidesListHandler,
  } = useRides();
  const manualRideData = get(reducerData, 'manualRideData', null);
  const [showMediaSlider, setShowMediaSlider] = useState(false);

  useEffect(() => {
    getManualRide();
  }, []);

  const onImagePressHandler = () => {
    setShowMediaSlider(true);
  };

  const onRejectPressHandler = () => {
    rejectRideRequestHandler(manualRideData?.id).then(async () => {
      const remainingRides = getRidesList.filter(
        res => res?.id != manualRideData?.id,
      );
      setDriverRidesListHandler(remainingRides);
      navigation.replace('Home');
      await analytics().logEvent('riderequestIgnore');
    });
  };

  const onAcceptPressRequestHandler = () => {
    acceptRideRequestHandler(manualRideData?.id)
      .then(async (res: any) => {
        if (res?.data?.success) {
          await analytics().logEvent('riderequestAccept');
          navigation.replace('StartRide');
        }
      })
      .catch(err => {
        if (err?.response?.data?.message) {
          toastService.shortToast(err?.response?.data?.message);
        }
      });
  };

  return (
    <View style={styles.container}>
      <Header navigation={navigation} title={t('assignedRide')} />
      <MediaSliderModal
        visible={showMediaSlider}
        onRequestClose={() => setShowMediaSlider(false)}
        mediaList={manualRideData?.media_files}
      />
      <ScrollView>
        <View style={styles.innerContainer}>
          <View style={styles.topContainer}>
            <View style={styles.nameContainer}>
              <Text style={styles.nameLabel}>{t('customerName')}</Text>
              <Text style={styles.nameValue}>
                {manualRideData?.customer_details.name}
              </Text>
            </View>
            <View>
              <Text style={styles.offerLabel}>{t('offer')}</Text>
              <Text style={styles.offerValue}>
                PKR {manualRideData?.about_ride.est_fare}
              </Text>
            </View>
          </View>
          <View style={styles.loadingUnLoadingContainer}>
            <View>
              <Text style={styles.loadingLabel}>{t('loadingUnloading')}</Text>
              {manualRideData?.about_ride.is_labour_required == 1 ? (
                <Text style={styles.loadingValue}>
                  Yes{' '}
                  <Text style={styles.extraText}>
                    **Rs {manualRideData?.about_ride?.labour_amount} extra**
                  </Text>
                </Text>
              ) : (
                <Text style={styles.loadingValue}>No</Text>
              )}
            </View>
            <Pressable
              onPress={onImagePressHandler}
              style={styles.thumbContainer}>
              <Text style={styles.viewItemText}>{t('viewItems')}</Text>
              <ImagesRowThumb mediaList={manualRideData?.media_files} />
            </Pressable>
          </View>
          <View style={styles.markerContainer}>
            {manualRideData?.markers.map((marker: Marker, index: number) => (
              <MarkerRow marker={marker} key={index} index={index} />
            ))}
          </View>
        </View>
        <View style={styles.buttonContainer}>
          <Pill
            onPress={onRejectPressHandler}
            text={t('ignore')}
            type="outline"
          />
          <Pill
            onPress={onAcceptPressRequestHandler}
            text={t('accept')}
            type="yellow"
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default memo(ManualRideRequest);
