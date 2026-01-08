import { StyleSheet } from 'react-native';
// import { THEME } from '../../shared/theme';
import {
    moderateScale,
    moderateVerticalScale,
    scale,
} from 'react-native-size-matters';
import { headerStyle } from './types';
import { AppFonts } from '../../constants/AppFonts';
import { ColorConstants } from '../../constants/ColorConstants';

// const { jameelNooriNastaleeq, latoRegular, latoSemiBold, latoBold } = THEME.fonts;
// const { colorFFBE50, colorWhite, priTxtColor } = THEME.colors;

export const getStyles = ({ language }: headerStyle) =>
    StyleSheet.create({
        mainContainer: {
            flexDirection: 'row',
            paddingHorizontal: moderateScale(12),
            height: moderateScale(78),
            elevation: 5,
            backgroundColor: ColorConstants.babyPink,
        },
        iconContainer: {
            flex: 2,
            justifyContent: 'center',
            alignItems: 'flex-start',
        },
        titleContainer: {
            flex: 5,
            alignItems: 'flex-start',
            justifyContent: 'center',


        },
        titleStyle: {
            color: ColorConstants.primaryPurple,
            fontFamily: language === 'urdu' ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsMedium,
            fontSize: language === 'urdu' ? scale(24) : scale(18),
            
        },
        navigationView: {
            justifyContent: 'center',
            alignItems: 'center',
            width: moderateScale(42),
            height: moderateScale(42),
        },
        backIcon: {
            height: moderateScale(35),
            width: moderateScale(35)
        }
    });
