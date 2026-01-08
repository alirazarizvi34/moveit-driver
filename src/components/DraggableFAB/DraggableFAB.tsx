import React, { memo, useContext, useEffect, useState } from 'react';
import {
    Linking,
    Animated,
    PanResponder,
    StyleSheet,
    Image,
    Dimensions,
} from 'react-native';
import { AppImages } from '../../constants/AppImages';
import { useTranslation } from 'react-i18next';
import { AppConstants } from '../../constants/AppConstants';
import { useIsFocused } from '@react-navigation/native';

import { TouchableOpacity } from 'react-native-gesture-handler';
import { ColorConstants } from '../../constants/ColorConstants';
import { moderateScale } from 'react-native-size-matters';
// import { Ionicons } from '@expo/vector-icons';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '../../hooks/useDispatch';
import {draggableFABPosition} from '../../redux/actions';
interface Position {
    x: any | number;
    y: any | number;
}
const DraggableFAB = () => {
    const dispatch = useAppDispatch();
    const reducerData = useSelector((state: any) => state.userReducer);
    const { i18n } = useTranslation();
    const styles = getStyles();
    const [position] = useState(new Animated.ValueXY({ x: 0, y: 0 }));
    const fabPosition = reducerData?.fabPosition;
    const support_no = reducerData?.bootmeUpData?.support_no;

    const focused = useIsFocused();
    useEffect(() => {
        getInitialFabPosition();
    }, []);


    useEffect(() => {
        if (fabPosition?.y !== position?.y) {
            position.setValue({
                x: fabPosition.x,
                y: fabPosition.y,
            });
        }
    }, [focused]);

    const panResponder = PanResponder.create({
        onStartShouldSetPanResponder: () => true,

        onPanResponderMove: (event, gesture) => {
            let positionY = fabPosition.y + gesture.dy;
            if (positionY > -500 && positionY < 5) {
                position.setValue({
                    x: fabPosition.x,
                    y: fabPosition.y + gesture.dy,
                });
            }
        },
        onPanResponderRelease: (event, gesture) => {
            dispatch(draggableFABPosition({ x: fabPosition.x, y: fabPosition.y + gesture.dy }));
            // Check if it's a click on TouchableOpacity after dragging
            if (Math.abs(gesture.dx) < 5 && Math.abs(gesture.dy) < 5) {
                openWhatsapp();
            }
        },
    });

    const getInitialFabPosition = async () => {
        try {
            const savedFabPosition = { ...fabPosition };
            if (savedFabPosition) {
                position.setValue({
                    x: savedFabPosition.x,
                    y: savedFabPosition.y,
                });
            }
        } catch (error) { }
    };
    const fabStyle = {
        transform: [{ translateY: position.y }],
    };
    const positionFab = () => {
        if (i18n.language == 'urdu') {
            return { left: 20 };
        } else {
            return { right: 20 };
        }
    };
    const openWhatsapp = () => {
        Linking.openURL(
            'http://api.whatsapp.com/send?phone=' + support_no,
        );
    };
    return (
        <Animated.View
            {...panResponder.panHandlers}
            style={[styles.fabContainer, positionFab(), fabStyle]}>
            <TouchableOpacity
                // onPressIn={openWhatsapp}
                onPress={openWhatsapp}
                activeOpacity={AppConstants.activeOpacity}
                style={styles.fabButton}>
                <Image resizeMode='contain' source={AppImages.support} style={styles.fabImage} />
            </TouchableOpacity>
        </Animated.View>
    );
};
const getStyles = () =>
    StyleSheet.create({
        container: {
            // flex: 1,
            justifyContent: 'flex-end',
            alignItems: 'flex-end',
            zIndex: 9999999,
            padding: 16,
        },
        fabContainer: {
            position: 'absolute',
            borderRadius: moderateScale(60),
            bottom: 45,
            zIndex: 999,
            // right: language == "urdu" ? 0 : 20,
            // left: language == "urdu" ? 20 : 0,
        },
        fabButton: {
            // backgroundColor: 'blue',
            borderRadius: moderateScale(60),
            width: moderateScale(45),
            height: moderateScale(45),
            backgroundColor: ColorConstants.secondaryYellow,
            zIndex: 1,
            justifyContent: 'center',
            alignItems: 'center',
        },
        fabImage: {
            height: moderateScale(24),
            width: moderateScale(24),
        },
    });
export default memo(DraggableFAB)
 