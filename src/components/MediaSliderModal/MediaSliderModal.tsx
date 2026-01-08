import React, { memo, useEffect, useState } from 'react';
import {
    Image,
    Modal,
    TouchableOpacity,
    View,
    StyleSheet,
    Dimensions,
} from 'react-native';
import { moderateScale, scale } from 'react-native-size-matters';

import AppIntroSlider from 'react-native-app-intro-slider';
import ModalMediaContainer from './ModalMediaContainer';
import { AppImages } from '../../constants/AppImages';
import { mediaObjectType } from '../../hooks/useImage';
import { ColorConstants } from '../../constants/ColorConstants';


interface Props {
    mediaList: mediaObjectType[];
    onRequestClose: () => void;
    visible: boolean
}
const MediaSliderModal: React.FC<Props> = ({ mediaList, onRequestClose, visible }) => {
    const [imageData, setImageData] = useState<any>([]);
    useEffect(() => {
        if (Array.isArray(mediaList)) {
            const data = mediaList.map((val, index) => {
                return {
                    image: val.url,
                    title: val?.media_type,
                    id: index,
                    key: index,
                    media_type: val?.media_type,
                };
            });

            setImageData(data);
        }
    }, [mediaList]);

    return (
        <Modal
            transparent={true}
            animationType={'fade'}
            onRequestClose={onRequestClose}
            visible={visible}>
            <View style={styles.modalContainer}>
                <View style={styles.modalView}>
                    <AppIntroSlider
                        data={imageData}
                        renderItem={({ item }) => (
                            <View style={{ height: height / 2 }}>
                                <TouchableOpacity
                                    onPress={onRequestClose}
                                    style={styles.cancelBtn}>
                                    <Image
                                        resizeMode="contain"
                                        source={AppImages.cross}
                                        style={styles.cancelImg}
                                    />
                                </TouchableOpacity>
                                <ModalMediaContainer media={item} />
                            </View>
                        )}
                        // onDone={() => {}}
                        // renderNextButton={this._renderNextButton}
                        // renderDoneButton={this._renderDoneButton}
                        // renderSkipButton={this._renderSkipButton}
                        // showSkipButton
                        dotClickEnabled
                        showNextButton={false}
                        showDoneButton={false}
                        dotStyle={{ borderWidth: 1, borderColor: ColorConstants.primaryPurple }}
                        activeDotStyle={{
                            backgroundColor: ColorConstants.white,
                        }}
                    />
                </View>
            </View>
        </Modal>
    );
};
const height = Dimensions.get('window').height;
const width = Dimensions.get('window').width;
const styles = StyleSheet.create({
    modalContainer: {
        // flex: 1,
        height: height,
        // width: width,
        alignContent: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    cancelBtn: {
        position: 'absolute',
        zIndex: 9999,
        right: 20,
        top: 10,
    },

    cancelImg: {
        height: moderateScale(25),
        width: moderateScale(25),
    },
    modalView: {
        height: height / 2,
        width: width,
        backgroundColor: 'transparent',
    },

    ModalHeaderTitleView: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingLeft: moderateScale(20),
    },
    modalHeaderTitleText: {
        textAlign: 'center',
    },
    modalHeaderImageView: {
        width: scale(32),
        height: moderateScale(32),
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: moderateScale(4),
        borderColor: ColorConstants.primaryPurple,
        marginRight: moderateScale(9),
    },
    modalHeaderImage: {
        height: moderateScale(24),
        width: scale(24),
    },
    modalImage: {
        width: '100%',
        height: 400,
        borderBottomLeftRadius: moderateScale(10),
        borderBottomRightRadius: moderateScale(10),
    },
});

export default memo(MediaSliderModal)