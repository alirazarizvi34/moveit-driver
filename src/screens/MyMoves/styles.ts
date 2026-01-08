import { StyleSheet } from "react-native";
import { moderateScale, moderateVerticalScale, scale } from 'react-native-size-matters';
import { ColorConstants } from "../../constants/ColorConstants";


// const { colorWhite, colorEAA524, colorCircle } = THEME.colors;
// const { jameelNooriNastaleeq, latoRegular, latoBold } = THEME.fonts;


const getStyles = (language: string) => StyleSheet.create({
    container: {
        flex:1,
        backgroundColor:ColorConstants.white
    },
    innerContainer: {
        flex: 1,
        marginHorizontal:moderateScale(20),
        paddingVertical: moderateVerticalScale(18),
    },
    mainContainer: {
        marginVertical: moderateVerticalScale(20),
        marginHorizontal: moderateScale(16),
    },
    mainView: {
        backgroundColor: '#fff',
        paddingHorizontal: moderateScale(20),
        borderRadius: moderateScale(10),
    },
    rideDateView: {
        paddingHorizontal: moderateScale(20),
        paddingTop: moderateScale(10)
    },
    rideDateTitle: {
        fontWeight: 'bold',
        color: ColorConstants.primaryPurple,
        textTransform: 'uppercase',
    },
    rideDateShow: {
        fontWeight: 'bold',
        fontSize: scale(14),
        // color: colorCircle
    },

})

export default getStyles