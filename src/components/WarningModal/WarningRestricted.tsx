import { View, Text, Image } from 'react-native';
import React, { memo } from 'react';
import BottomModalContainer from '../BottomModalContainer/BottomModalContainer';
import Button from '../Button/Button';
import { useTranslation } from 'react-i18next';
import { AppImages } from '../../constants/AppImages';
import getStyles from './styles';

interface Props {
  onClose: () => void;
  onPress: () => void;
  visible: boolean;
}

const WarningRestricted: React.FC<Props> = ({ onClose, onPress, visible }) => {
  const { t, i18n } = useTranslation();
  const styles = getStyles(i18n.language);

  return (
    <BottomModalContainer visible={visible} draggable onPress={onPress} onClose={onClose}>
      <View style={styles.container}>
        <View style={styles.imageView}>
          <Image source={AppImages.warning} style={styles.warningImage} />
        </View>
        <View style={styles.textView}>
          <Text style={styles.text}>{t('warning')}</Text>
        </View>
        <View style={styles.buttonView}>
          <Button
            onPress={onClose}
            type={'primaryPurple'}
            size={'small'}
            text={t('understand')}
            shape={'rounded'}
          />
        </View>
      </View>
    </BottomModalContainer>
  );
};

export default memo(WarningRestricted)
