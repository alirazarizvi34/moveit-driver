import { View, Text, TextInput, TextInputProps } from 'react-native';
import React, { memo } from 'react';
import getStyles from './styles';
import { ColorConstants } from '../../constants/ColorConstants';
import { useTranslation } from 'react-i18next';

interface inputType {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  label?: string;
  disabled?: boolean;
  keyboardType?: any;
  editable?: boolean;
  inLineStyle?: object;
  labelStyle?: object;
}

const Input: React.FC<inputType> = ({
  label,
  onChangeText,
  placeholder,
  value,
  keyboardType,
  disabled,
  inLineStyle,
  labelStyle,
  ...props
}) => {
  const { i18n } = useTranslation();
  const styles = getStyles(i18n.language, disabled);

  return (
    <View style={styles.container}>
      {label && <Text style={{...styles.label,...labelStyle}}>{label}</Text>}
      <TextInput
        style={{...styles.input,...inLineStyle}}
        keyboardType={keyboardType ? keyboardType : "default"}
        value={value}
        placeholder={placeholder}
        placeholderTextColor={
          ColorConstants.grey
          // disabled ? ColorConstants.green : ColorConstants.grey
        }
        onChangeText={(text: any) => onChangeText(text)}
        {...props}
      />
    </View>
  );
};

export default memo(Input)
