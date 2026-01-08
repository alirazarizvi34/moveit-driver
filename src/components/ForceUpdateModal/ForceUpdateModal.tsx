import React from 'react';
import {
    Image,
    Modal,
    Text,
    View,
    ScrollView,
    Linking,
    Platform,
} from 'react-native';
import { scale, moderateVerticalScale } from 'react-native-size-matters';

import { AppConstants } from '../../constants/AppConstants';
import { AppImages } from '../../constants/AppImages';
// import {THEME} from '../../shared/theme';

import ButtonComponent from '../Button/Button';
import getStyles from './styles';
// const { jameelNooriNastaleeq, latoRegular, latoSemiBold } = THEME.fonts;

import { useTranslation } from 'react-i18next';
import { AppFonts } from '../../constants/AppFonts';
const { jameelNooriNastaleeq, poppinsRegular, poppinsSemiBold } = AppFonts


interface Props {
    visible: boolean;
    updatedVersion: string;
    currentVersion: String
}
const ForceUpdateModal: React.FC<Props> = ({ visible, updatedVersion, currentVersion }) => {
    const { t, i18n } = useTranslation();

    const styles = getStyles(i18n.language)
    const openStore = () => {
        const AppStoreLink = AppConstants.playStoreLink;
        Linking.canOpenURL(AppStoreLink).then(
            (supported) => {
                supported && Linking.openURL(AppStoreLink);
            },
            (err) => console.log(err),
        );
    };

    return (
        <Modal
            animationType="fade"
            transparent={true}
            visible={visible}
            style={styles.modalStyle}>
            <View style={styles.modalContainer}>
                <View style={styles.modalView}>
                    {/* <Image
                        source={AppImages.horizontalLine}
                        style={styles.horizontalIcon}
                        resizeMode="cover"
                    /> */}
                    <ScrollView>
                        <Image
                            source={AppImages.updated}
                            style={styles.updatedIcon}
                            resizeMode="cover"
                        />
                        <View style={styles.logoContainer}>
                            <Text
                                style={[
                                    styles.modalTitle,

                                ]}>
                                {t('Update')}
                            </Text>
                            <Text
                                style={[
                                    styles.modalTitle,
                                    styles.priTxtColor,

                                ]}>
                                {' '}
                                {AppConstants.MoveIt}
                            </Text>
                        </View>
                        <Text
                            style={styles.modalText}>
                            {t(AppConstants.UpdateMessage)}
                        </Text>

                        <Text
                            style={styles.modalText}>
                            {`Current Version: ${currentVersion} \n Update to: ${updatedVersion}`}
                        </Text>
                        <ButtonComponent
                            disabled={false}
                            text={t(AppConstants.updateNow)}
                            btnStyle={styles.btnStyle}
                            textStyle={styles.btnText}
                            onPress={() => {
                                openStore();
                            }}
                        />
                    </ScrollView>
                </View>
            </View>
        </Modal >
    );
};

export default ForceUpdateModal