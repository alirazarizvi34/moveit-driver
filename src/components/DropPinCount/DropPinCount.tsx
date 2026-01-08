import {View, Text, StyleSheet, ImageBackground} from 'react-native';
import React, { memo } from 'react';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';
// import { THEME } from '../../shared/theme'
import {AppImages} from '../../constants/AppImages';
import { ColorConstants } from '../../constants/ColorConstants';
import { AppFonts } from '../../constants/AppFonts';
// const { latoBold } = THEME.fonts
// const { colorFFBE50 } = THEME.colors

interface dropPin {
  number: number;
}
const DropPinCount: React.FC<dropPin> = ({number}) => {
  return (
    <ImageBackground
      style={styles.dropIcon}
      resizeMode="contain"
      source={AppImages.droppPin}>
      <Text style={styles.dropText}>{number}</Text>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  dropIcon: {
    height: moderateVerticalScale(17),
    width: moderateScale(17),
    alignContent: 'center',
    // backgroundColor: "red",
    alignItems: 'center',
  },
  dropText: {
    fontSize: scale(6),
    zIndex: 99,
    fontFamily: AppFonts.poppinsBold,
    color: ColorConstants.secondaryYellow,
  },
});
export default memo(DropPinCount)
