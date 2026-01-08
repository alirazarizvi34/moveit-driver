import {StyleSheet} from 'react-native';
import {ColorConstants} from '../../constants/ColorConstants';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';
import {AppFonts} from '../../constants/AppFonts';

interface loginStyle {
  language: string;
}
const getStyles = ({language}: loginStyle) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: ColorConstants.white,
    },
    image: {
      height: moderateScale(370),
    },
    bottomModalContainer: {
      flex: 1.2,
      backgroundColor: ColorConstants.primaryPurple,
      borderTopLeftRadius: 28,
      borderTopRightRadius: 28,
    },
    horizontalLineView: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 16,
      marginBottom: 16,
    },
    horizontalLine: {
      height: 4,
      width: 32,
      backgroundColor: ColorConstants.color8D5AAD,
    },
    signInHeading: {
      fontSize: language == 'urdu' ? scale(40) : scale(36),
      textAlign: 'center',
      color: ColorConstants.white,
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsBold,
      lineHeight:
        language == 'urdu' ? moderateScale(40 * 1.12) : moderateScale(44),
      paddingTop:
        language == 'urdu' ? moderateScale(40 - 40 * 0.75) : moderateScale(0),
      marginTop: moderateVerticalScale(15),
    },
    inputContainer: {
      backgroundColor: ColorConstants.offWhite,
      height: moderateScale(55),
      marginHorizontal: moderateScale(22),
      marginTop: moderateVerticalScale(36),
      borderRadius: moderateScale(8),
      alignItems: 'center',
      flexDirection: 'row',
      overflow: 'hidden',
    },
    input: {
      flex: 1,
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsRegular,
      fontSize: scale(16),
      lineHeight:
        language == 'urdu'
          ? moderateScale(16 * 1.15)
          : moderateScale(16 * 1.25),
      paddingTop:
        language == 'urdu'
          ? moderateScale(16 - 16 * 0.01)
          : moderateScale(16 - 16 * 0.15),
    },
    flagImage: {
      height: moderateScale(20),
    },
    buttonContainer: {
      paddingHorizontal: moderateScale(22),
      marginVertical: moderateScale(30),
    },
  });
export default getStyles;
