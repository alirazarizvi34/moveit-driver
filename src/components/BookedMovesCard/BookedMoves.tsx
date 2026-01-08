import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { AppFonts } from '../../constants/AppFonts'
import { ColorConstants } from '../../constants/ColorConstants'
import { useTranslation } from 'react-i18next'
import { moderateScale, scale } from 'react-native-size-matters'



const { poppinsHeavy, poppinsBlack, jameelNooriNastaleeq, poppinsBold } = AppFonts
const { primaryPurple, white, backgroundLightPink } = ColorConstants

interface Props {
    bookedMoves: number
}
const BookedMoves: React.FC<Props> = ({ bookedMoves }) => {
    const { i18n, t } = useTranslation()
    const styles = getStyles(i18n.language)
    return (
        <View style={styles.container}>
            <View style={styles.titleContainer}>
                <Text style={styles.title}>{t("bookedMoves")}</Text>
            </View>
            <View style={styles.valueContainer}>
                <Text style={styles.value}>{bookedMoves}</Text>
            </View>
        </View>
    )
}

export default BookedMoves



const getStyles = (language: string) => StyleSheet.create({
    container: {
        backgroundColor: primaryPurple,
        flexDirection: language == "urdu" ? "row-reverse" : "row",
        // padding:10,
        alignItems: "center",
        alignContent: "center",
        justifyContent: "space-between",
        height: moderateScale(50),
        borderRadius: moderateScale(8)
    },
    titleContainer: {
        justifyContent: "center",
        alignItems: "center",
        alignContent: "center",
        paddingHorizontal: moderateScale(14),
        // paddingVertical:moderateScale(10)
    },
    title: {
        color: white,
        fontSize: language == "urdu" ? scale(24) : scale(18),
        fontFamily: language == "urdu" ? jameelNooriNastaleeq : poppinsBold,
        lineHeight: language == "urdu" ? moderateScale(35) : moderateScale(25)

    },
    value: {
        color: primaryPurple,
        fontFamily: poppinsBold,
        fontSize: scale(18),
        lineHeight: moderateScale(26)
    },
    valueContainer: {
        backgroundColor: backgroundLightPink,
        width: moderateScale(130),
        // height: moderateScale(50),
        height: "100%",
        // paddingVertical:10,
        justifyContent: "center",
        alignContent: "center",
        alignItems: "center",
        elevation: 3,
        borderTopLeftRadius: language == "urdu" ? moderateScale(8) : moderateScale(30),
        borderBottomLeftRadius: language == "urdu" ? moderateScale(8) : moderateScale(30),
        borderTopRightRadius: language == "urdu" ? moderateScale(30) : moderateScale(8),
        borderBottomRightRadius: language == "urdu" ? moderateScale(30) : moderateScale(8),
        alignSelf:"flex-end",
        zIndex:9999

    }
})