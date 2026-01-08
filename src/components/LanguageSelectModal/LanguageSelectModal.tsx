import { View, Text, Image } from 'react-native';
import React, { useCallback, useState, memo } from 'react';
import { useTranslation } from 'react-i18next';

import BottomModalContainer from '../BottomModalContainer/BottomModalContainer';
import getStyles from './styles';
import Button from '../Button/Button';
// import useLanguage from '../../hooks/useLanguage';
import { languageSelectModal } from './types';
import { AppImages } from '../../constants/AppImages';
import useLanguage from '../../hooks/useLanguage';

const LanguageSelectModal: React.FC<languageSelectModal> = ({
  navigation,
  visible,
  onClose,
  mode,
  buttonType,
  onLanguageChange,
  title,
  loginComponent,
}) => {
  const { changeLanguageHandler } = useLanguage();
  const { i18n, t } = useTranslation();

  const onLanguagePressHandler = useCallback((language: 'en' | 'urdu') => {
    changeLanguageHandler(language);
    if (onLanguageChange) {
      onLanguageChange();
    }
  }, []);
  const styles = getStyles(i18n.language, mode, loginComponent);

  return (
    <BottomModalContainer
      size={'small'}
      type={mode ?? 'dark'}
      transparent
      onClose={onClose}
      draggable={loginComponent ? false : true}
      visible={visible}>
      {/* Below is children props of BottomModal Container */}
      <View style={styles.container}>
        {title && (
          <View style={styles.titleContainer}>
            <Image
              resizeMode="contain"
              source={AppImages.restricted}
              style={styles.alertIcon}
            />
            <Text style={styles.title}>{title}</Text>
          </View>
        )}
        <View style={styles.buttonContainer}>
        <View>
            <Button
              // size="small"
              size="medium"
              shape="rounded"
              onPress={() => {
                onLanguagePressHandler('urdu');
              }}
              text={'اردو'}
              textStyle={{fontSize:24}}
              type={buttonType ?? 'secondaryYellow'}
            />
          </View>
          <View style={styles.orTextContainer}>
            <Text style={styles.orText}>{t('or')}</Text>
          </View>

          <View>
            <Button
              size="medium"
              shape="rounded"
              onPress={() => {
                onLanguagePressHandler('en');
              }}
              text={'English'}
              type={buttonType ?? 'secondaryYellow'}
            />
          </View>
        </View>
      </View>
    </BottomModalContainer>
  );
};

export default memo(LanguageSelectModal);
