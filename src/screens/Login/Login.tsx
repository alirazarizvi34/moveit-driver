import { View, Text, Image, TextInput, ScrollView, Keyboard } from 'react-native';
import React, { useState, useCallback, useEffect } from 'react';
import { AppImages } from '../../constants/AppImages';
import getStyles from './styles';
import { useTranslation } from 'react-i18next';
import { ColorConstants } from '../../constants/ColorConstants';
import Button from '../../components/Button/Button';
import { useIsFocused } from '@react-navigation/native';
import useAuth from '../../hooks/useAuth';
import useNetInfo from '../../hooks/useNetInfo';
import { version } from '../../../package.json';

import NoInternetModal from '../../components/NoInternetModal/NoInternetModal';
import ForceUpdateModal from '../../components/ForceUpdateModal/ForceUpdateModal';
import { get } from 'lodash';
import { useAppSelector } from '../../hooks/useDispatch';
interface Props {
  navigation: any;
}

const Login: React.FC<Props> = ({ navigation }) => {
  const { t, i18n } = useTranslation();
  const styles = getStyles({ language: i18n.language });
  const reducerData = useAppSelector(state => state.userReducer)
  const { netInfo } = useNetInfo(navigation);
  const [number, setNumber] = useState('');
  const { sendOtpRequestHandler, isLoading } = useAuth();
  const bootMeUpData = reducerData?.bootmeUpData;



  const loginButtonDisabledHandler = () => {
    if (isLoading) {
      return true;
    }
    if (number == '') {
      return true;
    } else if (number.length !== 11) {
      return true
    }
    return false;
  };

  const onLoginPressHandler = useCallback(() => {
    const data = { phone: number };
    sendOtpRequestHandler(data);
    Keyboard.dismiss()
  }, [number]);
  
  return (
    <View style={styles.container}>
      <View style={{ flex: 1, alignContent: 'center', alignItems: 'center' }}>
      {bootMeUpData &&
            bootMeUpData?.force_update &&
            bootMeUpData?.app_version != version &&
            (
        <ForceUpdateModal visible={true} currentVersion={version} updatedVersion={bootMeUpData?.app_version} />
            )
         }
        <Image
          style={styles.image}
          resizeMode={'contain'}
          source={AppImages.loginImage}
        />
      </View>

      <View style={styles.bottomModalContainer}>
        <View style={styles.horizontalLineView}>
          <View style={styles.horizontalLine} />
        </View>

        <ScrollView keyboardShouldPersistTaps={"always"}>
          <Text style={styles.signInHeading}>{t('signIn')}</Text>

          <View style={styles.inputContainer}>
            <Image
              style={styles.flagImage}
              resizeMode="contain"
              source={AppImages.AppFlag}
            />

            <TextInput
              placeholder={t('phoneNumber')}
              keyboardType={'decimal-pad'}
              placeholderTextColor={ColorConstants.grey}
              style={styles.input}
              maxLength={11}
              onChangeText={text => {
                setNumber(text);
              }}
              value={number}
            />
          </View>
          <View style={styles.buttonContainer}>
            <Button
              onPress={onLoginPressHandler}
              loadingStatus={isLoading}
              disabled={loginButtonDisabledHandler()}
              size={'large'}
              type={'secondaryYellow'}
              text={t('submit')}
            />
          </View>
        </ScrollView>
      </View>
      {!netInfo && <NoInternetModal visible={true} />}
    </View>
  );
};

export default Login;
