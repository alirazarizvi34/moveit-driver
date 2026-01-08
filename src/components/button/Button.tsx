import { View, Text, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import React, { memo } from 'react';
import { useTranslation } from 'react-i18next';
import getStyles from './styles';
import { buttonType } from './types';
import { AppConstants } from '../../constants/AppConstants';

const Button: React.FC<buttonType> = ({
  type,
  text,
  onPress,
  size,
  shape,
  icon,
  loadingStatus,
  disabled,
  btnStyle,
  textStyle
}) => {
  const { t, i18n } = useTranslation();
  const language = i18n.language;
  const styles = getStyles({ language, type, size, shape, icon });
  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={onPress}
      activeOpacity={AppConstants.activeOpacity}
      style={disabled ? styles.disabled : [styles.container, btnStyle]}>
      {icon && !loadingStatus && <Image resizeMode='contain' style={styles.image} source={icon} />}
      {loadingStatus && <ActivityIndicator size="large" color="#FFF" style={{ padding: 3 }} />}
      <Text style={[styles.buttonText, textStyle]}>{text}</Text>
    </TouchableOpacity>
  );
};

export default memo(Button);
