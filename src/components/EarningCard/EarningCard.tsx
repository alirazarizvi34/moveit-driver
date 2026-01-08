import {View, Text, TouchableOpacity} from 'react-native';
import React, { memo } from 'react';
import getStyles from './styles';
import {useTranslation} from 'react-i18next';
import {AppConstants} from '../../constants/AppConstants';
import useDateTimeManager from '../../hooks/useDateTimeManager';

export type cardData = {
  total_amount: string;
  ride_count: string;
  sub_amount: string;
  commision: string;
  created_at: string;
  rideData: any;
  date: string;
  time: string
};

interface Props {
  cardData: cardData;
  mini?: boolean;
  onPress: (data: cardData) => void;
}
const EarningCard: React.FC<Props> = ({cardData, onPress, mini}) => {
  const {t, i18n} = useTranslation();
  const { convertToLocal } = useDateTimeManager();
  const {total_amount, created_at, commision, sub_amount, ride_count,date,time} =
    cardData;
  const styles = getStyles(i18n.language);

  return (
    <TouchableOpacity
      onPress={() => onPress(cardData)}
      disabled
      activeOpacity={AppConstants.activeOpacity}
      style={styles.container}>
      {!mini ? (
        <View style={styles.topContainer}>
          <View>
            <Text style={styles.labelOne}>{t('amountRecieved')}:</Text>
            <Text style={styles.valueOne}>PKR {parseFloat(total_amount).toFixed(2)}</Text>
          </View>
          <View>
            <Text style={styles.labelTwo}>{t('totalMoves')}:</Text>
            <Text style={styles.valueTwo}>{ride_count}</Text>
          </View>
        </View>
      ) : (
        <View style={styles.topContainer}>
          <Text style={styles.labelOne}>{t('amountRecieved')}:</Text>
          <Text style={styles.valueOne}>PKR {parseFloat(total_amount).toFixed(2)}</Text>
        </View>
      )}
      <View style={styles.bottomContainer}>
        <View>
          <Text style={styles.labelOne}>{t('myEarnings')}:</Text>
          <Text style={styles.valueOne}>PKR {parseFloat(sub_amount).toFixed(2)}</Text>
        </View>
        <View>
          <Text style={styles.labelTwo}>{t('moveitShare')}:</Text>
          <Text style={styles.valueTwo}>PKR {commision}</Text>
        </View>
      </View>
      {!mini && (
        <View style={styles.dateContainer}>
          <Text style={styles.dateText}>
            {t('moveDate')}: {convertToLocal(date + ' ' + time, "only_date")}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default memo(EarningCard)
