import {StyleSheet} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';
import {AppFonts} from '../../constants/AppFonts';
import {VerificationStyle} from './types';
import {ColorConstants} from '../../constants/ColorConstants';

const getStyles = ({language}: VerificationStyle) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: ColorConstants.white,
    },
    cotainer: {
      flex: 1,
      overflow: 'hidden',
    },
    otpInputTextStyle: {
      padding: 7,
      backgroundColor: '#ECECEC',
      marginHorizontal: 10,
      width: 40,
      fontSize: 20,
      textAlign: 'center',
      borderBottomColor: '#4E008A',
      borderBottomWidth: 4,
    },
    descriptionText: {
      fontSize: scale(16),
      color: ColorConstants.darkGrey,
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsRegular,
      textAlign: 'center',
      marginTop: moderateScale(15),
    },
    titleContainer: {
      paddingHorizontal: moderateScale(70),
      marginTop: moderateScale(25),
    },
    title: {
      textAlign: 'center',
      fontSize: scale(18),
      color: ColorConstants.darkGrey,
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsMedium,
    },
    btnVerifyStyle: {
      marginTop: 40,
    },
    btnResendStyle: {
      marginTop: 25,
      marginBottom: 25,
      // backgroundColor: colorFFBE50,
    },
    btnResendTextStyle: {
      // color: color4D226D,
      fontSize: language === 'urdu' ? scale(24) : scale(20),
      lineHeight: language === 'urdu' ? moderateScale(33) : undefined,
    },
    numberText: {
      textAlign: 'center',
      marginTop: 25,
      // color: color6F6477,
      fontSize: scale(18),
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsRegular,
    },
    otpNumber: {
      // color: color6F6477,
      fontFamily: AppFonts.poppinsBold,
      color: ColorConstants.secondaryYellow,
    },
    otpContainer: {
      flexDirection: 'row',
      marginVertical: moderateScale(20),
      justifyContent: 'center',
    },
    buttonContainer: {
      marginHorizontal: moderateScale(22),
      marginBottom: moderateScale(30),

      flex: 1,
      justifyContent: 'flex-end',
    },
    invalidOtp: {
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsRegular,
      fontSize: scale(20),
      textAlign: 'center',
      marginTop: 40,
      // color: validateColor,
    },
    otpBtn: {
      fontSize: language === 'urdu' ? scale(24) : scale(20),
      lineHeight: language === 'urdu' ? moderateScale(33) : undefined,
    },
    resendButtonContainer: {
      marginVertical: moderateScale(10),
    },
    resendHeading: {
      fontSize: language == 'urdu' ? scale(20) : scale(12),
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsRegular,
      color: ColorConstants.black,
      textAlign: 'center',
      marginTop:moderateScale(20)
    },
    resendBtnText: {
      fontSize: language == 'urdu' ? scale(20) : scale(12),
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsRegular,
      color: ColorConstants.secondaryYellow,
      textDecorationLine: 'underline',
      textAlign: 'center',
    },
  });

export default getStyles;
