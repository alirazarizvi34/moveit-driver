import {View, Text, ScrollView, Image, Pressable} from 'react-native';
import React, {memo, useState} from 'react';
import getStyles from './styles';
import {useTranslation} from 'react-i18next';
import Header from '../../components/Header/Header';
import ImagesRowThumb from '../../components/ImagesListThumb/ImagesListThumb';
import Pill from '../../components/Pill/Pill';
import MediaSliderModal from '../../components/MediaSliderModal/MediaSliderModal';
import MarkerRow from '../../components/MarkerRow/MarkerRow';
import useRides, {rideData} from '../../hooks/useRides';
import toastService from '../../services/toastService';
import BiddingModal from '../../components/BiddingModal/BiddingModal';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import { useAppSelector } from '../../hooks/useDispatch';
import analytics from '@react-native-firebase/analytics';
interface Props {
  navigation: any;
  route: {
    params: rideData;
  };
}

const RequestDetails: React.FC<Props> = ({navigation, route}) => {
  const {i18n, t} = useTranslation();
  const {about_ride, customer_details, markers, media_files, id} =
    route?.params;
  const {
    acceptRideRequestHandler,
    rejectRideRequestHandler,
    sendBidRequestHandler,
    setDriverRidesListHandler,
    isLoading,
  } = useRides();
  const reducerData = useAppSelector(state => state.userReducer);
  const getRidesList:rideData[] = reducerData?.ridesList;
  const styles = getStyles(i18n.language);
  const [showMediaSlider, setShowMediaSlider] = useState(false);
  const [showBiddingModal, setShowBiddingModal] = useState(false);

  const onImagePressHandler = () => {
    setShowMediaSlider(true);
  };

  const onAcceptRidePressHandler = () => {
    acceptRideRequestHandler(id)
      .then(async res => {
        await analytics().logEvent('riderequestAccept');
        navigation.navigate('StartRide');
      })
      .catch(err => {
        if(err?.response?.status == 404){
          const remainingRides = getRidesList.filter((res) => res?.id != id);
          setDriverRidesListHandler(remainingRides);
          navigation.navigate('MoveRequests');
        }
        if (err?.response?.data?.message) {
          toastService.shortToast(err?.response?.data?.message);
        }
      });
  };

  const onRejectPressHandler = () => {
    const rides = [...getRidesList];
    const remainingRides = getRidesList.filter((res) => res?.id != id);
    setDriverRidesListHandler(remainingRides);

    rejectRideRequestHandler(id)
      .then(async res => {
        await analytics().logEvent('riderequestIgnore');
        navigation.navigate('MoveRequests');
      })
      .catch(err => {
        setDriverRidesListHandler(rides);
        if (err?.response?.data?.message) {
          toastService.shortToast(err?.response?.data?.message);
        }
      });
  };

  const onBidPressHandler = async () => {
    await analytics().logEvent('riderequestBid');
    setShowBiddingModal(true);
  };

  const onSendBidRequestHandler = (id: number, amount: string) => {
    sendBidRequestHandler(id, parseInt(amount))
      .then(async (res: any) => {
        await analytics().logEvent('bidSendoffer');
        about_ride.driver_bidded_amount = parseInt(amount);
        about_ride.has_bidded = 1;
        setShowBiddingModal(false);
      })
      .catch(err => {
        if(err?.response?.status == 404){
          const remainingRides = getRidesList.filter((res) => res?.id != id);
          setDriverRidesListHandler(remainingRides);
          setShowBiddingModal(false);
          navigation.navigate('MoveRequests');
        }
        if (err?.response?.data?.message) {
          toastService.shortToast(err?.response?.data?.message);
        }
      });
  };

  return (
    <GestureHandlerRootView style={styles.container}>
      <Header customerCareBtn navigation={navigation} title={t('requestDetail')} />
      <MediaSliderModal
        visible={showMediaSlider}
        onRequestClose={() => setShowMediaSlider(false)}
        mediaList={media_files}
      />

      {showBiddingModal && (
        <BiddingModal
          loadingState={isLoading}
          onSendRequestHandler={onSendBidRequestHandler}
          currentRide={route?.params}
          title={t('yourOffer')}
          visible={showBiddingModal}
          onClose={() => setShowBiddingModal(false)}
        />
      )}

      <ScrollView>
        <View style={styles.innerContainer}>
          <View style={styles.topContainer}>
            <View style={styles.nameContainer}>
              <Text style={styles.nameLabel}>{t('customerName')}:</Text>
              <Text style={styles.nameValue}>{customer_details.name}</Text>
            </View>
            <View>
              <Text style={styles.offerLabel}>{t('offer')}:</Text>
              <Text style={styles.offerValue}>PKR {about_ride?.is_bid_allowed
                  ? about_ride?.bidding_amount
                  : about_ride?.est_fare}</Text>
            </View>
          </View>
          <View style={styles.loadingUnLoadingContainer}>
            <View>
              <Text style={styles.loadingLabel}>{t('loadingUnloading')}</Text>
              {about_ride.is_labour_required == 1 ? (
                <Text style={styles.loadingValue}>
                  Yes <Text style={styles.extraText}>**Rs {about_ride?.labour_amount} {t('extra')}**</Text>
                </Text>
              ) : (
                <Text style={styles.loadingValue}>No</Text>
              )}
            </View>
            <Pressable
              onPress={onImagePressHandler}
              style={styles.thumbContainer}>
              <Text style={styles.viewItemText}>{t('viewItems')}</Text>
              <ImagesRowThumb mediaList={media_files} />
            </Pressable>
          </View>
          <View style={styles.markerContainer}>
            {markers.map((marker, index) => (
              <MarkerRow marker={marker} key={index} index={index} />
            ))}
          </View>
        </View>
        <View style={styles.buttonContainer}>
          {about_ride.has_bidded == 1 ? (
            <View style={styles.bidSentBtn}>
              <Text style={styles.bidText}>
                {t('bidSent') + ': PKR ' + about_ride.driver_bidded_amount}
              </Text>
            </View>
          ) : (
            <>
              <Pill
                onPress={onRejectPressHandler}
                text={t('ignore')}
                type="outline"
              />
              <Pill
                onPress={onAcceptRidePressHandler}
                text={t('accept')}
                type="yellow"
              />
              <Pill
                disabled={about_ride?.is_bid_allowed ? false : true}
                onPress={onBidPressHandler}
                text={t('bidNow')}
                type="purple"
              />
            </>
          )}
        </View>
      </ScrollView>
    </GestureHandlerRootView>
  );
};

export default memo(RequestDetails);
