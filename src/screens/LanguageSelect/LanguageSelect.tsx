import { View, Text, Image } from 'react-native';
import React, { useEffect, useState } from 'react';
import { getStyles } from './styles';
import { useTranslation } from 'react-i18next';
import LanguageSelectModal from '../../components/LanguageSelectModal/LanguageSelectModal';
import { AppImages } from '../../constants/AppImages';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

interface Props {
  navigation: any;
}

const LanguageSelect: React.FC<Props> = ({ navigation }) => {
  const [showModal, setShowModal] = useState(true);
  const { i18n, t } = useTranslation();
  const styles = getStyles(i18n.language);
  

  return (
    <GestureHandlerRootView style={styles.container}>
      <View style={styles.imageModal}>
        <Image
          source={AppImages.selectLanaguageImage}
          resizeMode="contain"
          style={styles.image}
        />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.selectLanguageHeading}>{t('selectLanguage')}</Text>
      </View>
      <LanguageSelectModal
        loginComponent
        onClose={() => {}}
        visible={showModal}
        mode="dark"
        onLanguageChange={() => navigation.replace('Login')}
        navigation={navigation}
      />
    </GestureHandlerRootView>
  );
};

export default LanguageSelect;
