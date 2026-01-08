import { View, Text } from 'react-native';
import React, { memo, useCallback, useEffect } from 'react';
import BottomModalContainer from '../BottomModalContainer/BottomModalContainer';
import Button from '../Button/Button';
import { useTranslation } from 'react-i18next';
import { AppImages } from '../../constants/AppImages';
import getStyles from './styles';
import useImage from '../../hooks/useImage';
import { openCamera } from 'react-native-image-crop-picker';

export interface Props {
  visible: boolean;
  onClose: () => void;
  onImagePickHandler?: (image: any) => void;
  type?: 'document';
}
const ImageModal: React.FC<Props> = ({
  onClose,
  visible,
  onImagePickHandler,
  type,
}) => {
  const { t, i18n } = useTranslation();
  const styles = getStyles(i18n.language);
  const { openCam, userImage, openGallery } = useImage();

  useEffect(() => {
    if (userImage && onImagePickHandler) {
      onImagePickHandler(userImage);
    }
  }, [userImage]);

  const onGalleryPressHandler = () => {
    if (type == 'document') {
      openGallery("photo", 200, 350);
    } else {
      openGallery();
    }
  };
  const onCameraPressHandler = () => {
    if (type == 'document') {
      openCam("photo",200, 350);
    } else {
      openCam();
    }
  };
  return (
    <BottomModalContainer
      type={'light'}
      onClose={onClose}
      visible={visible}
      draggable>
      <View style={styles.cameraButtonContainer}>
        <Button
          icon={AppImages.camera}
          shape={'rounded'}
          text={t('takeFromCamera')}
          onPress={onCameraPressHandler}
          type={'primaryPurple'}
          size={'small'}
        />
      </View>
      <Text style={styles.seperatorText}>or</Text>
      <View style={styles.galleryButtonContainer}>
        <Button
          shape={'rounded'}
          text={t('uploadFromPhone')}
          onPress={onGalleryPressHandler}
          type={'outline'}
          size={'small'}
        />
      </View>
    </BottomModalContainer>
  );
};

export default memo(ImageModal);
