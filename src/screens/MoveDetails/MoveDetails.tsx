import React from 'react';
import { View, Text, SafeAreaView, ScrollView, Image } from 'react-native';
import { useTranslation } from 'react-i18next';

import { markerType } from './types';
import getStyles from './styles';
import Header from '../../components/Header/Header';
import DropPinCount from '../../components/DropPinCount/DropPinCount';
import { AppImages } from '../../constants/AppImages';
import MarkerRow from '../../components/MarkerRow/MarkerRow';
import { myRides } from '../../hooks/useRides';
import useDateTimeManager from '../../hooks/useDateTimeManager';

interface Props {
  navigation: any;
  route: {
    params: {
      params: myRides;
    };
  };
}

const MoveDetails: React.FC<Props> = ({ navigation, route }) => {
  const { i18n, t } = useTranslation();
  const { convertToLocal } = useDateTimeManager();
  const { params } = route?.params;
  const styles = getStyles(i18n.language);
  const markers: markerType[] = params?.markers;

  return (
    <SafeAreaView style={styles.container}>
      <Header title={t('moveDetails')} navigation={navigation} />
      <View style={styles.innerContainer}>
        <View style={styles.topBar}>
          <Text style={styles.topBarLabel}>
            {t('moveDate')}:{' '}
            <Text style={styles.topbarValue}>{convertToLocal(params?.ride_date + ' ' + params?.ride_time)}</Text>{' '}
          </Text>
        </View>
        <ScrollView>
          <View style={styles.detailsContainer}>
            <View style={styles.detailsInnerContainer}>
              <Text style={styles.detailsLabel}>{t('rating')}:</Text>
              <Text style={styles.detailsValue}>{params.rating}/5</Text>
            </View>
            <View style={styles.detailsInnerContainer}>
              <Text style={styles.detailsLabel}>{t('totalDistance')}:</Text>
              <Text style={styles.detailsValue}>
                {params.mean_km} km
              </Text>
            </View>
            <View style={styles.detailsInnerContainer}>
              <Text style={styles.detailsLabel}>{t('loadingCharges')}:</Text>
              <Text style={[styles.detailsValue, styles.detailsCapital]}>
                PKR {params?.invoice?.labour_amount}
              </Text>
            </View>
            <View style={styles.detailsInnerContainer}>
              <Text style={styles.detailsLabel}>{t('moveitShare')}:</Text>
              <Text style={styles.detailsValue}>PKR {params.invoice.moveit_share}</Text>
            </View>
            <View style={styles.detailsInnerContainer}>
              <Text style={styles.detailsLabel}>{t('tax')}:</Text>
              <Text style={styles.detailsValue}>PKR {params.invoice.tax}</Text>
            </View>
            <View style={styles.detailsInnerContainer}>
              <Text style={styles.detailsLabel}>{t('earned')}:</Text>
              <Text style={styles.detailsValue}>PKR {params.invoice.earned_fare.toFixed(2)}</Text>
            </View>
            <View style={styles.detailsInnerContainer}>
              <Text style={styles.detailsLabel}>{t('subtotal')}:</Text>
              <Text style={styles.detailsValue}>PKR {params.invoice.subtotal.toFixed(2)}</Text>
            </View>
            <View style={styles.detailsInnerContainer}>
              <Text style={styles.totalText}>{t('totalFare')}:</Text>
              <Text style={[styles.totalValue, styles.detailsCapital]}>
                PKR {params?.invoice?.total_amount.toFixed(2)}
              </Text>
            </View>
          </View>
          <View style={styles.lineBreak} />

          <View style={styles.addressContainer}>
            {markers.map((marker, index) => <MarkerRow key={index} marker={marker} index={index} />)}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default MoveDetails;
