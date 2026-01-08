import { StyleSheet } from 'react-native'
import { moderateScale, scale } from 'react-native-size-matters'
import { ColorConstants } from '../../constants/ColorConstants'
import { AppFonts } from '../../constants/AppFonts'


const getStyles = (language: string, type: string) => StyleSheet.create({
    container: {
        flexDirection: language == "urdu" ? "row-reverse" : "row",
        justifyContent: "space-between",
        marginHorizontal: moderateScale(22),
        paddingVertical: moderateScale(10),
        marginVertical: moderateScale(5),
        borderBottomWidth: 1,
        borderColor: ColorConstants.lightGray
    },
    dateContainer: {
        // backgroundColor: 'red',

    },
    dateText: {
        color: ColorConstants.black,
        fontSize: scale(13),
        fontFamily: AppFonts.poppinsRegular
    },
    rewardContainer: {
        flexDirection: language == "urdu" ? "row-reverse" : "row",
        alignItems: "center",
        alignContent: "center"
    },
    rewardText: {
        fontSize: scale(14),
        fontFamily: language == "urdu" ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsMedium,
        color: ColorConstants.black,
        marginLeft: language == "urdu" ? undefined : moderateScale(4),
        marginRight: language == "urdu" ? moderateScale(4) : undefined
    },
    rewardIcon: {
        height: moderateScale(15),
        width: moderateScale(15)
    },
    valueContainer: {

        paddingHorizontal: moderateScale(22),
        justifyContent: "center",
        marginVertical: moderateScale(2),
        borderLeftWidth: language == "urdu" ? undefined : 1,
        borderRightWidth: language == "urdu" ? 1 : undefined,
        borderColor: ColorConstants.lightGray
    },
    value: {
        fontSize: scale(13),
        fontFamily: AppFonts.poppinsMedium,
        color: type == "deduction" ? ColorConstants.red : type == "reward" ? ColorConstants.secondaryYellow : ColorConstants.green
    },
    viewText: {
        color: ColorConstants.blue,
        textDecorationLine: "underline",
        fontSize: scale(8),
        textAlign: language == "urdu" ? "left" : "right",
        fontFamily: language == "urdu" ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsRegular
    }
})

export default getStyles