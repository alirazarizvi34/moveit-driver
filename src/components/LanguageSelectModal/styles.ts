import { StyleSheet } from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { ColorConstants } from "../../constants/ColorConstants";
import { AppFonts } from "../../constants/AppFonts";

const getStyles = (language: string, mode?: "light" | "dark", loginComponent?: boolean) => StyleSheet.create({
    container: {
        flex: 1,
        alignContent: "center",
        justifyContent: "center",
        // marginVertical: moderateScale(50),
        alignItems: "center",
        paddingVertical:moderateScale(5)
    },
    orTextContainer: {
        marginVertical: moderateScale(10),
        // color:ColorConstants.white
    },
    orText: {
        fontSize: scale(18),
        color: mode == "dark" ? ColorConstants.white : ColorConstants.black,
        fontFamily: language == "urdu" ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsMedium
    },
    titleContainer: {
        justifyContent: "center",
        alignContent: "center",
        alignItems: "center",
        paddingVertical: moderateScale(30)

    },
    title: {
        color: ColorConstants.black,
        fontSize: scale(18),
        marginTop: moderateScale(10),
        fontFamily: AppFonts.poppinsSemiBold
    },
    buttonContainer: {
        // flex: 1,
        // height:"100%",
        paddingVertical: loginComponent ? moderateScale(50) : undefined,
        justifyContent: "center",
        alignContent: "center",
        alignItems: 'center',
        paddingBottom: moderateScale(40),
    },
    alertIcon: {
        height: moderateScale(36),
        width: moderateScale(36)
    }
})

export default getStyles