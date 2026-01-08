import {StyleSheet} from 'react-native';
import {buttonStyleType} from './types';
import {moderateScale, scale} from 'react-native-size-matters';
import {ColorConstants} from '../../constants/ColorConstants';
import {AppFonts} from '../../constants/AppFonts';

const buttonFontSizeHandler = (
  language: string,
  shape?: 'rounded' | 'rectangle',
  size?: 'large' | 'small' | 'mini',
) => {
  if (language == 'urdu') {
    if (shape == 'rounded') {
      if (size == 'large') {
        return scale(16);
      } else if (size == 'mini') {
        return scale(8);
      } else if (size == 'small') {
        return scale(16);
      } else {
        return scale(18);
      }
    } else {
      return scale(20);
    }
  } else {
    if (shape == 'rounded') {
      if (size == 'large') {
        return scale(20);
      } else if (size == 'mini') {
        return scale(8);
      } else if (size == 'small') {
        return scale(12);
      } else {
        return scale(16);
      }
    } else {
      return scale(20);
    }
  }
};

const getStyles = ({language, type, size, shape, icon}: buttonStyleType) =>
  StyleSheet.create({
    container: {
      height:
        size == 'mini'
          ? moderateScale(30)
          : size == 'large'
          ? moderateScale(60)
          : moderateScale(50),
      backgroundColor:
        type == 'primaryPurple'
          ? ColorConstants.primaryPurple
          : type == 'secondaryYellow'
          ? ColorConstants.secondaryYellow
          : ColorConstants.white,
      width:
        size == 'large'
          ? '100%'
          : size == 'mini'
          ? moderateScale(106)
          : size == 'tiny'
          ? moderateScale(150)
          : moderateScale(220),
      borderRadius: shape == 'rounded' ? moderateScale(25) : moderateScale(8),
      alignContent: 'center',
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: type == 'outline' ? 1 : 0,
      borderColor:
        type == 'outline'
          ? shape == 'rounded'
            ? ColorConstants.primaryPurple
            : ColorConstants.primaryPurple
            // : ColorConstants.lightPurple
          : '',
      flexDirection: language == 'urdu' ? 'row-reverse' : 'row',
    },
    buttonText: {
      textAlign: 'center',
      textTransform: 'capitalize',
      fontSize: buttonFontSizeHandler(language, shape, size),
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsSemiBold,
      color:
        type == 'outline' ? ColorConstants.primaryPurple : ColorConstants.white,
    },
    image: {
      height: moderateScale(24),
      width: moderateScale(24),
      marginHorizontal: moderateScale(10),
      tintColor: type == 'primaryPurple' ? ColorConstants.white : undefined,
    },
    disabled: {
      height:
        size == 'mini'
          ? moderateScale(30)
          : size == 'large'
          ? moderateScale(60)
          : moderateScale(50),
      backgroundColor: ColorConstants.grey,
      width:
        size == 'large'
          ? '100%'
          : size == 'mini'
          ? moderateScale(106)
          : size == 'tiny'
          ? moderateScale(150)
          : moderateScale(220),
      borderRadius: shape == 'rounded' ? moderateScale(25) : moderateScale(8),
      alignContent: 'center',
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: type == 'outline' ? 1 : 0,
      borderColor:
        type == 'outline'
          ? shape == 'rounded'
            ? ColorConstants.primaryPurple
            : ColorConstants.lightPurple
          : '',
      flexDirection: language == 'urdu' ? 'row-reverse' : 'row',
    },
  });

export default getStyles;
