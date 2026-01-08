import { StyleSheet } from 'react-native'
import { ColorConstants } from '../../constants/ColorConstants'
import { moderateScale, scale } from 'react-native-size-matters'
import { AppFonts } from '../../constants/AppFonts'

export const getStyles = (language: string) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: ColorConstants.babyPink
    },
    imageModal: {
        paddingHorizontal: moderateScale(5),
        paddingVertical: moderateScale(5),
        alignContent: "center",
        justifyContent: "center",
        alignItems: "center"
    },
    image: {
        height: moderateScale(300),
        width: moderateScale(300)
        // aspectRatio: 1 / 2
    },
    textContainer: {
        alignContent: "center",
        justifyContent: "center",
        alignItems: "center"
    },
    selectLanguageHeading: {
        fontSize: scale(18),
        marginVertical: moderateScale(10),
        color: ColorConstants.primaryPurple,
        fontFamily:AppFonts.poppinsMedium,
        
    }
})