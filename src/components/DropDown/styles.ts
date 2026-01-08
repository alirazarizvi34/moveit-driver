import {StyleSheet,Platform} from 'react-native';
import {ColorConstants} from '../../constants/ColorConstants';
import {moderateScale, moderateVerticalScale, scale} from 'react-native-size-matters';
import {AppFonts} from '../../constants/AppFonts';

const getStyles = (language: string) =>
  StyleSheet.create({
    container: {
    },
    label: {
      fontSize: scale(16),
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsRegular,
    },
    pickerContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: moderateScale(10),
    },
    listItemContainerStyle: {
      borderBottomWidth: 1,
      borderBottomColor: ColorConstants.colorE3E3E3,
    },
    dropDownContainerStyle: {
      position: 'relative',
      top: 0,
      borderColor: ColorConstants.primaryPurple,
      borderRadius: 8,
      backgroundColor: ColorConstants.white,
    },
    textStyle: {
      fontSize: scale(14),
      color: ColorConstants.black,
      fontFamily: AppFonts.poppinsRegular,
      lineHeight:moderateScale(22),
      paddingHorizontal: moderateScale(14),
    },
    style: {
      backgroundColor: ColorConstants.white,
      borderWidth: 1,
      borderColor: ColorConstants.primaryPurple,
      paddingVertical:
        Platform.OS === 'ios'
          ? moderateVerticalScale(12)
          : moderateVerticalScale(6),
      borderRadius: 8,
      marginBottom: moderateVerticalScale(5),
    },
    placeholderStyle: {
      color: ColorConstants.colorD0D0D0,
      fontSize: scale(14),
      fontFamily: AppFonts.poppinsRegular,
      lineHeight:moderateScale(22),
      paddingTop:moderateVerticalScale(3),
    },
  });

export default getStyles;
