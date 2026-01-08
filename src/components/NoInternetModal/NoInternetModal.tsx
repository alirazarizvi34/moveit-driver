import React from 'react';
import {
    StyleSheet,
    Button,
    Modal,
    Text,
    View,
    Dimensions,
    ScrollView,
} from 'react-native';
import { ColorConstants } from '../../constants/ColorConstants'
import { AppFonts } from '../../constants/AppFonts'
import {
    moderateScale,
    moderateVerticalScale,
    scale,
} from 'react-native-size-matters';


const deviceHeight = Dimensions.get('window').height;
const { white } = ColorConstants
const { poppinsRegular, poppinsSemiBold } = AppFonts

interface Props {
    visible: boolean;
}

const NoInternetModal: React.FC<Props> = ({ visible }) => {
    return (
        <Modal
            animationType="fade"
            transparent={true}
            visible={visible}
            style={styles.modalStyle}>
            <View style={styles.modalContainer}>
                <View style={styles.modalView}>
                    <ScrollView>
                        <Text style={styles.modalTitle}>Connection Error</Text>
                        <Text style={styles.modalText}>
                            Oops! Looks like your device is not connected to the Internet.
                        </Text>
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    // ...
    modalStyle: {
        justifyContent: 'flex-end',
        margin: 0,
    },
    modalContainer: {
        flex: 1,
        backgroundColor: '#000000AA',
        justifyContent: 'flex-end',
    },
    modalTitle: {
        fontSize: scale(22),
        fontFamily: poppinsSemiBold,
        textAlign: 'center',
    },
    modalView: {
        backgroundColor: white,
        width: '100%',
        maxHeight: deviceHeight * 0.5,
        borderTopRightRadius: moderateScale(15),
        borderTopLeftRadius: moderateScale(15),
        padding: 10,
    },
    modalText: {
        fontSize: scale(18),
        fontFamily: poppinsRegular,
        color: '#555',
        marginTop: moderateVerticalScale(14),
        textAlign: 'center',
        marginBottom: moderateVerticalScale(10),
    },
});

export default NoInternetModal;
