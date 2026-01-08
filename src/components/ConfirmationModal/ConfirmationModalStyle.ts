import {StyleSheet, Dimensions} from 'react-native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';
import { AppFonts } from '../../constants/AppFonts';
import {ColorConstants} from '../../constants/ColorConstants';

 interface Props {
    language?: string;
    titleColor?: string;
  }

const deviceHeight = Dimensions.get('window').height;

const {
  color070707,
  white,
  colorF5F5F5,
  color6F7070,
  backgroundLightPink,
  colorFBF7FF,
  colorE3E3E3
} = ColorConstants;
export const getStyles = (language:string, titleColor:string) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: moderateScale(31),
      justifyContent: 'center',
      paddingVertical: moderateVerticalScale(10),
      alignItems: 'center',
      // backgroundColor: drawerPinkBackground,
      flex: 1,
    },
    alertIcon: {
      height: moderateVerticalScale(30),
      width: moderateScale(30),
    },
    buttonContainer: {
      width: '100%',
      justifyContent: 'center',
      gap: moderateScale(18),
      alignItems: 'center',
      alignContent: 'space-between',
      flexDirection: 'row',
      marginTop: moderateVerticalScale(46),
      marginBottom:moderateVerticalScale(40)
    },
    title: {
      color: titleColor ? titleColor : color070707,
      fontSize: language == 'urdu' ? scale(24) : scale(18),
      fontFamily: language == 'urdu' ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsBold,
      textAlign:'center'
    },
    subTitle: {
      fontSize: language == 'urdu' ? scale(22) : scale(18),
      fontFamily: language == 'urdu' ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsMedium,
      textAlign: 'center',
    },
    titleContainer: {
      marginTop: moderateVerticalScale(20),
    },
    subTitleContainer: {
      marginTop: moderateVerticalScale(5),
    },
    acceptBtn: {
      width: moderateScale(140),
      borderRadius: moderateScale(100),
      // backgroundColor:lightPurpleBackground
    },
    rejectBtn: {
      width: moderateScale(140),
      borderRadius: moderateScale(100),
      backgroundColor: backgroundLightPink,
      borderWidth: 1,
      borderColor: colorE3E3E3,
    },
    rejectText: {
      color: color6F7070,
      fontSize: scale(14),
    },
    acceptText: {
      fontSize: scale(14),
    },
  });
