import { View, Text, StyleSheet, Modal, Image } from 'react-native'
import React, { memo } from 'react'
import { ColorConstants } from '../../constants/ColorConstants';
import { moderateScale, moderateVerticalScale, scale } from 'react-native-size-matters';
import { AppImages } from '../../constants/AppImages';
import { useTranslation } from 'react-i18next';
import { AppFonts } from '../../constants/AppFonts';



interface Props {
    visible: boolean;
    onClose: () => void;
    text: string;
}
const RideLoader: React.FC<Props> = ({ visible, onClose, text }) => {
    const { i18n } = useTranslation()
    const styles = getStyles(i18n.language)
    return (
        <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose} style={styles.modalContainer}>
            <View style={styles.mainContainer}>
                <View style={styles.popUp}>
                    <Image resizeMode='contain' source={AppImages.loaderTime} style={styles.loaderImage} />
                    <Text style={styles.title}>{text}</Text>
                </View>
            </View>
        </Modal>
    )
}

const getStyles = (language: string) => StyleSheet.create({
    modalContainer: {

        flex: 1,
    },
    mainContainer: {
        flex: 1,
        // backgroundColor: ColorConstants.white,
        alignItems: "center",

        justifyContent: "center",
        alignContent: "center"

    },
    popUp: {
        // height: moderateVerticalScale(240)
        backgroundColor: ColorConstants.white,
        paddingHorizontal: moderateScale(50),
        paddingVertical: moderateScale(40),
        borderRadius: moderateScale(10)
    },
    loaderImage: {
        height: moderateScale(72),

    },
    title: {
        fontSize: language == "urdu" ? scale(24) : scale(18),
        color: ColorConstants.primaryPurple,
        fontFamily: language == "urdu" ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsBold,
        textAlign: "center",
        marginTop: moderateScale(10)
    }
})

export default memo(RideLoader)
