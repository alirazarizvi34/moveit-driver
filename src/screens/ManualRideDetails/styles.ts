import {StyleSheet} from 'react-native';
import {ColorConstants} from '../../constants/ColorConstants';
import {moderateScale, scale} from 'react-native-size-matters';
import {AppFonts} from '../../constants/AppFonts';

const getStyles = (language: string) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: ColorConstants.white,
    },
    innerContainer: {
      flex: 1,
      paddingVertical: moderateScale(10),
    },
    topContainer: {
      flexDirection: language == 'urdu' ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
      //   paddingHorizontal: moderateScale(22),
      paddingVertical: moderateScale(10),
      marginHorizontal: moderateScale(22),
      borderBottomWidth: 1,
      borderColor: ColorConstants.lightGray,
    },
    loadingUnLoadingContainer: {
      flexDirection: language == 'urdu' ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
      marginHorizontal: moderateScale(22),
      paddingVertical: moderateScale(10),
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
          : AppFonts.poppinsMedium,
      color: ColorConstants.darkGrey,
      fontSize: scale(12),
    },
    offerValue: {
      fontSize: scale(14),
      fontFamily: AppFonts.poppinsBold,
      color: ColorConstants.primaryPurple,
    },
    extraText: {
      color: ColorConstants.danger,
    },
    markerContainer: {
      paddingHorizontal: moderateScale(22),
      paddingVertical: moderateScale(12),
    },

    buttonContainer: {
      flexDirection: 'row',
      justifyContent: 'space-evenly',
      paddingVertical: moderateScale(20),
      paddingHorizontal: moderateScale(22),
    },
  });

export default getStyles;
