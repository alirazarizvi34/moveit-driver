import { View, Text, ScrollView, Image, StyleSheet } from 'react-native';
import React, { memo } from 'react';
import { useTranslation } from 'react-i18next';
import Button from '../../components/Button/Button';
import Input from '../../components/Input/Input';
import { ColorConstants } from '../../constants/ColorConstants';
import { moderateScale, moderateVerticalScale } from 'react-native-size-matters';

interface Props {
  value: string;
  onChangeValue: (string: any) => void;
  placeholder: string;
  label: string;
  onPress: () => void;
  dummyPicture?: any;
  loadingState?: boolean
}

const TextFormComponent: React.FC<Props> = ({
  label,
  onChangeValue,
  onPress,
  placeholder,
  value,
  dummyPicture,
  loadingState
}) => {
  const { i18n, t } = useTranslation();
  const styles = getStyles(i18n.language);
  return (
    <View style={{ flex: 1 }}>
      <ScrollView>
        <View style={styles.innerContainer}>
          {/* <View style={styles.titleContainer}> */}
          {/* <Text style={styles.heading}>{t('provideDetails')}</Text> */}
          <Input
            value={value}
            onChangeText={onChangeValue}
            placeholder={placeholder}
            label={label}
          />
        </View>

        {dummyPicture && !value && (
          <View style={styles.imageContainer}>
            <Image
              source={dummyPicture}
              resizeMode="contain"
              style={styles.dummyPicture}
            />
          </View>
        )}
        {/* </View> */}
        <View></View>
      </ScrollView>
      {value && (
        <View style={styles.buttonContainer}>
          <Button
            loadingStatus={loadingState}
            text={t('next')}
            onPress={onPress}
            type={'primaryPurple'}
            size="large"
          />
        </View>
      )}
    </View>
  );
};

export default memo(TextFormComponent);

const getStyles = (language: string) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: ColorConstants.white,
    },
    innerContainer: {
      flex: 1,
      marginVertical: moderateVerticalScale(20),
      paddingHorizontal: moderateScale(22),
    },

    buttonContainer: {
      paddingHorizontal: moderateScale(22),
      paddingVertical: moderateScale(20),
    },
    imageContainer: {
      paddingHorizontal: moderateScale(22),
      paddingTop: moderateScale(100),
    },
    dummyPicture: {
      height: moderateScale(140),
      width: '100%',
    },
  });
