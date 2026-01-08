import { StyleSheet } from "react-native";
import { documentBarStyle } from "./type";
import { moderateScale, scale } from "react-native-size-matters";
import { ColorConstants } from "../../constants/ColorConstants";
import { AppFonts } from "../../constants/AppFonts";

const getStyles = ({ language, selected }: documentBarStyle) => StyleSheet.create({
    container: {
        height: moderateScale(75),
        backgroundColor: selected ? ColorConstants.secondaryYellow : ColorConstants.babyPink,
        alignItems: "center",
        paddingHorizontal: moderateScale(10),
        borderWidth: 1,
        borderColor: selected ? ColorConstants.secondaryYellow : ColorConstants.grey,
        borderRadius: moderateScale(8),
        flexDirection: language == "urdu" ? "row-reverse" : "row",
        marginVertical: moderateScale(6)

    },
    imageContainer: {
        backgroundColor: ColorConstants.grey,
        height: moderateScale(55),
        width: moderateScale(82),
        borderRadius: moderateScale(8),
        justifyContent: "center",
        alignContent: "center",
        alignItems: "center"
    },
    cameraIcon: {
        height: moderateScale(28),
        width: moderateScale(28)
    },
    titleContainer: {
        marginLeft: language == "urdu" ? moderateScale(0) : moderateScale(18),
        marginRight: language == "urdu" ? moderateScale(18) : moderateScale(0),

    },
    title: {
        fontSize: scale(14),
        color: ColorConstants.black,
        fontFamily: language == "urdu" ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsMedium
    },

})

export default getStyles