import {View, Text, ScrollView} from 'react-native';
import React, {useEffect, useState} from 'react';

import getStyles from './styles';
import Header from '../../components/Header/Header';
import {useTranslation} from 'react-i18next';
import Input from '../../components/Input/Input';
import DropDown from '../../components/DropDown/DropDown';
import {AppConstants} from '../../constants/AppConstants';
import DocumentImageThumb from '../../components/DocumentImageThumb/DocumentImageThumb';
import DocumentBar from '../../components/DocumentBar/DocumentBar';
import Button from '../../components/Button/Button';
import {pickMode} from '../DocumentUpload/type';
import ImageModal from '../../components/ImageModal/ImageModal';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {useAppDispatch, useAppSelector} from '../../hooks/useDispatch';
import {ColorConstants} from '../../constants/ColorConstants';
import {vehicle} from '../OnBoarding/OnBoardingScreen';
import DropDownComponent from '../OnBoarding/DropDownComponent';
import onboardingService from '../../services/onboardingService';
import useImage from '../../hooks/useImage';
import useUpdateDocuments from '../../hooks/useUpdateDocuments';

type currentPick = 'front' | 'back' | 'first' | 'second';
type documentType = 'vehiclePic' | 'registeration';
interface Props {
  navigation: any;
}
const VehicleDetails: React.FC<Props> = ({navigation}) => {
  const {imageNameHandler} = useImage();
  const {userDocumentUpdateHandler, isLoading} = useUpdateDocuments();
  const reducerData = useAppSelector(state => state.userReducer);
  const vehicleDetails = reducerData?.auth?.vehicle_details;
  const [open, setOpen] = useState(false);
  const [apiShouldCall, setApiShouldCall] = useState(false);
  const [vechilesList, setVehiclesList] = useState<vehicle[]>([]);
  const [VehicleType, setVehicleType] = useState<string | null>(
    vehicleDetails?.vehicle_id ?? null,
  );
  const [vehicleDetailsData, setVehicleDetailsData] = useState({
    name: '',
    type: '',
    registerationNo: vehicleDetails?.vehicle_number,
    structure: '',
    modelYear: '',
    vehicleRegisteration: {
      front: vehicleDetails?.vehicle_document_front,
      back: vehicleDetails?.vehicle_document_back,
    },
    vehiclePicture: {
      first: vehicleDetails?.image1,
      second: vehicleDetails?.image2,
    },
  });

  const [currentPictureType, setCurrentPictureType] =
    useState<currentPick>('first');
  const [documentType, setCurrentDocumentType] =
    useState<documentType>('vehiclePic');
  const [showImageModal, setShowImageModal] = useState(false);
  const {t, i18n} = useTranslation();
  const styles = getStyles(i18n.language);

  useEffect(() => {
    onboardingService
      .getAlLVehicles()
      .then(({data}) => {
        setVehiclesList(data?.data);
      })
      .catch(err => {});
  }, []);

  const onImagePickHandler = (image: any) => {
    if (documentType == 'vehiclePic') {
      if (currentPictureType == 'first') {
        vehicleDetailsData.vehiclePicture.first = image;
      } else {
        vehicleDetailsData.vehiclePicture.second = image;
      }
    } else {
      if (currentPictureType == 'front') {
        vehicleDetailsData.vehicleRegisteration.front = image;
      } else {
        vehicleDetailsData.vehicleRegisteration.back = image;
      }
    }
    setVehicleDetailsData({...vehicleDetailsData});
    setShowImageModal(false);
    checkVehicleDetsilsField();
  };

  const onImagePickerClicKHandler = (
    type: pickMode,
    currentDocument: documentType,
  ) => {
    setCurrentPictureType(type);
    // if (currentDocument == 'registeration') {
    //   if (type == 'front') {
    //     setCurrentPictureType('front');
    //   } else {
    //     setCurrentPictureType('back');
    //   }
    // } else {
    //   if (type == 'first') {
    //     setCurrentPictureType('first');
    //   } else {
    //     setCurrentPictureType('second');
    //   }
    // }
    setShowImageModal(true);
    setCurrentDocumentType(currentDocument);
  };
  const onDeletePictureHandler = (
    type: pickMode,
    currentDocument: documentType,
  ) => {
    if (currentDocument == 'registeration') {
      vehicleDetailsData.vehicleRegisteration.front = '';
      vehicleDetailsData.vehicleRegisteration.back = '';
      // if (type == 'front') {
      //   vehicleDetailsData.vehicleRegisteration.front = '';
      // } else {
      //   vehicleDetailsData.vehicleRegisteration.back = '';
      // }
    } else {
      vehicleDetailsData.vehiclePicture.first = '';
      vehicleDetailsData.vehiclePicture.second = '';
      // if (type == 'first') {
      //   vehicleDetailsData.vehiclePicture.first = '';
      // } else {
      //   vehicleDetailsData.vehiclePicture.second = '';
      // }
    }
    setApiShouldCall(false);
    setVehicleDetailsData({...vehicleDetailsData});
  };

  const documentHeadingColorHandler = (type: string) => {
    if (type == 'vehiclePic') {
      if (
        !vehicleDetailsData?.vehiclePicture?.first ||
        !vehicleDetailsData?.vehiclePicture?.second
      ) {
        return ColorConstants.red;
      }
    } else if(type == 'regNo') {
      if (!vehicleDetailsData?.registerationNo) {
        return ColorConstants.red;
      }
    }else{
      if (
        !vehicleDetailsData?.vehicleRegisteration?.front ||
        !vehicleDetailsData?.vehicleRegisteration?.back
      ) {
        return ColorConstants.red;
      }
    }
  };

  const imageContainerColorHandler = (type: string) => {
    if (type == 'vehiclePic') {
      if (
        !vehicleDetailsData?.vehiclePicture?.first ||
        !vehicleDetailsData?.vehiclePicture?.second
      ) {
        return ColorConstants.red;
      } else {
        return ColorConstants.primaryPurple;
      }
    } else if (type == 'regNo') {
      if (!vehicleDetailsData?.registerationNo) {
        return ColorConstants.red;
      } else {
        return ColorConstants.primaryPurple;
      }
    } else {
      if (
        !vehicleDetailsData?.vehicleRegisteration?.front ||
        !vehicleDetailsData?.vehicleRegisteration?.back
      ) {
        return ColorConstants.red;
      } else {
        return ColorConstants.primaryPurple;
      }
    }
  };

  const buttonDisableHandler = () => {
    if (apiShouldCall) {
      return true;
    } else {
      return false;
    }
  };

  const documentSubmitHandler = () => {
    const vehiclePicturesFirst = vehicleDetailsData?.vehiclePicture?.first;
    const vehiclePicturesSecond = vehicleDetailsData?.vehiclePicture?.second;

    const VehicleFirst =
      typeof vehiclePicturesFirst == 'string'
        ? vehiclePicturesFirst
        : vehiclePicturesFirst && imageNameHandler(vehiclePicturesFirst);
    const VehicleSecond =
      typeof vehiclePicturesSecond == 'string'
        ? vehiclePicturesSecond
        : vehiclePicturesSecond && imageNameHandler(vehiclePicturesSecond);

    const vehicleRegisterationFront =
      typeof vehicleDetailsData?.vehicleRegisteration?.front == 'string'
        ? vehicleDetailsData?.vehicleRegisteration?.front
        : imageNameHandler(vehicleDetailsData?.vehicleRegisteration?.front);
    const vehicleRegisterationBack =
      typeof vehicleDetailsData?.vehicleRegisteration?.back == 'string'
        ? vehicleDetailsData?.vehicleRegisteration?.back
        : imageNameHandler(vehicleDetailsData?.vehicleRegisteration?.back);

    const formData = new FormData();
    formData.append('image1', VehicleFirst);
    formData.append('image2', VehicleSecond);
    formData.append('vehicle_document_front', vehicleRegisterationFront);
    formData.append('vehicle_document_back', vehicleRegisterationBack);
    formData.append('vehicle_id', VehicleType);
    formData.append('vehicle_number', vehicleDetailsData?.registerationNo);
    formData.append('data_type', 'vehicle_details');
    userDocumentUpdateHandler(formData);
    // analytics().logEvent('signupDocuments');
  };

  const checkVehicleDetsilsField = () => {    
    if (
      !vehicleDetailsData?.vehiclePicture?.first ||
      !vehicleDetailsData?.vehiclePicture?.second ||
      !vehicleDetailsData?.vehicleRegisteration?.front ||
      !vehicleDetailsData?.vehicleRegisteration?.back ||
      vehicleDetailsData?.registerationNo == ''
    ) {
      setApiShouldCall(false);
    } else {
      setApiShouldCall(true);
    }  
  }

  const inputTextHandler = (txt:string) => {
    vehicleDetailsData.registerationNo = txt;
    setVehicleDetailsData({...vehicleDetailsData});
    checkVehicleDetsilsField();
  }

  return (
    <GestureHandlerRootView style={styles.container}>
      <Header title={t('vehicleDetails')} navigation={navigation} />
      {showImageModal && (
        <ImageModal
          type={'document'}
          onImagePickHandler={onImagePickHandler}
          onClose={() => setShowImageModal(false)}
          visible={showImageModal}
        />
      )}
      <ScrollView contentContainerStyle={{flexGrow: 1}}>
        <View style={styles.innerContainer}>

          <DropDown
            selectedItemColor={ColorConstants.black}
            labelStyle={{color: ColorConstants.black}}
            label={t('selectVehicleType')}
            value={VehicleType}
            setValue={setVehicleType}
            setOpen={setOpen}
            setItems={setVehiclesList}
            onChangeValue={() => {}}
            onSelectItem={checkVehicleDetsilsField}
            items={vechilesList}
            open={open}
            placeholder={'Please select your vehicle type'}
          />

          <Input
            inLineStyle={{
              borderColor: imageContainerColorHandler('regNo'),
            }}
            labelStyle={{color: documentHeadingColorHandler('regNo')}}
            value={vehicleDetailsData?.registerationNo}
            onChangeText={(text: string) => inputTextHandler(text)}
            label={t('regNo')}
            placeholder={'000 - 0000'}
          />
          <View style={styles.detailsContainer}>
            <View style={styles.headingContainer}>
              <Text
                style={[
                  styles.heading,
                  {color: documentHeadingColorHandler('vehiclePic')},
                ]}>
                {t('vehiclePic')}{' '}
              </Text>
            </View>
            <View
              style={[
                styles.imageContainer,
                {borderColor: imageContainerColorHandler('vehiclePic')},
              ]}>
              <DocumentImageThumb
                deletePicture={() =>
                  onDeletePictureHandler('first', 'vehiclePic')
                }
                onPress={() => onImagePickerClicKHandler('first', 'vehiclePic')}
                type={'first'}
                image={vehicleDetailsData?.vehiclePicture?.first}
              />
              <DocumentImageThumb
                deletePicture={() =>
                  onDeletePictureHandler('second', 'vehiclePic')
                }
                onPress={() =>
                  onImagePickerClicKHandler('second', 'vehiclePic')
                }
                type={'second'}
                image={vehicleDetailsData?.vehiclePicture?.second}
              />
            </View>
          </View>

          <View style={styles.detailsContainer}>
            <View style={styles.headingContainer}>
              {/* <Text style={styles.heading}>
                {t('vehicleReg')} {t('frontandBack')}
              </Text> */}
              <Text
                style={[
                  styles.heading,
                  {color: documentHeadingColorHandler('vehicleReg')},
                ]}>
                {t('vehicleReg')}
                <Text style={styles.subHeading}>{t('frontandBack')}</Text>
              </Text>
            </View>
            <View
              style={[
                styles.imageContainer,
                {borderColor: imageContainerColorHandler('vehicleReg')},
              ]}>
              <DocumentImageThumb
                deletePicture={() =>
                  onDeletePictureHandler('front', 'registeration')
                }
                onPress={() =>
                  onImagePickerClicKHandler('front', 'registeration')
                }
                type={'front'}
                image={vehicleDetailsData?.vehicleRegisteration?.front}
              />
              <DocumentImageThumb
                deletePicture={() =>
                  onDeletePictureHandler('back', 'registeration')
                }
                onPress={() =>
                  onImagePickerClicKHandler('back', 'registeration')
                }
                type={'back'}
                image={vehicleDetailsData?.vehicleRegisteration?.back}
              />
            </View>
          </View>
          {/* <DocumentBar
            selected={false}
            title={t('vehiclePhoto')}
            onPress={() =>
              navigation.navigate('DocumentUpload', {type: 'vehiclePhoto'})
            }
          />
          <DocumentBar
            selected={false}
            title={t('vehicleRegisteration')}
            onPress={() =>
              navigation.navigate('DocumentUpload', {
                type: 'vehicleRegisteration',
              })
            }
          /> */}

          {/* <DocumentImageThumb /> */}
        </View>
      </ScrollView>
      <View style={styles.buttonContainer}>
        <Button
          loadingStatus={isLoading}
          disabled={buttonDisableHandler() ? false : true}
          onPress={() => {
            documentSubmitHandler();
          }}
          text={t('submit')}
          type="primaryPurple"
          size="large"
        />
      </View>
    </GestureHandlerRootView>
  );
};

export default VehicleDetails;
