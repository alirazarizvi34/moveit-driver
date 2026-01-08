import {View, Text, StyleSheet} from 'react-native';
import React, { memo } from 'react';
import {moderateScale} from 'react-native-size-matters';
import {ColorConstants} from '../../constants/ColorConstants';
import {scale} from 'react-native-size-matters';
import {AppFonts} from '../../constants/AppFonts';
import {useTranslation} from 'react-i18next';

interface balanceCardProps {
  state: 'positive' | 'negative';
  balance: number;
}
const BalanceCard: React.FC<balanceCardProps> = ({state, balance = 100}) => {
  const {t, i18n} = useTranslation();
  const styles = getStyles(state, i18n.language);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('balance')}</Text>
      <Text style={styles.balance}>
        {state == 'negative' ? '-' : '+'}
        {`  PKR ${Math.abs(balance).toLocaleString()}`}
      </Text>
    </View>
  );
};

export default memo(BalanceCard)

const getStyles = (state: 'positive' | 'negative', language: string) =>
  StyleSheet.create({
    container: {
      height: moderateScale(35),
      //   marginHorizontal: moderateScale(),
      flexDirection: language == 'urdu' ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
      backgroundColor:
        state == 'negative' ? ColorConstants.red : ColorConstants.green,
      paddingHorizontal: moderateScale(10),
      borderRadius: moderateScale(8),
      alignItems: 'center',
    },
    title: {
      color: ColorConstants.white,
      fontSize: scale(14),
      fontFamily: AppFonts.poppinsRegular,
    },
    balance: {
      fontSize: scale(14),
      color: ColorConstants.white,
      fontFamily: AppFonts.poppinsBold,
    },
  });
