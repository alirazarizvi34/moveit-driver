import {StyleSheet} from 'react-native';
import {ColorConstants} from '../../constants/ColorConstants';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';
import {AppFonts} from '../../constants/AppFonts';
const getStyles = (language: string) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: ColorConstants.white,
    },
    innerContainer: {
      flex: 1,
      paddingHorizontal: moderateScale(10),
    },
    activeRideContainer: {},
    detailCards: {
      paddingVertical: moderateVerticalScale(10),
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: moderateScale(10),
      gap: 10,
    },
    switchContainer: {
      alignItems: language == 'urdu' ? 'flex-end' : 'flex-start',
      paddingHorizontal: moderateScale(10),
    },
    switchText: {
      fontSize: scale(12),
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsRegular,
    },
    bookedMovesContainer: {
      paddingVertical: moderateVerticalScale(10),
      marginTop: moderateVerticalScale(14),
      paddingHorizontal: moderateScale(4),
    },
    documentScannerView: {
      marginTop: moderateVerticalScale(50),
      marginBottom: moderateVerticalScale(20),
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
      backgroundColor: ColorConstants.backgroundLightPink,
      width: moderateScale(86),
      height: moderateVerticalScale(82),
      borderRadius: moderateScale(7),
    },
    documentScannerImage: {
      width: moderateScale(58),
      height: moderateVerticalScale(52),
    },
    loaderText: {
      fontSize: scale(12),
      color: ColorConstants.primaryPurple,
      textAlign: 'center',
      marginBottom: moderateVerticalScale(5),
    },
    loaderView: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    }
  });

export default getStyles;
