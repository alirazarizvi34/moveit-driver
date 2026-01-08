import { StyleSheet } from 'react-native';
import { moderateScale, scale } from 'react-native-size-matters';
import { ColorConstants } from '../../constants/ColorConstants';
import { AppFonts } from '../../constants/AppFonts';

const getStyles = () =>
  StyleSheet.create({
    container: {},
    image: {
      // height: 200,
      height: moderateScale(208),
      width: '100%',
      // width: 200
    },
    titleContainer: {
      marginVertical: moderateScale(20),
      paddingHorizontal: moderateScale(22)
    },
    title: {
      fontSize: scale(20),
      textAlign: "center",
      color: ColorConstants.primaryPurple,
      fontFamily:AppFonts.poppinsMedium
    },
    imageContainer: {
      height: moderateScale(210),
      width: '90%',
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: moderateScale(8),
      borderColor: ColorConstants.grey,
      borderWidth: 1,
      marginHorizontal: moderateScale(22),
    },
    buttonContainer: {
      marginVertical: moderateScale(20),
      paddingHorizontal: moderateScale(20),
    },
  });

export default getStyles;
