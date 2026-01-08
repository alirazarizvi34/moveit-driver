import React, { memo, useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';
import SegmentedTab from '../../components/SegmentedControlTab/SegmentedTab';
import { AppImages } from '../../constants/AppImages';
import { ColorConstants } from '../../constants/ColorConstants';
import { AppFonts } from '../../constants/AppFonts';
import Header from '../../components/Header/Header';
import { useTranslation } from 'react-i18next';
import SingleImageShowModal from '../../components/SingleImageShowModal/SingleImageShowModal';
import { AppConstants } from '../../constants/AppConstants';
import styles from '../LanguageSelectModal/styles';
import getStyles from './styles';

interface Settlement {
  date: string;
  time: string;
  status: string;
  image: string;
}

interface Props {
  imageModalHandler: (image: string) => void;
  item: Settlement;
}
const PaymentSubmittedList: React.FC<Props> = ({ item, imageModalHandler }) => {
  const { t, i18n } = useTranslation();
  const styles = getStyles(i18n.language);

  const statusColorHandler = (status: string) => {
    if (status == 'pending') {
      return ColorConstants.warning;
    } else if (status == 'rejected') {
      return ColorConstants.danger;
    } else {
      return ColorConstants.success;
    }
  };
  return (
    <View style={styles.container}>
      <View style={styles.containerView}>
        <View style={styles.topContainer}>
          <View style={styles.dateContainer}>
            <Text>{item?.date}</Text>
            <View style={styles.timeContainer} />
            <Text>{item?.time}</Text>
          </View>

          <Text style={{ color: statusColorHandler(item?.status) }}>
            {t(item?.status)}
          </Text>
        </View>

        <View style={styles.lineBreak} />
        <TouchableOpacity
          activeOpacity={AppConstants.activeOpacity}
          onPress={() => imageModalHandler(item?.image)}>
          <View style={styles.imageContainer}>
            <Text style={styles.viewText}>{t('view')}</Text>
            <Image source={{ uri: item?.image }} style={styles.image} />
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.containerBreak} />
    </View>
  );
};

export default memo(PaymentSubmittedList)
