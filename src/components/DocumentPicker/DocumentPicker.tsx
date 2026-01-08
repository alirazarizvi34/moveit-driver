import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import React, { memo } from 'react';
import { AppConstants } from '../../constants/AppConstants';
import { AppImages } from '../../constants/AppImages';
import { moderateScale } from 'react-native-size-matters';
import { ColorConstants } from '../../constants/ColorConstants';

interface Props {
  picture: any | null;
  onPress: () => void;
}
const DocumentPicker: React.FC<Props> = ({ picture, onPress }) => {
  const imageUrlHandler = () => {
    if (typeof (picture) == "string") {
      return picture
    } else {
      return picture?.path
    }
  }
  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.container}
      activeOpacity={AppConstants.activeOpacity}>
      {picture ? (
        <Image source={{ uri: imageUrlHandler() }} resizeMode={"cover"} style={styles.picture} />
      ) : (
        <Image style={styles.plusIcon} source={AppImages.plus} />
      )}
    </TouchableOpacity>
  );
};

export default memo(DocumentPicker);

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: ColorConstants.primaryPurple,
    borderRadius: moderateScale(8),
    height: moderateScale(125),
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
  },
  plusIcon: {
    height: moderateScale(20),
    width: moderateScale(20),
  },
  picture: {
    height: moderateScale(120),
    borderRadius: moderateScale(8),
    width: '100%',
  },
});
