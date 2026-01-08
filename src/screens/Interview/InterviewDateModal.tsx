import { View, Text, StyleSheet, ScrollView } from 'react-native'
import React, { useState } from 'react'
import BottomModalContainer from '../../components/BottomModalContainer/BottomModalContainer'
import { useTranslation } from 'react-i18next';
import Icon from 'react-native-vector-icons/Entypo';

import { moderateScale, scale } from 'react-native-size-matters';
import { AppFonts } from '../../constants/AppFonts';
import { ColorConstants } from '../../constants/ColorConstants';
import { Calendar, LocaleConfig } from 'react-native-calendars'
import DateComponent from './DateComponent';
import moment from 'moment';
import { AppConstants } from '../../constants/AppConstants';
import Button from '../../components/Button/Button';

interface Props {
    visible: boolean;
    onClose: () => void;
    date: string;
    onContinuePress: (date: string) => void
    onDaySelect: (day: any) => void,
}

const InterviewDateModal: React.FC<Props> = ({ onClose, visible, date ,onContinuePress,onDaySelect}) => {
    const { t, i18n } = useTranslation()
    LocaleConfig.locales['en'] = AppConstants.calendarLocale;
    LocaleConfig.defaultLocale = 'en';
    const styles = getStyles(i18n.language)
    const datee = date ?? moment().format("YYYY-MM-DD")
    const [selectedDate, setSelectedDate] = useState(datee);

    const onDaySelectHandler = (day:any) => {
        setSelectedDate(day);
        onDaySelect(moment(day).format('dddd'));
    }

    return (
        <BottomModalContainer visible={visible} size="medium" draggable onClose={onClose}>
            <View style={styles.container}>
                <View style={styles.headingContainer}>
                    <Text style={styles.heading}>{t("interviewDate")}</Text>
                    <Text style={styles.description}>{t("enterInterViewDetails")}</Text>
                </View>
                <ScrollView nestedScrollEnabled>
                    <View style={styles.dateContainer}>
                        <Calendar
                        // style={{backgroundColor:'red'}}
                            minDate={`${new Date()}`}
                            headerStyle={styles.calenderHeader}
                            renderArrow={direction =>
                                direction === 'left' ? (
                                    <Icon
                                        name={'chevron-left'}
                                        size={30}
                                        color={ColorConstants.primaryPurple}
                                    />
                                ) : (
                                    <Icon
                                        name={'chevron-right'}
                                        size={30}
                                        color={ColorConstants.primaryPurple}
                                    />
                                )
                            }
                            dayComponent={(day) => <DateComponent day={day} selectedDate={selectedDate.toString()} onDaySelect={onDaySelectHandler} />}
                            theme={styles.calendarTheme}
                        />
                    </View>
                    <View style={styles.buttonContainer}>
                        <Button disabled={selectedDate ? false : true} type="primaryPurple" size="large" text={t("continue")} onPress={() => onContinuePress(selectedDate)} />
                    </View>
                </ScrollView>
            </View>
        </BottomModalContainer>
    )
}

export default InterviewDateModal

const getStyles = (language: string) => StyleSheet.create({
    container: {
        flex: 1,
        // backgroundColor: ColorConstants.babyPink
    },
    headingContainer: {
        paddingHorizontal: moderateScale(22),
        paddingTop: moderateScale(25),
    },
    heading: {
        fontSize: language == "urdu" ? scale(20) : scale(16),
        fontFamily: language == "urdu" ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsRegular,
        color: ColorConstants.black
    },
    description: {
        color: ColorConstants.darkGrey,
        fontFamily: language == "urdu" ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsRegular,
        fontSize: language == "urdu" ? scale(16) : scale(12)
    },
    calenderHeader: {
        gap: moderateScale(15),
    },
    dateContainer: {
        backgroundColor: ColorConstants.babyPink,
        // backgroundColor:'red'
    },
    calendarTheme: {
        backgroundColor: ColorConstants.white,
        calendarBackground: ColorConstants.babyPink,
        textSectionTitleColor: ColorConstants.black,
        selectedDayTextColor: ColorConstants.white,
        todayTextColor: ColorConstants.primaryPurple,
        dayTextColor: ColorConstants.primaryPurple,
        textSectionTitleDisabledColor: ColorConstants.grey,
        textDisabledColor: ColorConstants.grey,
        monthTextColor: ColorConstants.primaryPurple,
        textDayFontFamily: AppFonts.poppinsSemiBold,
        textMonthFontFamily: AppFonts.poppinsBold,
        textDayHeaderFontFamily: AppFonts.poppinsBold,
        textDayFontSize: scale(16),
        textMonthFontSize: scale(24),
        textDayHeaderFontSize: scale(16),
    },
    buttonContainer: {
        paddingVertical: moderateScale(10),
        paddingHorizontal: moderateScale(22)
    }
})