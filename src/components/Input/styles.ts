import {StyleSheet} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';
import {AppFonts} from '../../constants/AppFonts';
import {ColorConstants} from '../../constants/ColorConstants';
const getStyles = (language: string, disabled?: boolean) =>
  StyleSheet.create({
    container: {
      // marginVertical: moderateScale(20),
    },
    label: {
      fontSize: scale(16),
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsRegular,
      // paddingLeft
    },
    input: {
      backgroundColor: disabled ? ColorConstants.babyPink : undefined,
      // height: moderateScale(50),
      // width:"100%",
      borderWidth: 1,
      borderRadius: moderateScale(8),
      paddingVertical:moderateScale(6),
      borderColor: disabled
        ? ColorConstants.babyPink
        : ColorConstants.primaryPurple,
      marginTop: moderateScale(10),
      paddingHorizontal: moderateScale(22),
      lineHeight:language == 'urdu' ? moderateScale(16 * 1.26): moderateScale(14 * 2),
      paddingTop:language == 'urdu' ? moderateScale(16 - (16 * 0.6)) : moderateScale(10),
      // fontSize:scale(15),
         // paddingVertical
      fontFamily: AppFonts.poppinsRegular,
      color: ColorConstants.color070707
    },
  });

export default getStyles;
