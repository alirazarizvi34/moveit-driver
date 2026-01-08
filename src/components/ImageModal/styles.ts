import { StyleSheet } from "react-native";
import { moderateScale, moderateVerticalScale, scale } from "react-native-size-matters";
import { AppFonts } from "../../constants/AppFonts";
import { ColorConstants } from "../../constants/ColorConstants";

const getStyles = (language: string) => StyleSheet.create({
    cameraButtonContainer: {
        alignContent: "center",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: moderateScale(10),
        marginTop: moderateVerticalScale(36),
    },
    galleryButtonContainer: {
        alignContent: "center",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: moderateScale(40),
    },
    seperatorText: {
        fontSize: scale(18),
        textAlign: "center",
        fontFamily: language == "urdu" ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsMedium,
        color:ColorConstants.primaryPurple
    }
})

export default getStyles