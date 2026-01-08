import {View, Text} from 'react-native';
import React, { useEffect, useState } from 'react';

import getStyles from './styles';
import Header from '../../components/Header/Header';
import {useTranslation} from 'react-i18next';
import ProfileNavigationCard from '../../components/ProfileNavigationCard/ProfileNavigationCard';
import {AppImages} from '../../constants/AppImages';


interface Props{
  navigation:any
}
const MyAccount: React.FC<Props> = ({navigation}) => {
  const {t,i18n} = useTranslation();
  const styles = getStyles();

  return (
    <View style={styles.container}>
      <Header title={t('myAccount')} navigation={navigation} />
      <View style={styles.innerContainer}>
        <ProfileNavigationCard
          onPress={() => {
            navigation.navigate('PersonalDetails');
          }}
          language={i18n.language}
          icon={AppImages.mapIcon}
          title={t('myDocuments')}
        />
         <ProfileNavigationCard
          onPress={() => {
            navigation.navigate('VehicleDetails');
          }}
          language={i18n.language}
          icon={AppImages.truck}
          title={t('vehicleDetails')}
        />
      </View>
    </View>
  );
};

export default MyAccount;
