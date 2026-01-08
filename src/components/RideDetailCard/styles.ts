import {StyleSheet} from 'react-native';
import {ColorConstants} from '../../constants/ColorConstants';
import {moderateScale, moderateVerticalScale, scale} from 'react-native-size-matters';
import {AppFonts} from '../../constants/AppFonts';

const getStyles = (language: string) =>
  StyleSheet.create({
    container: {
      elevation: 3,
      borderRadius: moderateScale(8),
      backgroundColor: ColorConstants.white
    },
    titleContainer: {
      backgroundColor: ColorConstants.babyPink,
      paddingVertical: moderateScale(20),
      borderRadius:moderateScale(8)
    },
    title: {
      lineHeight:moderateVerticalScale(30),
      fontSize: scale(20),
      color: ColorConstants.primaryPurple,
      textAlign: 'center',
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsMedium,
    },
    detailCard: {
      paddingVertical: moderateScale(20),
      backgroundColor: ColorConstants.white,
      borderBottomRightRadius: moderateScale(8),
      borderBottomLeftRadius: moderateScale(8),
    },
    detailRow: {
      flexDirection: language == 'urdu' ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
      paddingHorizontal: moderateScale(22),
      marginVertical: moderateScale(8),
    },
    label: {
      fontSize: scale(11),
      color: ColorConstants.primaryPurple,
      // textAlign:language=="urdu"?"right":
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsMedium,
    },
    description: {
      fontSize: scale(11),
      color: ColorConstants.black,
      // fontFamily:language=="urdu"?AppFonts.jameelNooriNastaleeq:AppFonts.poppinsBold
    },
  });

export default getStyles;
