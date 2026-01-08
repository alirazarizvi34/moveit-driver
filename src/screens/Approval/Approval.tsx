import {View, Text, Image, ScrollView} from 'react-native';
import React, {useEffect, useState} from 'react';
import getStyles from './styles';
import Header from '../../components/Header/Header';
import {useTranslation} from 'react-i18next';
import {AppImages} from '../../constants/AppImages';

interface Props {
  navigation: any;
  loadingState?: boolean;
  onSubmit: (schedule: string) => void;
}
export interface interviewTimeSlots {
  full_path: string;
  id: number;
  time_slot: string;
}
const Interview: React.FC<Props> = ({navigation, onSubmit,loadingState}) => {
  const {t, i18n} = useTranslation();
  const styles = getStyles(i18n.language);
  return (
        <View style={styles.innerContainer}>
         <Header title={t('waiting_for_approval')} navigation={navigation} />
          <ScrollView nestedScrollEnabled contentContainerStyle={{flexGrow:1,}}>
            <View style={styles.imageContainer}>
              <Image
                source={AppImages.interviewImage}
                resizeMode="contain"
                style={styles.image}
              />
              <Text style={styles.text}>{t('approvalTitle')}</Text>
            </View>
          </ScrollView>
        </View>
  );
};

export default Interview;
