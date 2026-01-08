import { View, Text, TouchableOpacity } from 'react-native';
import React, { memo } from 'react';
import { useTranslation } from 'react-i18next';

import { getStyles } from './styles';

import { AppConstants } from '../../constants/AppConstants';

interface moveCardProps {
  discount: string;
  pickup: string;
  totalDistance: string;
  status: string;
  cardType: string;
  type: string;
  onPress: () => void;
  totalPrice: number;
  dropOff: string;
  dropOffCount: number;
  moveDate: string;
}
const MoveCard: React.FC<moveCardProps> = ({
  discount,
  pickup,
  totalDistance,
  status,
  cardType,
  type,
  onPress,
  totalPrice,
  dropOff,
  dropOffCount,
  moveDate,
}) => {
  const { i18n, t } = useTranslation();
  const styles = getStyles(i18n.language);

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={AppConstants.activeOpacity}
      style={styles.mainContainer}
      >
        <View style={styles.container}>
      <View style={styles.textContainer}>
        <View style={[styles.textOuterContainer]}>
          <View style={styles.textInnerContainer}>
            <Text style={styles.label}>{t('rating')}:</Text>
            <Text style={styles.value}>{type ? type : '-'}</Text>
          </View>
          <View style={styles.textInnerContainer}>
            <Text style={styles.label}>{t('totalDistance')}:</Text>
            <Text style={styles.value}>{`${totalDistance} km` ?? '-'}</Text>
          </View>
        </View>
        <View style={[styles.textOuterContainer, styles.sideContainerMargin]}>
          <View style={styles.textInnerContainer}>
            <Text style={styles.label}>{t('status')}:</Text>
            <Text style={styles.value}> {status ?? '-'} </Text>
          </View>

          <View style={styles.textInnerContainer}>
            <Text style={styles.label}>{t('earned')}:</Text>
            <Text style={[styles.value, { textTransform: 'uppercase' }]}>
              {totalPrice ? 'PKR' : ''}{' '}
              {totalPrice ? totalPrice.toLocaleString() : '-'}
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.addressContainer}>
        <View style={styles.pickupContainer}>
          <Text style={styles.addressHeading}>{t('pickup')}:</Text>
          <Text style={styles.addressValue}>{pickup ?? '-'}</Text>
        </View>
        <View style={styles.dropOffContainer}>
          <Text style={styles.addressHeading}>
            {t('dropOff')}{' '}
            {dropOffCount > 1 && (
              <Text style={styles.multipleLabel}>(Multiple)</Text>
            )}
            :
          </Text>
          <Text style={styles.addressValue}>{dropOff ?? '-'}</Text>
        </View>
      </View>
      <View style={styles.dateContainer}>
        <Text style={styles.rideDateText}>
          {t('moveDate')}: {moveDate ?? '-'}
        </Text>
      </View>
      </View>
    </TouchableOpacity>
  );
};

export default memo(MoveCard)
