import {StyleSheet} from 'react-native';
import {ColorConstants} from '../../constants/ColorConstants';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';
import {AppFonts} from '../../constants/AppFonts';

const {jameelNooriNastaleeq, poppinsMedium, poppinsBold, poppinsRegular} =
  AppFonts;
const getStyles = (language: string) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      backgroundColor:ColorConstants.white
    },
    segmentTabView: {
      marginHorizontal: 30,
      marginTop: 25,
      marginBottom: 32,
    },
    buttonView: {
      justifyContent: 'flex-end',
      alignItems: 'center',
      marginTop: 10,
      marginBottom: 20,
      marginHorizontal: 24,
    },
  });

export default getStyles;
