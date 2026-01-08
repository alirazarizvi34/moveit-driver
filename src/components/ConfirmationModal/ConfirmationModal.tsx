import {View, Text, Image} from 'react-native';
import React from 'react';
import {useTranslation} from 'react-i18next';

import BottomModal from '../BottomModalContainer/BottomModalContainer';
import {getStyles} from './ConfirmationModalStyle';
import {AppImages} from '../../constants/AppImages';
import Button from '../Button/Button';
import {ColorConstants} from '../../constants/ColorConstants';
import useUpdateDocuments from '../../hooks/useUpdateDocuments';


interface Props {
    visible: boolean;
    onClose: () => void;
    onAccept: ()=> void;
    onReject: () => void;
    title?: string;
    description: string;
    titleColor: string;
    // loader: boolean;
    loadingState: boolean
  
  }

const ConfirmationModal: React.FC<Props>= ({
  visible,
  onClose,
  onAccept,
  onReject,
  title,
  description,
  titleColor,
//   loader,
  loadingState,
}) => {
  const {i18n, t} = useTranslation();
  const {primaryPurple} = ColorConstants;
  const { isLoading } = useUpdateDocuments();
  const styles = getStyles(i18n.language, titleColor);

  return (
    <BottomModal type={"light"} visible={visible} draggable onClose={onClose}>
      <View style={styles.container}>
        {/* <View>
          <Image style={styles.alertIcon} source={AppImages.warning} />
        </View> */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>{title}</Text>
        </View>
        <View style={styles.subTitleContainer}>
          <Text style={styles.subTitle}>{description}</Text>
        </View>
        <View style={styles.buttonContainer}>

        <Button
              text={t('no')}
              type="outline"
              shape="rounded"
              size="tiny"
              onPress={onClose}
            />

        <Button
              text={t('yes')}
              type="primaryPurple"
              shape="rounded"
              size="tiny"
              onPress={onAccept}
            />

        
          {/* <ButtonComponent
            disabled={false}
            pressStatus={loadingState}
            indicatorColor={primaryPurple}
            textStyle={styles.rejectText}
            btnStyle={styles.rejectBtn}
            onPress={acceptPress}
            text={t('yes')}
          /> */}
          {/* <ButtonComponent
            btnStyle={styles.acceptBtn}
            textStyle={styles.acceptText}
            disabled={false}
            onPress={rejectPress}
            text={t('no')}
          /> */}
        </View>
      </View>
    </BottomModal>
  );
};

export default ConfirmationModal;
