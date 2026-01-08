import { StyleSheet } from "react-native";
// import { THEME } from '../shared/theme'
import { moderateScale, moderateVerticalScale, scale } from "react-native-size-matters";
import { ColorConstants } from "../../constants/ColorConstants";
import { AppFonts } from "../../constants/AppFonts";

// const { color4E008A, colorFFBE50, colorWhite, colorBlack, colro5A3278 } = THEME.colors
// const { latoBold, latoRegular, latoHeavy, jameelNooriNastaleeq } = THEME.fonts
const getStyles = (language: string) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: ColorConstants.white
    },
    innerContainer: {

    },
    topBar: {
        height: moderateScale(38),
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
        lineHeight:language == 'urdu' ? moderateScale(16 * 1.26): moderateScale(22),
        paddingTop:language == 'urdu' ? moderateScale(16 - (16 * 0.76)) : moderateScale(5),
        color: ColorConstants.white,
        textAlign:'center',
    },
    topbarValue: {
        color: ColorConstants.secondaryYellow,
        lineHeight: language == "urdu" ? 22 : 16,

    },
    detailsContainer: {
        paddingHorizontal: moderateScale(30),
        paddingVertical: moderateVerticalScale(20),


    },
    detailsInnerContainer: {
        flexDirection: language == "urdu" ? "row-reverse" : "row",
        justifyContent: "space-between",
        marginVertical: moderateVerticalScale(10)
    },
    detailsLabel: {
        fontSize: language == "urdu" ? scale(14) : scale(12),
        fontFamily: language == "urdu" ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsBold,
        color: ColorConstants.black,
        lineHeight: language == "urdu" ? 22 : 15
    },
    detailsValue: {
        fontSize: scale(12),
        fontFamily: AppFonts.poppinsRegular,
        color: ColorConstants.black,
        lineHeight: language == "urdu" ? 22 : 15,
        // textTransform: "capitalize"
    },
    detailsCapital: {
        textTransform: "uppercase"
    },
    totalText: {
        fontSize: language == "urdu" ? scale(16) : scale(14),
        fontFamily: language == "urdu" ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsHeavy,
        color: ColorConstants.black,
        lineHeight: language == "urdu" ? 25 : 15


    },
    totalValue: {
        fontSize: scale(14),
        fontFamily: AppFonts.poppinsHeavy,
        color: ColorConstants.black,
        lineHeight: language == "urdu" ? 25 : 15
    },
    lineBreak: {
        height: moderateVerticalScale(2),
        backgroundColor: ColorConstants.black,
        marginHorizontal: moderateScale(40)
    },
    addressContainer: {
        paddingVertical: moderateVerticalScale(22),
        paddingHorizontal: moderateScale(22)
    },
    addressLabelContainer: {
        flexDirection: language == "urdu" ? "row-reverse" : "row",
    },
    icon: {
        height: moderateVerticalScale(16),
        width: moderateScale(16)
    },
    dropIcon: {
        height: moderateVerticalScale(17),
        width: moderateScale(17),
        alignContent: "center",
        // backgroundColor: "red",
        alignItems: "center"
    },
    addressLabel: {
        marginLeft: language == "urdu" ? 0 : moderateScale(7),
        marginRight: language == "urdu" ? moderateScale(7) : 0,
        fontFamily: language == "urdu" ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsBold,
        fontSize: language == "urdu" ? scale(16) : scale(12),
        lineHeight: language == "urdu" ? 21 : 15

    },
    addressValueContainer: {
        marginVertical: moderateVerticalScale(10)
    },
    addressValue: {
        color: ColorConstants.primaryPurple,
        fontSize: scale(12),
        fontFamily: AppFonts.poppinsRegular,
        textAlign: language == "urdu" ? "right" : "left"
    },
    dropText: {
        fontSize: scale(6),
        zIndex: 99,
        fontFamily: AppFonts.poppinsBold,
        color: ColorConstants.primaryPurple,
    }
})

export default getStyles