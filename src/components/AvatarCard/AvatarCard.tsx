import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import React, { memo } from 'react';
import { moderateScale, moderateVerticalScale } from 'react-native-size-matters';
import { AppImages } from '../../constants/AppImages';
import { ColorConstants } from '../../constants/ColorConstants';

interface avatarProps {
  image: any;
  camera?: boolean;
  onPress?: () => void;
}

const AvatarCard: React.FC<avatarProps> = ({ image, camera,onPress }) => {

  const imageUrlHandler = () => {
    if (typeof (image) == "string") {
      return image
    }
    if (image && image?.path) {
      return image.path;
    } else {
      return AppImages.userAvatar;
    }
  };
  return (
    <React.Fragment>
      {camera ? (
        <ImageBackground
          imageStyle={styles.userImageAvatar}
          source={{ uri: imageUrlHandler() }}
          style={[styles.userImage, styles.border]}>
          {camera && (
            <TouchableOpacity onPress={onPress} style={styles.plusBtn}>
              <Image
                source={AppImages.camera}
                resizeMode="contain"
                style={styles.plusIcon}
              />
            </TouchableOpacity>
          )}
        </ImageBackground>
      ) : (
        <Image resizeMode="contain" source={{ uri: image }} style={styles.container} />
      )}
    </React.Fragment>
  );
};

export default memo(AvatarCard)

const styles = StyleSheet.create({
  container: {
    height: moderateScale(100),
    width: moderateScale(100),

    borderRadius: moderateScale(100),
  },
  userImage: {
    height: moderateScale(102),

    width: moderateScale(102),
    borderRadius: moderateScale(100),
    justifyContent: 'flex-end',
  },
  userImageAvatar: {
    height: moderateScale(100),
    width: moderateScale(100),
    borderRadius: moderateScale(100),
    backgroundColor: ColorConstants.white,
  },
  border: {
    borderWidth: 1,
    borderColor: ColorConstants.primaryPurple,
  },
  plusIcon: {
    height: moderateVerticalScale(15),
    width: moderateScale(15),
    // tintColor: ColorConstants.white,
  },
  plusBtn: {
    // position: "absolute",
    marginRight: moderateScale(-3),
    alignContent: "center",
    justifyContent: 'center',
    alignItems: "center",
    marginBottom: moderateVerticalScale(10),
    zIndex: 999,
    alignSelf: 'flex-end',
    borderRadius: moderateScale(25),
    height: moderateVerticalScale(25),
    width: moderateScale(25),
    padding: moderateScale(10),
    borderWidth: 2,
    borderColor: ColorConstants.white,
    backgroundColor: ColorConstants.primaryPurple,
  },
});
