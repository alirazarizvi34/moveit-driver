import {View, Text, Image, ScrollView, TouchableOpacity} from 'react-native';
import React, {useEffect, useState} from 'react';

import getStyles from './styles';
import Header from '../../components/Header/Header';
import {useTranslation} from 'react-i18next';
import {AppImages} from '../../constants/AppImages';
import {AppConstants} from '../../constants/AppConstants';

import Button from '../../components/Button/Button';
import TimeSlotModal from './TimeSlotModal';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import InterviewDateModal from './InterviewDateModal';
import onboardingService from '../../services/onboardingService';
import moment from 'moment';
import useOnboarding, { timeSlot } from '../../hooks/useOnboarding';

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
  const {
    onDatePickHandler,
    setSelectedDay,
    setShowTimeSlot,
    onSlotPickHandler,
    showTimeSlot,
    selectedDay,
    timeSlots,
    selectedSlot,
    timeZone
  } = useOnboarding();

  const [showDateModal, setShowDateModal] = useState(false);
  const [interviewSlots, setInterviewSlots] = useState<interviewTimeSlots[]>(
    [],
  );
  const [selectedDateTime, setSelectedDateTime] = useState({
    selectedDate: '',
  });
  const {t, i18n} = useTranslation();
  const styles = getStyles(i18n.language);

  useEffect(() => {
    fetchInterviewSlots();
  }, []);

  const fetchInterviewSlots = () => {
    onboardingService
      .getInterviewTimeSlots()
      .then(({data}) => {
        if (data.success) {
          setInterviewSlots(data?.data);
        }
      })
      .catch(err => {
        // console.log('this is err===========', err);
      });
  };

  const onDateContinuePressHandler = (date: string) => {
    setShowDateModal(false);
    setSelectedDateTime({...selectedDateTime, selectedDate: date});
    onDatePickHandler(date);
  };

  const onSubmitPressHandler = () => {
    try {
      
      const scheduleDateTime = moment(selectedDateTime.selectedDate).format('YYYY-MM-DD') +
      ' ' +
      selectedSlot?.startTime +
      '' +
      timeZone;
      onSubmit(scheduleDateTime);
    } catch (err) {
    }
  };


  return (
    <GestureHandlerRootView style={{flex: 1}}>
      {showTimeSlot && (
        <TimeSlotModal
        date={selectedDateTime.selectedDate}
          onSubmit={onSubmitPressHandler}
          onSlotPress={onSlotPickHandler}
          selectedSlot={selectedSlot}
          interviewSlots={timeSlots}
          onClose={() => setShowTimeSlot(false)}
          visible={showTimeSlot}
          loadingState={loadingState}
        />
      )}
      {showDateModal && (
        <InterviewDateModal
          date={selectedDateTime.selectedDate}
          onContinuePress={onDateContinuePressHandler}
          visible={showDateModal}
          onClose={() => setShowDateModal(false)}
          onDaySelect={day => setSelectedDay(day)}
        />
      )}
      <View style={styles.container}>
        <View style={styles.innerContainer}>
          <ScrollView nestedScrollEnabled>
            <View style={styles.imageContainer}>
              <Image
                source={AppImages.interviewImage}
                resizeMode="contain"
                style={styles.image}
              />
              <Text style={styles.text}>{t('pendingInterview')}</Text>
            </View>
          </ScrollView>
          <View style={styles.buttonContainer}>
            <Button
              text={t('scheduleNow')}
              onPress={() => {
                setShowDateModal(true);
              }}
              size="large"
              type="primaryPurple"
            />
          </View>
        </View>
      </View>
    </GestureHandlerRootView>
  );
};

export default Interview;
