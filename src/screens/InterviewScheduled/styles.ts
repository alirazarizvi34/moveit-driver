import {StyleSheet} from 'react-native';
import {ColorConstants} from '../../constants/ColorConstants';
import {moderateScale, scale} from 'react-native-size-matters';
import {AppFonts} from '../../constants/AppFonts';
const getStyles = () =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: ColorConstants.white,
      justifyContent: 'center',
      alignContent: 'center',
      alignItems: 'center',
      paddingHorizontal: moderateScale(22),
      paddingVertical: moderateScale(100),

      width: '100%',
    },
    mainContainer: {
      flex: 1,
      backgroundColor: ColorConstants.white,
    //   justifyContent: 'center',
    //   alignContent: 'center',
    //   alignItems: 'center',
    //   paddingVertical: moderateScale(100),

    },
    image: {
      height: moderateScale(350),
      width: '100%',
    },
    text: {
      fontSize: scale(16),
      color: ColorConstants.primaryPurple,
      fontFamily: AppFonts.poppinsMedium,
    },
  });

export default getStyles;
