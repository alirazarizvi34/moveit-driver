import {StyleSheet} from 'react-native';
import {ColorConstants} from '../../constants/ColorConstants';
import {moderateScale, moderateVerticalScale, scale} from 'react-native-size-matters';
import {AppFonts} from '../../constants/AppFonts';

const getStyles = (language: string) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: ColorConstants.white,
    },
    innerContainer: {
      flex: 1,
      paddingVertical: moderateVerticalScale(10),
    },
    bidSentBtn: {
      borderRadius: moderateScale(22),
      width: "80%",
      height: scale(39),
      justifyContent: "center",
      alignContent:"center",
      alignItems: "center",
      paddingVertical: moderateScale(8),
      backgroundColor: ColorConstants.primaryPurple
    },
    bidText: {
      fontSize: scale(14),
      color: ColorConstants.white,
      fontFamily: language == 'urdu' ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsSemiBold,
      lineHeight: language == 'urdu' ?  moderateScale(14 * 1.22) : moderateScale(20),
      paddingTop: language == 'urdu' ?  moderateScale(14 - (14 * 0.49)) : 0,
    },
    topContainer: {
      flexDirection: language == 'urdu' ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
      paddingVertical: moderateVerticalScale(10),
      marginHorizontal: moderateScale(22),
      borderBottomWidth: 1,
      borderColor: ColorConstants.lightGray,
    },
    loadingUnLoadingContainer: {
      flexDirection: language == 'urdu' ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
      marginHorizontal: moderateScale(22),
      paddingVertical: moderateVerticalScale(10),
      borderBottomWidth: 1,
      borderBottomColor: ColorConstants.lightGray,
    },
    loadingLabel: {
      fontSize: language == 'urdu' ? scale(14) : scale(12),
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsMedium,
      color: ColorConstants.darkGrey,
      textAlign: 'left',
      lineHeight: language == 'urdu' ?  moderateScale(14 * 1.45) : moderateScale(18),
      paddingTop: language == 'urdu' ?  moderateScale(14 - (14 * 0.79)) : 0,
    },
    loadingValue: {
      fontSize: scale(12),
      fontFamily: AppFonts.poppinsRegular,
      color: ColorConstants.black,
    },
    thumbContainer: {
      justifyContent: 'center',
      alignContent: 'center',
      marginLeft: language == 'urdu' ? moderateScale(10) : undefined,
      alignItems: 'center',
    },
    viewItemText: {
      fontSize: scale(8),
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsRegular,
      textDecorationLine: 'underline',
      color: ColorConstants.blue,
      marginLeft: moderateScale(-20),
    },
    nameContainer: {
      // flexDirection:"row",
      // backgroundColor:"red"
    },
    nameLabel: {
      fontSize: language == 'urdu' ? scale(14) : scale(12),
      color: ColorConstants.darkGrey,
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsMedium,
          lineHeight: language == 'urdu' ?  moderateScale(14 * 1.25) : moderateScale(16),
      paddingTop: language == 'urdu' ?  moderateScale(14 - (14 * 0.8)) : 0,
          
    },
    nameValue: {
      fontSize: scale(14),
      color: ColorConstants.black,
      fontFamily: AppFonts.poppinsMedium,
    },
    offerLabel: {
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsSemiBold,
      color: ColorConstants.darkGrey,
      textAlign:'right',
      fontSize: language == 'urdu' ? scale(14) : scale(12),
      lineHeight: language == 'urdu' ?  moderateScale(14 * 1.4) : moderateScale(16),
      paddingTop: language == 'urdu' ?  moderateScale(14 - (14 * 0.9)) : 0,
    },
    offerValue: {
      fontSize: scale(14),
      fontFamily: AppFonts.poppinsBold,
      color: ColorConstants.primaryPurple,
      lineHeight: language == 'urdu' ?  moderateScale(14 * 1.74) : moderateScale(24),
    },
    extraText: {
      color: ColorConstants.danger,
    },
    markerContainer: {
      paddingHorizontal: moderateScale(22),
      paddingVertical: moderateVerticalScale(12),
    },

    buttonContainer: {
      flexDirection: 'row',
      justifyContent: 'space-evenly',
      paddingVertical: moderateVerticalScale(20),
      paddingHorizontal: moderateScale(22),
    },
  });

export default getStyles;
