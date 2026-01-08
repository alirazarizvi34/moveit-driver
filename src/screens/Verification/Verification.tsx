import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Platform
} from 'react-native';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import CountDown from 'react-native-countdown-fixed';

import getStyles from './styles';
import Header from '../../components/Header/Header';
import { useNavigation } from '@react-navigation/native';
import OtpInputs from '../../components/OtpContainer/OtpContainer';
import Button from '../../components/Button/Button';
import { ColorConstants } from '../../constants/ColorConstants';
import { AppConstants } from '../../constants/AppConstants';
import useAuth from '../../hooks/useAuth';
import useFcmNotification from '../../hooks/useFcmNotification';
import useNetInfo from '../../hooks/useNetInfo';
import NoInternetModal from '../../components/NoInternetModal/NoInternetModal';
interface Props {
  navigation: any;
  route: {
    params: {
      number: string;
      token: string
    }
  }
}
const Verification: React.FC<Props> = ({ navigation, route }) => {

  const number = route.params.number
  const fcmToken = route.params.token
  const { i18n, t } = useTranslation();
  const { userAuthenticateHandler, isLoading, } = useAuth()
  const {netInfo} = useNetInfo(navigation);
  const [otpTimer, setOtpTimer] = useState(60);
  const [resendCode, setResendCode] = useState(false);
  const [otp, setOtp] = useState("")
  const styles = getStyles({ language: i18n.language });

  const getOtp = (otp: any) => {
    const lengthArray = otp?.split('');

    setOtp(otp);
    if (Array.isArray(lengthArray) && lengthArray.length > 3) {
      if (!isLoading) {
        authenticateUser(otp)
      }
    }
  };
  const authenticateUser = (otp: string) => {
    const userData = {
      phone: number,
      fcm_token: fcmToken,
      otp: otp,
      device_type: Platform.OS,
    }

    userAuthenticateHandler(userData)
  }
  const buttonDisabledHandler = () => {
    const lengthArray = otp?.split('');
    if (Array.isArray(lengthArray) && lengthArray.length > 3) {
      return false
    } else {
      return true
    }
  }
  return (
    <SafeAreaView style={styles.mainContainer}>
      <View style={styles.cotainer}>
        <Header navigation={navigation} title={t('verification')} />
        <ScrollView>
          <View style={{ marginBottom: 30 }}>
            <View style={styles.titleContainer}>
              <Text style={styles.title}>{t('verificationTitle')}</Text>
              <Text style={styles.descriptionText}>
                {t('sentTo')}
                <Text style={styles.otpNumber}> +{number}</Text>
              </Text>
            </View>
            <View style={styles.otpContainer}>
              <OtpInputs getOtp={(otp: any) => getOtp(otp)} />
            </View>
          </View>
        </ScrollView>

        <View style={styles.buttonContainer}>
          <Button
            text={t('submit')}
            disabled={otp.length <= 3 ? true : false}
            loadingStatus={isLoading}
            onPress={() => {
              authenticateUser(otp)
              // navigation.navigate('OnBoardingScreen');
            }}
            type={'primaryPurple'}
            size={'large'}
          />
          {resendCode ? (
            <View style={styles.resendButtonContainer}>
              <Text style={styles.resendHeading}>{t('didntRecieve')}</Text>
              <TouchableOpacity
                activeOpacity={AppConstants.activeOpacity}
                onPress={() => {
                  setOtpTimer(60);
                  setResendCode(false);
                }}>
                <Text style={styles.resendBtnText}>{t('sendCodeAgain')}</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <CountDown
              until={otpTimer}
              size={18}
              onChange={(e: number) => setOtpTimer(e)}
              onFinish={() => setResendCode(true)}
              digitStyle={null}
              digitTxtStyle={{ color: ColorConstants.primaryPurple }}
              separatorStyle={{ color: ColorConstants.primaryPurple }}
              timeToShow={['M', 'S']}
              timeLabels={{ m: null, s: null }}
              showSeparator
            />
          )}
        </View>
      </View>
      {!netInfo && <NoInternetModal visible={true} />}
    </SafeAreaView>
  );
};

export default Verification;
