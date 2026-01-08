import React, { useState, useContext, memo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Modal,
  StyleSheet,
} from 'react-native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';
import { AppImages } from '../../constants/AppImages';
import { AppConstants } from '../../constants/AppConstants';

interface Props {
  visible: boolean;
  image: string;
  onClose: () => void;
}

const SingleImageShowModal: React.FC<Props> = ({ visible, image, onClose }) => {

  return (
    <Modal transparent={true} visible={visible} onRequestClose={onClose}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <TouchableOpacity
            activeOpacity={AppConstants.activeOpacity}
            onPress={onClose}
            style={{
              position: 'absolute',
              zIndex: 9999,
              top: 5,
              right: 5,
              width: 20,
              height: 20,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Image
              source={AppImages.xCircle}
              style={{
                width: 16,
                height: 16,
              }}
            />
          </TouchableOpacity>
          <Image
            source={{ uri: image }}
            style={{
              width: '100%',
              height: 372,
              borderWidth: 1,
              borderRadius: 8,
            }}
          />
        </View>
      </View>
    </Modal>
  );
};
export default memo(SingleImageShowModal)
const styles = StyleSheet.create({
  textStyle: {
    color: '#fff',
    fontSize: scale(20),
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    // alignItems: "center",
    // marginTop: moderateScale(22),
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
  },
  modalView: {
    // marginTop: moderateScale(49),
    // paddingTop: moderateScale(32),
    // paddingBottom: moderateScale(50),
    marginHorizontal: moderateScale(16),
    backgroundColor: 'white',
    borderRadius: moderateScale(10),
    // padding: moderateScale(17),
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  btnView: {
    paddingHorizontal: moderateScale(17),
  },
});
