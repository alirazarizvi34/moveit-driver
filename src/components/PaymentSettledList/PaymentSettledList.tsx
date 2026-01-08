import {View, Text, Image, TouchableOpacity} from 'react-native';
import React, { memo } from 'react';
import getStyles from './styles';
import {AppImages} from '../../constants/AppImages';
import {AppConstants} from '../../constants/AppConstants';
import {useTranslation} from 'react-i18next';

interface Props {
  type: string;
  amount: string;
  onPress: (image: string) => void;
  date: string;
}

const PaymentSettledList: React.FC<Props> = ({amount, date, type, onPress}) => {
  const {t, i18n} = useTranslation();
  const styles = getStyles(i18n.language, type);

  const typeHandler = () => {
    switch (type) {
      case 'reward':
        return (
          <React.Fragment>
            <Image
              resizeMode="contain"
              source={AppImages.star}
              style={styles.rewardIcon}
            />
            <Text style={styles.rewardText}>{t('reward')} </Text>
          </React.Fragment>
        );

      case 'topup':
        return <Text style={styles.rewardText}>{t('topup')}</Text>;

      case 'reciept':
        return <Text style={styles.rewardText}>{t('bankReciept')}</Text>;

      case 'deduction':
        return <Text style={styles.rewardText}>{t('deduction')}</Text>;

      default:
        break;
    }
  };
  return (
    <View style={styles.container}>
      <View style={styles.dateContainer}>
        <Text style={styles.dateText}>{date}</Text>
        <View style={styles.rewardContainer}>{typeHandler()}</View>
      </View>
      <View style={styles.valueContainer}>
        <Text style={styles.value}>
          {type == 'deduction' ? '-' : '+'} PKR {amount}
        </Text>
        {type == 'reciept' && (
          <TouchableOpacity
            onPress={() => onPress(AppConstants.avatarImage)}
            activeOpacity={AppConstants.activeOpacity}>
            <Text style={styles.viewText}>{t('view')}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default memo(PaymentSettledList)
