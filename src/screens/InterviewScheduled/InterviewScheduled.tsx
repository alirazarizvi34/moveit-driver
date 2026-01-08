import { View, Text, Image, ScrollView } from 'react-native';
import React from 'react';

import getStyles from './styles';
import { AppImages } from '../../constants/AppImages';
import { useTranslation } from 'react-i18next';
const InterviewScheduled = () => {
  const styles = getStyles();
  const { t } = useTranslation();
  return (
    <View style={styles.mainContainer}>

      <ScrollView>
        <View style={styles.container}>
          <Text style={styles.text}>{t('interviewIsSceheduled')}</Text>
          <Image
            resizeMode="contain"
            source={AppImages.scheduledInterview}
            style={styles.image}
          />
          <Text style={styles.text}>{t('interViewScheduled')}</Text>
        </View>
      </ScrollView >
    </View>
  );
};

export default InterviewScheduled;
