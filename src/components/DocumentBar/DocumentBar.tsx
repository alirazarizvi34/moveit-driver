import {View, Text, TouchableOpacity, Image} from 'react-native';
import React, { memo } from 'react';

import getStyles from './style';
import {useTranslation} from 'react-i18next';
import {AppConstants} from '../../constants/AppConstants';
import {AppImages} from '../../constants/AppImages';
import {documentBar} from './type';

const DocumentBar: React.FC<documentBar> = ({onPress, selected, title}) => {
  const {i18n} = useTranslation();
  const styles = getStyles({language: i18n.language, selected});

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={AppConstants.activeOpacity}
      style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={AppImages.camera} style={styles.cameraIcon} />
      </View>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default memo(DocumentBar)
