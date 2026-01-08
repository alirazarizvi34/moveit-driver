import { StyleSheet } from 'react-native'
import { moderateScale, moderateVerticalScale, scale } from 'react-native-size-matters'
import { AppFonts } from '../../constants/AppFonts'
import { ColorConstants } from '../../constants/ColorConstants'
// import { THEME } from '../../shared/theme'

// const { colro5A3278, colorWhite, colorBlack, color4E008A } = THEME.colors
// const { latoBold, latoSemiBold, latoRegular, jameelNooriNastaleeq } = THEME.fonts

export const getStyles = (language: string) => StyleSheet.create({
    mainContainer: {
        paddingHorizontal:moderateScale(2),
        paddingTop:moderateVerticalScale(2)
    },
    container: {
        height: language == "urdu" ? moderateVerticalScale(151) : moderateVerticalScale(140),
        borderRadius: moderateScale(8),
        marginTop: moderateVerticalScale(10),
        backgroundColor: ColorConstants.white,
        zIndex: 999,
        flex: 1,
        elevation: 4,
        shadowColor: 'rgba(0, 0, 0, 0.95)',
        shadowOffset: {
          width: 0,
          height: 0,
        },
        shadowOpacity: 0.7,
        shadowRadius: 4.65,
    },
    textContainer: {
        paddingVertical: moderateVerticalScale(10),
        paddingHorizontal: moderateScale(23),
        borderTopEndRadius: moderateScale(8),
        borderTopLeftRadius: moderateScale(8),
        // borderBottomWidth: 2,
        backgroundColor: ColorConstants.babyPink,
        elevation: 2,
        width: "100%",
        flexDirection: language == "urdu" ? 'row-reverse' : "row"

    },
    textSubContainer: {
        paddingTop: moderateVerticalScale(10),

    },
    textInnerContainer: {
        flexDirection: language == "urdu" ? 'row-reverse' : "row",
        justifyContent: "space-between",
        alignItems: "flex-start"
    },
    label: {
        fontSize: language == "urdu" ? scale(14) : scale(10),
        fontFamily: language == "urdu" ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsBold,
        color: ColorConstants.black,

        lineHeight: language == "urdu" ? 22 : 15

    },
    textOuterContainer: {
        flex: 1,
        justifyContent: "space-between",
        gap: 2,
    },
    value: {
        fontSize: scale(10),
        fontFamily: language == "urdu" ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsMedium,
        color: ColorConstants.primaryPurple,
        lineHeight: language == "urdu" ? 22 : 15,
        textTransform: "capitalize"
    },
    addressContainer: {
        flexDirection: language == "urdu" ? 'row-reverse' : "row",
        marginHorizontal: moderateScale(23),
        justifyContent: "space-between",
        marginTop: moderateVerticalScale(11)
    },
    pickupContainer: {

    },
    dropOffContainer: {

    },
    addressHeading: {
        fontSize: language == "urdu" ? scale(14) : scale(10),
        color: ColorConstants.black,
        fontFamily: language == "urdu" ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsBold,
        lineHeight: language == "urdu" ? 22 : 15


    },
    addressValue: {
        fontSize: scale(6),
        width: moderateScale(116)
    },
    dateContainer: {
        height: moderateVerticalScale(17),
        backgroundColor: ColorConstants.colro5A3278,
        position: "absolute",
        bottom: 0,
        zIndex: 999,
        right: 0,
        left: 0,
        borderBottomLeftRadius: moderateScale(8),
        borderBottomRightRadius: moderateScale(8),
        justifyContent: "center"
    },
    rideDateText: {
        color: ColorConstants.white,
        textAlign: "center",
        fontSize: scale(10)
    },
    sideContainerMargin: {
        marginLeft: language == "urdu" ? 0 : 10,
        marginRight: language == "urdu" ? 10 : 0
    },
    multipleLabel: {
        color: ColorConstants.primaryPurple,
        fontFamily: AppFonts.poppinsBold,
        lineHeight: language == "urdu" ? 22 : 15
    }
})