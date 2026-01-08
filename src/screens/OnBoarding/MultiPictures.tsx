import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import React from 'react';
import DocumentPicker from '../../components/DocumentPicker/DocumentPicker';
import { moderateScale, moderateVerticalScale, scale } from 'react-native-size-matters';
import Button from '../../components/Button/Button';
import { useTranslation } from 'react-i18next';
import { AppFonts } from '../../constants/AppFonts';

interface Props {
  firstPic: any | null;
  secondPic: any | null;
  buttonName: string;
  onFirstPicPress: () => void;
  onSecondPicPress: () => void;
  dummyImage: any;
  onSubmitPress: () => void;
  loadingState?:boolean
}

const MultiPictures: React.FC<Props> = ({
  onFirstPicPress,
  onSecondPicPress,
  firstPic,
  secondPic,
  dummyImage,
  onSubmitPress,
  buttonName,
  loadingState
}) => {
  const { t, i18n } = useTranslation();
  const styles = getStyles(i18n.language);
  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>{t('uploadVehiclePic')}</Text>
          <Text style={styles.description}>{t('provideOnePic')}</Text>
        </View>
        <View style={styles.pickerContainer}>
          <View style={styles.picker}>
            <DocumentPicker onPress={onFirstPicPress} picture={firstPic} />
          </View>
          <View style={styles.picker}>
            <DocumentPicker onPress={onSecondPicPress} picture={secondPic} />
          </View>
        </View>
        {!firstPic && !secondPic && (
          <View style={styles.dummyImageContainer}>
            <Image
              resizeMode="contain"
              source={dummyImage}
              style={styles.image}
            />
          </View>
        )}
      </ScrollView>
      {(firstPic || secondPic) && (
        <View style={styles.buttonContainer}>
          <Button
            loadingStatus={loadingState}
            text={buttonName}
            onPress={onSubmitPress}
            type={'primaryPurple'}
            size={'large'}
          />
        </View>
      )}
    </View>
  );
};

export default MultiPictures;

const getStyles = (language: string) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    title: {
      fontSize: scale(16),
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsRegular,
    },
    description: {
      fontSize: scale(12),
      marginVertical: moderateScale(3),
      fontFamily:
        language == 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsRegular,
    },
    pickerContainer: {
      flex: 1,
      flexDirection: 'row',
      width: '100%',
      justifyContent: 'space-evenly',
      marginVertical: moderateScale(10),
    },
    picker: {
      width: '45%',
    },
    titleContainer: {
      paddingHorizontal: moderateScale(22),
      paddingVertical: moderateVerticalScale(20),
    },
    dummyImageContainer: {
      marginTop: moderateScale(50),
    },
    image: {
      height: moderateScale(340),
      width: '100%',
    },
    buttonContainer: {
      paddingHorizontal: moderateScale(22),
      paddingVertical: moderateScale(20),
    },
  });
