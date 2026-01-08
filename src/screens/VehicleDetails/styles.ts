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
      marginHorizontal:moderateScale(22),
      marginVertical:moderateVerticalScale(25),
      // padding: moderateScale(22),
      gap:20
    },
    titleContainer: {
      // backgroundColor:"red"
    },
    heading: {
      fontSize: scale(16),
      color: ColorConstants.black,
      textAlign:language=="urdu"?"right":"left",
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsRegular,
    },
    subHeading:{
      fontSize:scale(8),
      color: ColorConstants.black,
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsRegular,
    },
    detailsContainer: {
    //   marginVertical:moderateScale(50)
    },
    buttonContainer: {
    marginHorizontal:moderateScale(22),
    marginVertical:moderateVerticalScale(20)

    },
    headingContainer: {
    //   flexDirection: 'row',
      marginVertical: moderateScale(10),
    //   alignItems: 'center',
    //   justifyContent: 'space-between',
    },
    pencilIcon: {
      height: moderateScale(18),
      width: moderateScale(18),
    },
    imageContainer: {
      height: moderateScale(70),
      width: '100%',
      alignSelf: 'center',
      borderWidth: 1,
      borderColor: ColorConstants.primaryPurple,
      borderRadius: moderateScale(8),

      flexDirection: 'row',
      alignContent: 'center',
      justifyContent: 'center',
      alignItems:'center',
      gap: moderateScale(20),
      paddingHorizontal: moderateScale(22),
      paddingVertical: moderateScale(0),
    },
  });
export default getStyles;
