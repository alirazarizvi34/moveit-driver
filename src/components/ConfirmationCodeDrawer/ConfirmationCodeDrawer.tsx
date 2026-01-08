import { View, Text, StyleSheet } from 'react-native'
import React, { memo, useState } from 'react'
import BottomModalContainer from '../BottomModalContainer/BottomModalContainer'
import { useTranslation } from 'react-i18next';
import Input from '../Input/Input';
import { moderateScale, moderateVerticalScale, scale } from 'react-native-size-matters';
import { AppFonts } from '../../constants/AppFonts';
import { ColorConstants } from '../../constants/ColorConstants';
import Button from '../Button/Button';


interface Props {
    visible: boolean;
    onClose: () => void;
    onDonePress: () => void;
    loadingState: boolean
}
const ConfirmationCodeDrawer: React.FC<Props> = ({ visible, onClose, onDonePress,loadingState }) => {
    const [code, setCode] = useState('')
    const { i18n, t } = useTranslation()
    const styles = getStyles(i18n.language)
    return (
        <BottomModalContainer draggable visible={visible} onClose={onClose}>
            <View style={styles.container}>
                <View style={styles.headingContainer}>
                    <Text style={styles.heading}>{t("confirmationHeading")}</Text>
                </View>
                <View style={styles.inputContainer}>
                    <Input value={code} onChangeText={(text: string) => setCode(text)} placeholder={t("enterCode")} />
                </View>
                <View style={styles.buttonContainer}>
                    <Button loadingStatus={loadingState} onPress={onDonePress} text={t("done")} type="primaryPurple" size="tiny" shape="rounded" />
                </View>
            </View>
        </BottomModalContainer>
    )
}

export default memo(ConfirmationCodeDrawer)


const getStyles = (language: string) => StyleSheet.create({
    container: {
        paddingVertical: moderateScale(10),
        paddingHorizontal: moderateScale(22)
    },
    headingContainer: {
        marginTop: moderateScale(20),
        justifyContent: 'center',
        alignItems: 'center'

    },
    heading: {
        fontFamily: language == "urdu" ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsMedium,
        fontSize: language == "urdu" ? scale(20) : scale(18),
        color: ColorConstants.black,
        textAlign: 'center'
    },
    inputContainer: {
     marginVertical:moderateVerticalScale(20),
    },
    buttonContainer: {
        paddingVertical: moderateScale(10),
        justifyContent: "center",
        alignItems: "center",
    }

})