import React, { useEffect, useState, useContext } from 'react';
import { ActivityIndicator, Text, View, FlatList } from 'react-native';
import { useTranslation } from 'react-i18next';
import TripCard from '../../components/MoveCard/MoveCard';
import getStyles from './styles';
import Header from '../../components/Header/Header';
import { AppConstants } from '../../constants/AppConstants';
import { get } from 'lodash';
import { useAppSelector } from '../../hooks/useDispatch';
import useRides, { myRides, rideData } from '../../hooks/useRides';
import { ColorConstants } from '../../constants/ColorConstants';
import { Marker } from '../../hooks/useLocation';
import useNetInfo from '../../hooks/useNetInfo';
import NoInternetModal from '../../components/NoInternetModal/NoInternetModal';
import useDateTimeManager from '../../hooks/useDateTimeManager';

interface Props {
  navigation: any;
}

const Moving = ({ navigation }: Props) => {
  const { t, i18n } = useTranslation();
  let stopFetchMore = true;

  const {
    getMyRidesRequestHandler,
    isLoading,
    setIsLoading,
    // stopFetchMore,
    setStopFetchMore,
  } = useRides();
  const { netInfo } = useNetInfo(navigation);
  const { convertToLocal } = useDateTimeManager();
  const reducerData = useAppSelector(state => state.userReducer);
  const myRides: myRides[] = get(reducerData, 'rides', []);

  const styles = getStyles(i18n.language);

  useEffect(() => {
    if (netInfo) {
      getMyRidesRequestHandler();
    }
  }, [netInfo]);
  const dropOffHandler = (markers: Marker[]) => {
    try {
      if (markers.length > 0) {
        const currentDropOff = markers.findIndex(marker => marker.type == 'd');
        if (currentDropOff !== -1) {
          return markers[currentDropOff].title;
        } else {
          return '';
        }
      } else {
        return '';
      }
    } catch (err) {
      // console.log("this is err at droppoff handler")
    }
  };
  const pickupHandler = (markers: Marker[]) => {
    try {
      if (markers.length > 0) {
        const currentDropOff = markers.findIndex(val => val.type == 'p');
        if (currentDropOff !== -1) {
          return markers[currentDropOff].title;
        } else {
          return '';
        }
      } else {
        return '';
      }
    } catch (err) {
      // console.log("this is error at pickup", err)
    }
  };

  const dropOffCountHandler = (marker: Marker[]) => {
    let currentCount = 0;
    if (marker?.length > 0) {
      for (let index = 0; index < marker?.length; index++) {
        const element = marker[index];
        if (element.type == 'd') {
          currentCount = +1;
        }
      }
    }

    return currentCount;
  };

  const ListFooterComponent = () => (
    <View style={{ flex: 1, backgroundColor: ColorConstants.white }}>
      <Text
        style={{
          fontSize: 16,
          fontWeight: 'bold',
          textAlign: 'center',
          padding: 5,
        }}>
        <ActivityIndicator size={40} color={ColorConstants.primaryPurple} />
      </Text>
    </View>
  );

  const onEndReachedHandler = () => {
    // if (Array.isArray(myRides && myRides.length <=1)) {
      return !isLoading && getMyRidesRequestHandler()
    // }
  };
  const listFooterComponentHandler = () => {
    return (!isLoading&&!stopFetchMore) ? <ListFooterComponent /> : <></>
  }
  
  return (
    <View style={styles.container}>
      <Header navigation={navigation} title={t('myMoves')} />
      <View style={styles.innerContainer}>
        <FlatList
          data={myRides}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={listFooterComponentHandler}
          // onScrollBeginDrag={() => setIsLoading(false)}
          onScrollBeginDrag={() => setStopFetchMore(false)}
          onEndReached={onEndReachedHandler}
          // keyExtractor={value => valueid}
          renderItem={({ item, index }) => {
            return (
              <TripCard
                //   discount={item?.discounted_amount}
                discount={''}
                dropOff={dropOffHandler(item?.markers)?.toString() ?? ''}
                dropOffCount={dropOffCountHandler(item?.markers)}
                moveDate={convertToLocal(item?.ride_date + ' ' + item?.ride_time, "only_date")}
                onPress={() =>
                  navigation.navigate('MoveDetails', { params: item })
                }
                pickup={pickupHandler(item?.markers)?.toString() ?? ''}
                cardType={'moving'}
                status={item.status}
                //   totalDistance={item.}
                totalPrice={parseFloat(item?.invoice?.earned_fare.toFixed(2))}
                type={`${item?.rating.toString()}/5`}
                totalDistance={item?.mean_km?.toString()}
                key={index}
              />
            );
          }}
          onEndReachedThreshold={0.5}
        />
      </View>
      {!netInfo && <NoInternetModal visible={true} />}
    </View>
  );
};
export default Moving;

// 484
