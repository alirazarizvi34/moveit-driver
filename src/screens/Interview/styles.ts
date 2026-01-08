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
    },
    imageContainer: {
      paddingHorizontal: moderateScale(22),
      alignContent: 'center',
      justifyContent: 'center',
      alignItems: 'center',
    },
    image: {
      height: moderateScale(300),
      width: '100%',
    },
    text: {
      fontSize: language == 'urdu' ? scale(16) : scale(12),
      textAlign: 'center',
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsRegular,
      color: ColorConstants.danger,
    },
 
    buttonContainer: {
      paddingHorizontal:moderateScale(22),
      paddingVertical:moderateVerticalScale(20),
    },
  });

export default getStyles;
