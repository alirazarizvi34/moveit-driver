import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import React, {memo} from 'react';
import {ColorConstants} from '../../constants/ColorConstants';
import {moderateScale, moderateVerticalScale, scale} from 'react-native-size-matters';
import {AppConstants} from '../../constants/AppConstants';
import {useTranslation} from 'react-i18next';
import {AppFonts} from '../../constants/AppFonts';

type pillType = 'outline' | 'yellow' | 'purple';
interface Props {
  type: pillType;
  text: string;
  onPress?: () => void;
  disabled?: boolean;
}
const Pill: React.FC<Props> = ({type, text, onPress, disabled}) => {
  const {i18n} = useTranslation();
  const styles = getStyles(type, i18n.language, disabled);
  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={onPress}
      activeOpacity={AppConstants.activeOpacity}
      style={styles.container}>
      <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  );
};

export default memo(Pill);

const getStyles = (type: pillType, language: string, disabled?: boolean) =>
  StyleSheet.create({
    container: {
      borderWidth: type == 'outline' ? 1 : 0,
      paddingHorizontal: moderateScale(15),
      paddingVertical: moderateVerticalScale(3),
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: moderateScale(20),
      borderColor: type == 'outline' ? ColorConstants.secondaryYellow : '',
      backgroundColor: !disabled
        ? type == 'outline'
          ? ColorConstants.white
          : type == 'purple'
          ? ColorConstants.primaryPurple
          : ColorConstants.secondaryYellow
        : ColorConstants.grey,
    },
    text: {
      fontSize: language == 'string' ? scale(14) : scale(12),
      color:
        type == 'purple' ? ColorConstants.white : ColorConstants.primaryPurple,
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsMedium,
      lineHeight: language == 'urdu' ? moderateScale(17) : moderateScale(18),
    },
  });
