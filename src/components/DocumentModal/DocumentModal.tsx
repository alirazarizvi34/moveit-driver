import {View, Text, Image} from 'react-native';
import React, {memo, useEffect} from 'react';

import getStyles from './styles';
import BottomModalContainer from '../BottomModalContainer/BottomModalContainer';
import {ProfileModalType} from './types';
import Button from '../Button/Button';
import {useTranslation} from 'react-i18next';
const ProfileModal: React.FC<ProfileModalType> = ({
  visible,
  image,
  title,
  onClose,
}) => {
  const styles = getStyles();
  const {t} = useTranslation();
  return (
    <BottomModalContainer
      type={'light'}
      size={title ? 'medium' : 'small'}
      onClose={onClose}
      visible={visible}>
      {title && (
        <View style={styles.titleContainer}>
          <Text style={styles.title}>{title}</Text>
        </View>
      )}

      <View style={styles.imageContainer}>
        {image && (
          <Image
            source={{uri: image.path}}
            resizeMode="contain"
            style={styles.image}
          />
        )}
      </View>
      <View style={styles.buttonContainer}>
        <Button
          onPress={onClose}
          type={'primaryPurple'}
          size={'large'}
          text={t('confirm')}
        />
      </View>
    </BottomModalContainer>
  );
};

export default memo(ProfileModal)
