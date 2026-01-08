import React, {useState} from 'react';
import {Text, View, Image, ScrollView, TouchableOpacity} from 'react-native';
import Header from '../../components/Header/Header';
import {useTranslation} from 'react-i18next';
import {AppFonts} from '../../constants/AppFonts';
import {AppImages} from '../../constants/AppImages';
import ImageModal from '../../components/ImageModal/ImageModal';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import Button from '../../components/Button/Button';
import getStyles from './styles';
interface Props {
  navigation: any;
  route: {
    params: any | undefined;
  };
}
const {jameelNooriNastaleeq, poppinsMedium, poppinsBold, poppinsRegular} =
  AppFonts;
const UploadReceipt: React.FC<Props> = ({navigation, route}) => {
  const {t, i18n} = useTranslation();
  const styles = getStyles(i18n.language);
  const [receiptImage, setReceiptImage] = useState(route?.params?.image);
  const [showImagePicker, setShowImagePicker] = useState<boolean>(false);

  const openImageModal = () => {
    setShowImagePicker(true);
  };

  const onImagePickerHandler = (image: any) => {
    setShowImagePicker(false);
    setReceiptImage(image);
  };
  const submit = () => {
    // console.log('ssssss');
  };

  return (
    <GestureHandlerRootView style={styles.GestureHandlerRootView}>
      <View style={styles.container}>
        <Header navigation={navigation} title={t('moveitShare')} />

        <View style={styles.uploadReceiptView}>
          <Text style={styles.uploadReceiptText}>{t('upload_receipt')}</Text>

          <TouchableOpacity
            onPress={() => {
              openImageModal();
            }}>
            <Image
              source={AppImages.imageEdit}
              style={styles.uploadReceiptImage}
            />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.scrollView}>
          <View style={styles.receiptImageContainer}>
            {receiptImage && (
              <Image
                source={{uri: receiptImage?.path}}
                style={styles.receiptImage}
              />
            )}
          </View>
        </ScrollView>

        <View style={styles.buttonView}>
          <Button
            onPress={submit}
            type={'primaryPurple'}
            size={'large'}
            text={t('submit')}
          />
        </View>

        {showImagePicker && (
          <ImageModal
            onClose={() => setShowImagePicker(false)}
            visible={showImagePicker}
            onImagePickHandler={image => onImagePickerHandler(image)}
          />
        )}
      </View>
    </GestureHandlerRootView>
  );
};

export default UploadReceipt;
