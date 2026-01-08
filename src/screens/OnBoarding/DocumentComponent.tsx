import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import React, { memo } from 'react';
import DocumentPicker from '../../components/DocumentPicker/DocumentPicker';
import { moderateScale, moderateVerticalScale, scale } from 'react-native-size-matters';
import { AppFonts } from '../../constants/AppFonts';
import { ColorConstants } from '../../constants/ColorConstants';
import Button from '../../components/Button/Button';
import { useTranslation } from 'react-i18next';

interface Props {
  picture: any | null;
  onPress: () => void;
  title: string;
  onSubmitPress: () => void;
  dummyImage: any;
  loadingState?: boolean;
  buttonName: string;
}

const DocumentComponent: React.FC<Props> = ({
  picture,
  onPress,
  title,
  dummyImage,
  onSubmitPress,
  loadingState,
  buttonName
}) => {
  const { t, i18n } = useTranslation();
  const styles = getStyles(i18n.language);
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{flexGrow:1}}>
        <View style={styles.titleContainer}>
          <Text style={styles.titleText}>{title}</Text>
        </View>
        <View style={styles.pickerContainer}>
          <DocumentPicker onPress={onPress} picture={picture} />
        </View>
        {!picture && (
          <View style={styles.imageContainer}>
            <Image
              source={dummyImage}
              resizeMode="contain"
              style={styles.image}
            />
          </View>
        )}
      </ScrollView>
      {picture && (
        <View style={styles.buttonContainer}>
          <Button
            loadingStatus={loadingState}
            text={buttonName}
            type="primaryPurple"
            onPress={onSubmitPress}
            size="large"
          />
        </View>
      )} 
    </View>
  );
};

export default DocumentComponent;

const getStyles = (language: string) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    titleContainer: {
      paddingHorizontal: moderateScale(22),
      paddingVertical: moderateVerticalScale(10),
    },
    titleText: {
      fontSize: scale(16),
      fontFamily: language == "urdu" ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsRegular,
      color: ColorConstants.black,
    },
    pickerContainer: {
      paddingHorizontal: moderateScale(40),
      paddingVertical: moderateVerticalScale(15),
    },
    imageContainer: {
      flex:1,
      justifyContent:'flex-end',
      paddingHorizontal: moderateScale(22),
      marginBottom:moderateVerticalScale(100),
      marginTop:moderateVerticalScale(30)
    },
    image: {
      height: moderateScale(165),
      width: '100%',
    },
    buttonContainer: {
      paddingHorizontal: moderateScale(22),
      paddingVertical: moderateVerticalScale(20),
    },
  });
