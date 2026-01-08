import {StyleSheet} from 'react-native';
import {ColorConstants} from '../../constants/ColorConstants';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';
import {AppFonts} from '../../constants/AppFonts';
interface detailsStyle {
  language: string;
}
const getStyles = ({language}: detailsStyle) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: ColorConstants.white,
    },
    innerContainer: {
      flex: 1,
      marginVertical: moderateVerticalScale(30),
      paddingHorizontal: moderateScale(22),
    },
    titleContainer: {
      // backgroundColor:"red"
    },
    progressContainer: {
      flexDirection: 'row',
      paddingHorizontal: moderateScale(22),
      justifyContent:"center",
      paddingTop: moderateScale(20),
    },
    heading: {
      fontSize: scale(16),
      color: ColorConstants.black,
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsMedium,
    },
    detailsContainer: {
      marginVertical: moderateScale(50),
    },
    buttonContainer: {
      paddingHorizontal: moderateScale(22),
      paddingVertical: moderateScale(20),
    },
  });

export default getStyles;
