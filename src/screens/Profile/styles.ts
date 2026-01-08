import { StyleSheet } from 'react-native'
import { ColorConstants } from '../../constants/ColorConstants'
import { moderateScale, scale } from 'react-native-size-matters'
import { AppFonts } from '../../constants/AppFonts'


const getStyles = (language:string) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: ColorConstants.white
    },
    innerContainer: {
        flex: 1,
        paddingHorizontal: moderateScale(22)
    },
    detailsContainer: {
        paddingVertical: moderateScale(25),
        justifyContent: "center",
        alignContent: "center",
        alignItems: "center"
    },
    title: {
        fontSize: scale(20),
        fontFamily: AppFonts.poppinsMedium,
        color: ColorConstants.primaryPurple,
        textTransform:"capitalize",
        marginTop: moderateScale(10)
    },
    number: {
        color: ColorConstants.darkGrey,
        fontSize: scale(16),
        fontFamily: AppFonts.poppinsRegular
    },
    buttonContainer: {
        marginTop: moderateScale(10)
    },
    navigationsCardContainer: {
        marginHorizontal:moderateScale(8)

    },
    balanceContainer: {
        marginVertical: moderateScale(10),
        marginHorizontal:moderateScale(8)
    },
    bottomContainer: {
        justifyContent: "center",
        alignContent: "center",
        alignItems: "center",
        marginTop: moderateScale(30)
    },
    accountDeleteContainer: {
        justifyContent: 'center',
        alignContent: 'center',
        alignItems: 'center',
        marginTop: moderateScale(16),
    },
    accountDeleteText: {
        textDecorationLine: 'underline',
        color: ColorConstants.blue,
        fontSize: scale(14),
        fontFamily: AppFonts.poppinsMedium,
        letterSpacing: 0.1,
    },
    appVersionContainer: {
        justifyContent: 'center',
        alignContent: 'center',
        alignItems: 'center',
        marginTop: moderateScale(11),
    },
    appversionText: {
        fontSize: scale(10),
        fontFamily: AppFonts.poppinsMedium,

        color: ColorConstants.black,

    },
})

export default getStyles