import React, { useState, memo } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

import { useTranslation } from 'react-i18next';
import { AppConstants } from '../../constants/AppConstants';
import { moderateVerticalScale, scale } from 'react-native-size-matters';
import { AppImages } from '../../constants/AppImages';
import { ColorConstants } from '../../constants/ColorConstants';
import { AppFonts } from '../../constants/AppFonts';
import Badge from '../Badge/Badge';
import { useAppDispatch, useAppSelector } from '../../hooks/useDispatch';
import {setHasMoveRequest} from '../../redux/actions'
interface Props {
    title: string;

    subTitle: string;
    onPress: () => void
}

const HomeCard: React.FC<Props> = ({ title, subTitle, onPress }) => {
    const dispatch = useAppDispatch();
    const reducerData = useAppSelector(state => state.userReducer);
    const hasMoveRequest = reducerData?.hasMoveRequest;
    const [buttonPressed, setButtonPressed] = useState(false);
    const { i18n, t } = useTranslation();

    const styles = getStyles(i18n.language);

    const buttonPressedHandler = () => {
        setButtonPressed(true);
        dispatch(setHasMoveRequest(false));
        onPress()
        setTimeout(() => {
            setButtonPressed(false);
        }, 2);
    };


    return (
        <TouchableOpacity
            onPress={buttonPressedHandler}

            activeOpacity={AppConstants.activeOpacity}
            style={styles.mainContainer}>
                  
            <View style={styles.imageContainer}>
                <View
                    style={styles.innerImageContainer}>
                    <Image
                        source={AppImages.searchVehicle}
                        resizeMode="contain"
                        style={styles.logo}
                    />
                </View>
            </View>
            
            <View style={buttonPressed ? styles.pressedTextContainer : styles.textContainer}>
                <View style={buttonPressed ? styles.pressedSideView : styles.sideTextView} />
                {hasMoveRequest &&
                <Badge />
                }
                <View style={styles.textInnerContainer}>
                    <Text
                        style={[styles.buttonSubTitle, styles.packageTitleNotPressedOneText]}>
                        {t(title)}
                    </Text>
                    <Text
                        style={styles.movingPackageDescription}>
                        {t(subTitle)}
                    </Text>
                </View>
            </View>
        </TouchableOpacity >
    );
};

export default memo(HomeCard);


export const getStyles = (language: string) =>
    StyleSheet.create({
        mainContainer: {
            marginTop: moderateVerticalScale(30),
            flex: 1,
            height: (120),
            alignItems: 'center',
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: moderateVerticalScale(5)
        },
        sideTextView: {
            position: 'absolute',

            height: (184),
            width: (184),
            marginLeft: -5,
            left: -155.8,
            top: -32.5,
            backgroundColor: 'white',
            borderColor: ColorConstants.lightPurple,
            borderWidth: 1,
            borderRadius: 180,
        },
        pressedSideView: {
            position: 'absolute',
            height: (180),
            width: (220),
            marginLeft: -5,
            left: -191,
            top: -30.5,
            borderRadius: 200,
            backgroundColor: 'white',
            borderColor: ColorConstants.lightPurple,
            borderWidth: 1,
        },

        buttonSubTitle: {
            color: ColorConstants.primaryPurple,
            textAlign: language == 'urdu' ? 'right' : 'left',
        },
        packageTitleNotPressedOneText: {
            fontSize: language === 'urdu' ? scale(24) : scale(16),
            fontFamily: language === 'urdu' ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsBlack,
            marginBottom:
                language === 'urdu'
                    ? moderateVerticalScale(0)
                    : moderateVerticalScale(5),
            textAlign: language == 'urdu' ? 'right' : 'left',
        },
        movingPackageDescription: {
            fontSize: scale(10),
            fontFamily: language === 'urdu' ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsLight,
            textAlign: language == 'urdu' ? 'right' : 'left',
            color: ColorConstants.grey,
        },


        textInnerContainer: {
            alignSelf: 'center',
            paddingHorizontal: 10,
            marginLeft: (35),
            
        },
        logo: {
            height: (80),
            width: (80),
        },
        imageContainer: {
            width: (120),
            height: (120),
            justifyContent: 'center',
            zIndex: 999999,
            borderBottomRightRadius: 200,
            borderTopRightRadius: 200,
            backgroundColor: 'white',
            left: 0
        },
        pressedTextContainer: {
            flex: 1,
            overflow: 'hidden',
            flexDirection: 'row',
            height: (120),
            justifyContent: language == 'urdu' ? 'flex-end' : 'flex-start',
            borderWidth: 1,
            borderLeftWidth: 0,
            borderTopLeftRadius: 0,
            borderBottomRightRadius: (8),
            borderTopRightRadius: (8),
            borderBottomLeftRadius: 0,
            borderColor: ColorConstants.lightPurple,
            backgroundColor: ColorConstants.lightPink,
            marginRight: 1
        },
        textContainer: {
            flex: 1,
            overflow: 'hidden',
            flexDirection: 'row',
            height: (120),
            justifyContent: language == 'urdu' ? 'flex-end' : 'flex-start',
            borderWidth: 1,
            borderBottomLeftRadius: 0,
            borderBottomRightRadius: (8),
            borderTopLeftRadius: 0,
            borderTopRightRadius: (8),
            borderLeftWidth: 0,
            borderColor: ColorConstants.lightPurple,
            backgroundColor: ColorConstants.lightPink,
            // backgroundColor:"orange",
            marginRight: 1,
        },
        innerImageContainer: {
            backgroundColor: ColorConstants.primaryPurple,
            padding: 10,
            alignSelf: 'center',
            height: (120),
            // borderWidth: 1,
            left: 10,
            position: 'absolute',
            width: (120),
            zIndex: 30,
            // borderColor: priBorderColor,
            borderRadius: (120),
            justifyContent: 'center',
            alignItems: 'center',
            alignContent: 'center',
        },
    });
