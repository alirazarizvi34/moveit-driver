import {View, Text, StyleSheet, ScrollView, Image} from 'react-native';
import React, {useEffect} from 'react';
import {AppImages} from '../../constants/AppImages';
import {useTranslation} from 'react-i18next';
import {moderateScale, scale} from 'react-native-size-matters';
import {AppFonts} from '../../constants/AppFonts';
import {ColorConstants} from '../../constants/ColorConstants';
import Button from '../../components/Button/Button';
import Header from '../../components/Header/Header';
import useOnboarding from '../../hooks/useOnboarding';
import {useIsFocused} from '@react-navigation/native';

interface Props {
  navigation: any;
}

const PendingApproval: React.FC<Props> = ({navigation}) => {
  const {t, i18n} = useTranslation();
  const styles = getStyles(i18n.language);
  const {getUserOnboardingDataHandler} = useOnboarding();
  const isFocused = useIsFocused();

  useEffect(() => {
    getUserOnboardingDataHandler();
  }, [isFocused]);
  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <ScrollView contentContainerStyle={styles.scrollViewContainer}>
          <Text style={styles.title}>{t('scheduleInterviewTitle')}</Text>
          <Image
            resizeMode="contain"
            source={AppImages.waitingApproval}
            style={styles.image}
          />
          <Text style={styles.text}>{t('scheduleInterviewSubTitle')}</Text>
        </ScrollView>
      </View>
    </View>
  );
};

export default PendingApproval;

const getStyles = (language: string) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: ColorConstants.white,
    },
    scrollViewContainer: {
      flexGrow: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    innerContainer: {
      flex: 1,
      justifyContent: 'center',
      alignContent: 'center',
      paddingHorizontal: moderateScale(22),
      paddingVertical: moderateScale(20),
    },
    title: {
      marginHorizontal: moderateScale(82),
      textAlign: 'center',
      fontSize: language == 'urdu' ? scale(24) : scale(20),
      fontFamily: language == 'urdu' ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsSemiBold,
      color: ColorConstants.primaryPurple,
    },
    image: {
      height: moderateScale(325),
      width: '100%',
    },
    text: {
      fontSize: language == 'urdu' ? scale(24) : scale(16),
      textAlign: 'center',
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsSemiBold,
      color: ColorConstants.primaryPurple,
      paddingHorizontal: moderateScale(26),
    },
    buttonContainer: {
      paddingVertical: moderateScale(10),
    },
  });
