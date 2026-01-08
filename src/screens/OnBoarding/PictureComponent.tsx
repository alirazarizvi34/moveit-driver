import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  ImageSourcePropType,
} from 'react-native';
import React, { memo } from 'react';
import { useTranslation } from 'react-i18next';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';
import { ColorConstants } from '../../constants/ColorConstants';
import { AppFonts } from '../../constants/AppFonts';
import { AppConstants } from '../../constants/AppConstants';
import { AppImages } from '../../constants/AppImages';
import Button from '../../components/Button/Button';

interface Props {
  showImageModal: boolean;
  onCloseModal: () => void;
  onImagePress: () => void;
  onImagePickHandler: (image: any) => void;
  image: any | null;
  onSubmitPress: () => void;
  isLoading?: boolean;
  buttonName: string
}

const PictureComponent: React.FC<Props> = ({ onImagePress, image, onSubmitPress, isLoading ,buttonName}) => {
  const { i18n, t } = useTranslation();
  const styles = getStyles(i18n.language);

  const imageUrlHandler = () => {
    if (typeof (image) == "string") {
      return image
    }
    if (image && image?.path) {
      return image.path;
    } else {
      return AppConstants.avatarImage;
    }
  };
  return (
    <View style={{ flex: 1 }}>
      <ScrollView>
        <View style={styles.innerContainer}>
          <View style={styles.titleContainer}>
            <Text style={styles.heading}>{t('uploadProfilePicture')}</Text>
            <View style={styles.imageContainer}>
              <Image
                style={styles.avatarImage}
                source={{ uri: imageUrlHandler() }}
              />
              <TouchableOpacity onPress={onImagePress} style={styles.plusBtn}>
                <Image
                  source={AppImages.camera}
                  resizeMode="contain"
                  style={styles.plusIcon}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <View style={styles.footerImageContainer}>
          {!image && (
            <Image
              style={{ height: 401, width: '100%' }}
              resizeMode="contain"
              source={AppImages.profileCollage}
            />
          )}
        </View>
      </ScrollView>
      {image && (
        <View style={styles.buttonContainer}>
          <Button
            loadingStatus={isLoading}
            type="primaryPurple"
            // text={t('submit')}
            text={buttonName}
            onPress={onSubmitPress}
            size="large"
          />
        </View>
      )}
    </View>
  );
};

export default memo(PictureComponent);

const getStyles = (language: string) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: ColorConstants.white },
    innerContainer: {
      flex: 1,
      marginTop: moderateVerticalScale(20),
    },
    imageContainer: {
      alignItems: 'center',
      width: moderateScale(200),
      alignSelf: 'center',
      paddingHorizontal: moderateScale(22),
      marginVertical: moderateScale(20),
    },
    avatarImage: {
      height: moderateScale(200),
      width: moderateScale(200),
      borderRadius: moderateScale(100),
    },
    titleContainer: {
      paddingHorizontal: moderateScale(22),
    },
    userImageAvatar: {
      height: moderateScale(100),
      width: moderateScale(100),
      borderRadius: moderateScale(100),
      backgroundColor: ColorConstants.white,
    },
    heading: {
      fontSize: scale(16),
      color: ColorConstants.black,
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsMedium,
    },
    footerImageContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      alignContent: 'center',
    },

    userImage: {
      height: moderateScale(102),

      width: moderateScale(102),
      borderRadius: moderateScale(100),
      justifyContent: 'flex-end',
    },
    detailsContainer: {
      marginVertical: moderateScale(50),
    },
    buttonContainer: {
      paddingHorizontal: moderateScale(22),
      paddingVertical: moderateScale(20),
    },
    plusIcon: {
      height: moderateVerticalScale(15),
      width: moderateScale(15),
      // tintColor: ColorConstants.white,
    },
    plusBtn: {
      position: 'absolute',
      alignContent: 'center',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: moderateVerticalScale(10),
      zIndex: 999,
      // alignSelf: 'flex-end',
      bottom: 0,
      right: 20,
      // right:200,
      borderRadius: moderateScale(35),
      height: moderateVerticalScale(35),
      width: moderateScale(35),
      padding: moderateScale(10),
      borderWidth: 2,
      borderColor: ColorConstants.white,
      backgroundColor: ColorConstants.primaryPurple,
    },
  });
