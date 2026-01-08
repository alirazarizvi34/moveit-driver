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
      // backgroundColor:'red'
    },
    imageContainer: {
      flex:1,
     
      alignContent: 'center',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom:moderateVerticalScale(80)
    },
    image: {
      height: moderateScale(300),
      width: '100%',
      paddingHorizontal: moderateScale(19),
    },
    text: {
      fontSize: language == 'urdu' ? scale(20) : scale(20),
      textAlign: 'center',
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsBold,
      color: ColorConstants.primaryPurple,
      paddingHorizontal:moderateScale(36)
    },
 
    buttonContainer: {
      paddingHorizontal:moderateScale(22),
      paddingVertical:moderateVerticalScale(20),
    },
  });

export default getStyles;
