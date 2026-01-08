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
        GestureHandlerRootView: {
            flex: 1,
        },
        container: {
            flex: 1,
        },
        uploadReceiptView: {
            flexDirection: language == 'urdu' ? 'row-reverse' : 'row',
            justifyContent: 'space-between',
            marginTop: moderateVerticalScale(32),
            marginHorizontal: moderateScale(24),
            alignItems: 'center',
        },
        uploadReceiptText: {
            lineHeight: language == 'urdu' ? 22 : undefined,
            fontSize: language == 'urdu' ? scale(16) : scale(14),
            fontFamily: language == 'urdu' ? jameelNooriNastaleeq : poppinsMedium,
            textAlign:'center'
        },
        uploadReceiptImage: {
            width: moderateScale(24),
            height: moderateScale(24),
        },
        scrollView: {
            flex: 1,
        },
        receiptImageContainer: {
            alignItems: 'center',
            marginTop: moderateVerticalScale(8),
            marginHorizontal: moderateScale(24),
        },
        receiptImage: {
            width: '100%',
            height: moderateScale(378),
            resizeMode: 'stretch',
        },
        buttonView: {
            justifyContent: 'flex-end',
            alignItems: 'center',
            marginTop: moderateVerticalScale(10),
            marginBottom: moderateVerticalScale(20),
            marginHorizontal: moderateScale(24),
        },
    });

export default getStyles;
