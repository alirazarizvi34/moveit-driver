import { StyleSheet } from 'react-native';
import { ColorConstants } from '../../constants/ColorConstants';
import {
    moderateScale,
    moderateVerticalScale,
    scale,
} from 'react-native-size-matters';
import { AppFonts } from '../../constants/AppFonts';

const { jameelNooriNastaleeq, poppinsMedium, poppinsBold, poppinsRegular } =
    AppFonts;
const getStyles = (language: string) =>
    StyleSheet.create({
        container: {
            flex: 1,
            marginHorizontal: moderateScale(20)
        },
        containerView: {
            flexDirection: language == "urdu" ? "row-reverse" : 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: moderateScale(10)
        },
        topContainer: {
            marginTop: moderateScale(0),
            justifyContent: 'center'
        },
        dateContainer: {
            flexDirection: 'row',
            alignItems: 'center'
        },
        buttonView: {
            justifyContent: 'flex-end',
            alignItems: 'center',
            marginTop: moderateScale(10),
            marginBottom: moderateScale(20),
            marginHorizontal: moderateScale(24)
        },
        timeContainer: {
            width: moderateScale(10),
            height: 1,
            backgroundColor: ColorConstants.black,
            marginHorizontal: 5,
        },
        lineBreak: {
            height: moderateScale(20),
            width: 1,
            backgroundColor: ColorConstants.grey,
        },
        viewText: {
            fontSize: scale(8),
            fontFamily: language == "urdu" ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsRegular,
            textDecorationLine: 'underline',
            color: ColorConstants.blue,
        },
        imageContainer: {
            justifyContent: 'center',
            alignItems: 'center'
        },
        image: {
            width: moderateScale(19),
            height: moderateScale(19),
            marginTop: 5,
            borderWidth: 1,
            borderRadius: 3,
            borderColor: ColorConstants.primaryPurple,
        },
        containerBreak: {
            width: '100%',
            height: 1,
            backgroundColor: ColorConstants.grey,
            marginVertical: moderateScale(27),
        }
    });

export default getStyles;
