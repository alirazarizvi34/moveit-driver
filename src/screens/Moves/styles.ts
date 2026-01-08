import { StyleSheet } from "react-native";
import { ColorConstants } from "../../constants/ColorConstants";
import { moderateScale, moderateVerticalScale, scale } from "react-native-size-matters";
import { AppFonts } from "../../constants/AppFonts";

const getStyles = (language: string) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: ColorConstants.white
    },
    innerContainer: {
        paddingHorizontal: moderateScale(22),
        paddingVertical: moderateScale(10),
        flex: 1
    },
    topBar: {
        height: moderateVerticalScale(38),
        backgroundColor: ColorConstants.primaryPurple,
        borderBottomLeftRadius: moderateScale(20),
        borderBottomRightRadius: moderateScale(20),
        justifyContent: "center",
        alignContent: "center",
        alignItems: "center"
    },
    topBarLabel: {
        fontSize: language == "urdu" ? scale(16) : scale(14),
        fontFamily: language == "urdu" ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsBold,
        color: ColorConstants.white
    },
    topbarValue: {
        color: ColorConstants.secondaryYellow,

    },
    topContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: moderateScale(22),
        paddingBottom: moderateScale(20),
        borderBottomWidth: 1,
        borderBottomColor: ColorConstants.primaryPurple,
        marginVertical: moderateScale(15)
    },
    totalMoveText: {
        fontSize: scale(13),
        color: ColorConstants.primaryPurple,
        fontFamily: language == "urdu" ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsMedium,

    },
})

export default getStyles