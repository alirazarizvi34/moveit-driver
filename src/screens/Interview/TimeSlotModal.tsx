import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import React, {useState} from 'react';
import BottomModalContainer from '../../components/BottomModalContainer/BottomModalContainer';
import {useTranslation} from 'react-i18next';
import {ColorConstants} from '../../constants/ColorConstants';
import {AppFonts} from '../../constants/AppFonts';
import {moderateScale, scale} from 'react-native-size-matters';
import {interviewTimeSlots} from './Interview';
import {AppConstants} from '../../constants/AppConstants';
import Button from '../../components/Button/Button';
import {timeSlot} from '../../hooks/useOnboarding';
import moment from 'moment';

interface Props {
  visible: boolean;
  onClose: () => void;
  interviewSlots: timeSlot[];
  selectedSlot: any;
  onSlotPress: (slot: timeSlot) => void;
  onSubmit: () => void;
  loadingState?: boolean;
  date: any;
}

const TimeSlotModal: React.FC<Props> = ({
  onClose,
  loadingState,
  interviewSlots,
  selectedSlot,
  onSlotPress,
  onSubmit,
  date,
}) => {
  const {t, i18n} = useTranslation();
  const styles = getStyles(i18n.language);
  const uniqueTimeSlots:timeSlot[] = interviewSlots.filter(
    (slot, index, self) =>
      index ===
      self.findIndex(
        s => s.startTime === slot.startTime && s.endTime === slot.endTime,
      ),
  );

  return (
    <BottomModalContainer
      size="large"
      type="light"
      visible
      draggable
      onClose={onClose}>
      <View style={styles.bottomContainer}>
        <View style={styles.headingContainer}>
          <Text style={styles.heading}>{t('surveyTimeSlot')}</Text>
          <Text style={styles.description}>{t('surveyDescription')}</Text>
        </View>
        <View style={styles.interviewContainer}>
          <ScrollView nestedScrollEnabled style={styles.scrollView} >
            {Array.isArray(uniqueTimeSlots) && uniqueTimeSlots.length > 0 ? (
              uniqueTimeSlots.map((val, index) => (
                <TouchableOpacity
                  activeOpacity={AppConstants.activeOpacity}
                  onPress={() => onSlotPress(val)}
                  style={val?.selected ? styles.selectedSlab : styles.slab}
                  key={index}>
                  <Text
                    style={
                        val?.selected
                            ? styles.selectedText
                            : styles.interViewText
                    }
                    >
                    {moment(new Date(`${date} ${val?.startTime}`)).format(
                      `hh:mm a`,
                    )}{' '}
                    -{' '}
                    {moment(new Date(`${date} ${val?.endTime}`)).format(
                      `hh:mm a`,
                    )}
                  </Text>
                </TouchableOpacity>
              ))
              ): (
                <Text style={styles.noSlotsText}>No Slots found for this date</Text> 
              )}
          
          </ScrollView>
        </View>
      </View>
      <View style={styles.buttonContainer}>
        <Button
          disabled={selectedSlot ? false : true}
          loadingStatus={loadingState}
          onPress={onSubmit}
          type="primaryPurple"
          size="large"
          text={t('submit')}
        />
      </View>
    </BottomModalContainer>
  );
};

export default TimeSlotModal;

const getStyles = (language: string) =>
  StyleSheet.create({
    bottomContainer: {
      alignSelf: 'flex-end',
      borderTopLeftRadius: moderateScale(12),
      borderTopRightRadius: moderateScale(12),
      paddingHorizontal: moderateScale(10),
      paddingVertical: moderateScale(22),
      // flex: 0.8   ,
      height: moderateScale(250),
      width: '100%',
    },
    headingContainer: {
      // paddingVertical: moderateScale(5),
      paddingHorizontal: moderateScale(22),
    },
    heading: {
      fontSize: language == 'urdu' ? moderateScale(20) : moderateScale(16),
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsMedium,
      color: ColorConstants.black,
    },
    description: {
      fontSize: language == 'urdu' ? moderateScale(16) : moderateScale(12),
      color: ColorConstants.darkGrey,
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsRegular,
    },
    interviewContainer: {},
    scrollView: {
      height: moderateScale(160),
      paddingVertical: moderateScale(10),
      // marginHorizontal: moderateScale(22),
      backgroundColor: ColorConstants.babyPink,
    },
    slab: {
      height: moderateScale(55),
      alignContent: 'center',
      justifyContent: 'center',
    },
    selectedSlab: {
      height: moderateScale(55),
      alignContent: 'center',
      justifyContent: 'center',
      elevation: 2,
      backgroundColor: ColorConstants.babyPink,
    },
    interViewText: {
      textAlign: 'center',
      fontSize: scale(20),
      fontFamily: AppFonts.poppinsMedium,
      color: ColorConstants.color676767,
    },
    selectedText: {
      textAlign: 'center',
      fontSize: scale(20),
      fontFamily: AppFonts.poppinsBold,
      color: ColorConstants.primaryPurple,
    },
    buttonContainer: {
      paddingVertical: moderateScale(10),
      paddingHorizontal: moderateScale(20),
    },
    noSlotsText: {
      textAlign:'center',
        fontSize: scale(15),
        fontFamily: AppFonts.poppinsSemiBold,
        color: '#D21A10',
      },
  });
