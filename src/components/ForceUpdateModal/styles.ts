import {StyleSheet, Dimensions} from 'react-native';

// import {THEME} from '../../shared/theme';

import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';
import {AppFonts} from '../../constants/AppFonts';
import {ColorConstants} from '../../constants/ColorConstants';

const deviceHeight = Dimensions.get('window').height;

const {white, primaryPurple, black} = ColorConstants;
const {poppinsRegular, poppinsSemiBold, jameelNooriNastaleeq} = AppFonts;
// const {colorWhite, priTxtColor, color4E008A, colorBlack} = THEME.colors;
// const {latoRegular, latoSemiBold} = THEME.fonts;

const getStyles = (language: string) =>
  StyleSheet.create({
    modalText: {
      color: '#555',
      textAlign: 'center',
      //   marginBottom: moderateVerticalScale(10),
      marginHorizontal: moderateScale(20),
      fontSize: language === 'urdu' ? scale(15) : scale(13),
      fontFamily: language === 'urdu' ? jameelNooriNastaleeq : poppinsRegular,
    },
    modalStyle: {
      justifyContent: 'flex-end',
      margin: 0,
    },
    modalContainer: {
      flex: 1,
      backgroundColor: '#000000AA',
      justifyContent: 'flex-end',
    },
    modalTitle: {
      fontSize: scale(32),
      textAlign: 'center',
      color: black,
      lineHeight: language === 'urdu' ? moderateVerticalScale(45) : undefined,
      //   fontFamily: language === 'urdu' ? jameelNooriNastaleeq : poppinsSemiBold,
      fontFamily: language === 'urdu' ? jameelNooriNastaleeq : poppinsSemiBold,
    },
    priTxtColor: {
      color: primaryPurple,
    },
    modalView: {
      backgroundColor: white,
      width: '100%',
      maxHeight: deviceHeight * 0.5,
      borderTopRightRadius: moderateScale(15),
      borderTopLeftRadius: moderateScale(15),
      padding: 10,
    },

    horizontalIcon: {
      alignSelf: 'center',
    //   marginBottom: moderateScale(5),
    },
    updatedIcon: {
      borderRadius: moderateScale(14),
      width: moderateScale(28),
      height: moderateScale(30),
      alignSelf: 'center',
      marginTop: moderateScale(12),
    },
    btnStyle: {
      //   width: '40%',
      height: moderateScale(50),
      borderRadius: moderateScale(100),
      marginVertical: moderateVerticalScale(20),
      backgroundColor: primaryPurple,
      alignSelf: 'center',
    },
    logoContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginVertical: moderateVerticalScale(20),
    },
    linkStyle: {fontSize: scale(14)},
    btnText: {
      fontFamily: language === 'urdu' ? jameelNooriNastaleeq : poppinsRegular,
      fontSize: scale(14),
    },
  });

export default getStyles;
