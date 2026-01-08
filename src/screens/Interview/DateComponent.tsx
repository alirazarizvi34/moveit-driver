import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';
import moment from 'moment';
import { moderateScale, scale } from 'react-native-size-matters';
import { ColorConstants } from '../../constants/ColorConstants';
import { AppFonts } from '../../constants/AppFonts';
// import {colorTheme} from '../../constants/ColorConstants';
// import {THEME} from '../../shared/theme';

interface Props {
    day: any;
    selectedDate: string;
    onDaySelect: (day: any) => void
}
const DateComponent: React.FC<Props> = ({
    day,
    selectedDate,
    onDaySelect,

}) => {
    const currentDate = moment(new Date()).format('yyyy-MM-DD');

    const isCurrentDateGreaterThanGivenDate = (givenDate: string) => {
        // Parse the given date using moment
        const givenDateTime = moment(givenDate, 'YYYY-MM-DD');

        // Get the current date using moment
        const currentDate = moment();

        // Compare the two dates, excluding equality for the current date
        return currentDate.isAfter(givenDateTime, 'day');
    };



    const disabledHandler = (day: string) => {
        if (isCurrentDateGreaterThanGivenDate(day)) {
            return true;
        }
        let formattedDay = moment(day).format('dddd');
      
            if (
              (formattedDay == 'Sunday' || formattedDay == 'Saturday')
            
            ) {
              return true;
            } 
    };

    return (
        <TouchableOpacity
            disabled={disabledHandler(day?.date?.dateString)}
            onPress={() => onDaySelect(day?.date?.dateString)}
            style={
                selectedDate == day?.date?.dateString
                    ? styles.selectedContainer
                    : currentDate == day?.date?.dateString
                        ? styles.currentDate
                        : styles.container
            }>
            <Text
                style={
                    disabledHandler(day?.date?.dateString)
                        ? styles.disabledText
                        : selectedDate == day?.date?.dateString
                            ? styles.selectedText
                            : currentDate == day?.date?.dateString
                                ? styles.currentDateText
                                : styles.dateText
                }>
                {moment(day?.date.dateString).format('D')}
            </Text>
        </TouchableOpacity>
    );
};

export default DateComponent;

const {
    black,
    secondaryYellow,
    primaryPurple,
    white,
    grey,
} = ColorConstants;
const { poppinsRegular } = AppFonts

const styles = StyleSheet.create({
    container: {
        width: moderateScale(40),
        height: moderateScale(40),
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 40,
    },
    disabledText: {
        color: grey,
        fontSize: scale(16),
        fontFamily: poppinsRegular,
    },
    currentDate: {
        width: moderateScale(40),
        height: moderateScale(40),
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 40,
        borderColor: primaryPurple,
        borderWidth: 1,
    },
    selectedText: {
        fontSize: scale(16),
        fontFamily: poppinsRegular,
        color: white,
    },
    currentDateText: {
        color: primaryPurple,
        fontSize: scale(16),
        fontFamily: poppinsRegular,
    },
    selectedContainer: {
        width: moderateScale(40),
        height: moderateScale(40),
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: secondaryYellow,
        borderRadius: 20,
    },
    dateText: {
        fontSize: scale(16),
        fontFamily: poppinsRegular,
        color: black,
    },
});
