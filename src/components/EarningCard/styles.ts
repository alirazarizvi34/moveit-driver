import { StyleSheet } from 'react-native';
import { moderateScale, scale } from 'react-native-size-matters';
import { ColorConstants } from '../../constants/ColorConstants';
import { AppFonts } from '../../constants/AppFonts';

const getStyles = (language: string) =>
  StyleSheet.create({
    container: {
      marginVertical: moderateScale(5),
      marginHorizontal: moderateScale(2),
      //   height: moderateScale(125),
      backgroundColor: ColorConstants.white,
      borderRadius: moderateScale(8),
      elevation: 4,
    },
    topContainer: {
      backgroundColor: ColorConstants.babyPink,
      flexDirection: 'row',
      // elevation: 4,
      paddingHorizontal: moderateScale(22),
      paddingVertical: moderateScale(10),
      justifyContent: 'space-between',
      borderTopRightRadius: moderateScale(8),
      borderTopLeftRadius: moderateScale(8),
    },
    bottomContainer: {
      backgroundColor: ColorConstants.white,
      // elevation: 4,
      paddingHorizontal: moderateScale(22),
      borderBottomLeftRadius: moderateScale(8),
      borderBottomRightRadius: moderateScale(8),
      paddingVertical: moderateScale(10),
      justifyContent: 'space-between',
      flexDirection: 'row',
    },
    dateContainer: {
      backgroundColor: ColorConstants.colro5A3278,
      borderBottomLeftRadius: moderateScale(8),
      borderBottomRightRadius: moderateScale(8),
      // elevation: 4,
      paddingVertical: moderateScale(2)
    },
    labelOne: {
      fontSize: scale(12),
      color: ColorConstants.black,
      fontFamily: AppFonts.poppinsMedium,
    },
    valueOne: {
      fontSize: scale(12),
      color: ColorConstants.primaryPurple,
      fontFamily: AppFonts.poppinsBold,
    },
    labelTwo: {
      fontSize: scale(12),
      color: ColorConstants.black,
      fontFamily: AppFonts.poppinsMedium,
      textAlign: 'right',
    },
    valueTwo: {
      fontSize: scale(12),
      color: ColorConstants.primaryPurple,
      fontFamily: AppFonts.poppinsBold,
      textAlign: 'right',
    },
    dateText: {
      fontSize: scale(10),
      textAlign: "center",
      color: ColorConstants.white,
      fontFamily: AppFonts.poppinsBold
    },
  });

export default getStyles;
