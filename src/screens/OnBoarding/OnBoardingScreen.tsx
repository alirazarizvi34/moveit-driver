import { View, Text, ScrollView, BackHandler } from 'react-native';
import React, { useState, useCallback, useEffect } from 'react';
import getStyles from './styles';
import Header from '../../components/Header/Header';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import ImageModal from '../../components/ImageModal/ImageModal';
import LinearGradient from 'react-native-linear-gradient';
import { ColorConstants } from '../../constants/ColorConstants';
import TextFormComponent from './TextFormComponent';
import ProgressBar from './ProgressBar';
import PictureComponent from './PictureComponent';
import DocumentComponent from './DocumentComponent';
import MultiPictures from './MultiPictures';
import { AppImages } from '../../constants/AppImages';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import DropDownComponent from './DropDownComponent';
import Interview from '../Interview/Interview';
import AsyncStorage from '@react-native-async-storage/async-storage';
import useNetInfo from '../../hooks/useNetInfo';
import onboardingService from '../../services/onboardingService';
import toastService from '../../services/toastService';
import { useAppDispatch, useAppSelector } from '../../hooks/useDispatch';
import useImage from '../../hooks/useImage';
import analytics from '@react-native-firebase/analytics';

import useOnboarding from '../../hooks/useOnboarding';
import { getOnboardingData, SetUserLoggin } from '../../redux/actions';
import { get, reduce } from 'lodash';
import NoInternetModal from '../../components/NoInternetModal/NoInternetModal';

interface Props {
  navigation: any;
}
export interface userDetails {
  userFullName: string;
  profilePicture: any | null;
  cnic: { front: any | null; back: any | null };
  drivingLicense: { front: any; back: any | null };
}

export interface vehicleDetails {
  vehicleType: string;
  vehicleRegNum: string;
  vehiclePictures: { first: any | null; second: any | null };
  vehicleRegisteration: { front: any | null; back: any | null };
}
export type documentType =
  | 'userFullName'
  | 'profile'
  | 'cnicFront'
  | 'cnicBack'
  | 'DlFront'
  | 'DlBack'
  | 'vehicleFirstPic'
  | 'vehicleSecondPic'
  | 'vehicleRegisterationFront'
  | 'vehicleRegisterationBack'
  | 'vehicleType'
  | 'vehicleNumber'
  | 'interview';

type currentScreen = 'personalDetails' | "vehicleDetails" | "approvalPending" | "interview"

export interface onBoardingData {
  data_type: onBoardingDataType;

  name?: string;
  avatar?: string;
  doc_type?: 'cnic' | 'driving_license' | 'vehicle_document';
  front?: any;
  back?: any;
  vehicle_id?: number;
  vehicle_number?: string;
  image1?: string;
  image2?: string;
  time_slot_id?: number;
  schedule?: string;
}

export interface vehicle {
  id: number;
  dimensions: string;
  est_fare: number;
  image: string;
  item_suggestions: string;
  name: string;
  vehicle_type: string;
}

export type onBoardingDataType =
  | 'profile_data'
  | 'personal_docs'
  | 'vehicle_details'
  | 'interview_details';
const OnBoardingScreen: React.FC<Props> = ({ navigation }) => {
  const { t, i18n } = useTranslation();
  const styles = getStyles({ language: i18n.language });
  const reducerData = useAppSelector(state => state.userReducer);
  const isFocused = useIsFocused();
  const { imageNameHandler } = useImage();
  const {
    cnicFrontIndex,
    cnicBackIndex,
    drivingLicenseFrontIndex,
    drivingLicenseBackIndex,
    vehicleDocumentFrontIndex,
    vehicleDocumentBackIndex,
    backNavigationHandler,
    pictureComponentBtnNameHandler,
    cnicComponentBtnNameHandler,
    drivingLicenseCompBtnNameHandler,
    vehiclePictureBtnNameHandler,
    vehicleRegPictureBtnNameHandler,
    getUserOnboardingDataHandler,
    onboardingProgressHandler,
    setApiShouldCall,
    apiShouldCall,
  } = useOnboarding();
  const { netInfo } = useNetInfo(navigation);
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useAppDispatch();
  const [showImageModal, setShowImageModal] = useState(false);
  const [currentDocumentType, setCurrentDocumentType] =
    useState<documentType>('userFullName');
  const [userPersonalDetails, setUserPersonalDetails] = useState<userDetails>({
    userFullName: '',
    profilePicture: null,
    cnic: { front: null, back: null },
    drivingLicense: { front: null, back: null },
  });
  const [open, setOpen] = useState(false);
  const [vechilesList, setVehiclesList] = useState<vehicle[]>([]);
  const [currentStep, setCurrentStep] = useState<documentType>('userFullName');
  const [currentProgress, setCurrentProgress] = useState(0)
  const [userVehicleDetails, setUserVehicleDetails] = useState({
    vehicleType: '',
    vehicleRegNum: '',
    vehiclePictures: { first: null, second: null },
    vehicleRegisteration: { front: null, back: null },
  });
  const [currentScreen, setCurrentScreen] = useState<currentScreen>("personalDetails")
  const [VehicleType, setVehicleType] = useState<string | null>(
    reducerData?.onboardingData?.user_vehicle?.vehicle_id ?? null,
  );

  useEffect(() => {
    getCurrentVehiclesListHandler();
  }, []);

  useEffect(() => {
    getUserOnboardingDataHandler();
  }, [])

  useEffect(() => {
    userPersonalDetailsDataHandler();
    driverDocumentsDataHandler();
    vehicleDetailsDataHandler();
  }, [reducerData]);

  useEffect(() => {
    if (isFocused) {
      BackHandler.addEventListener('hardwareBackPress', () =>
        onBackPressHandler(currentStep),
      );
    } else {
      BackHandler.removeEventListener('hardwareBackPress', () =>
        onBackPressHandler(currentStep),
      );
    }
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', () =>
        onBackPressHandler(currentStep),
      );
    };
  }, [isFocused, currentStep]);

  const getCurrentVehiclesListHandler = () => {
    onboardingService
      .getAlLVehicles()
      .then(({ data }) => {
        setVehiclesList(data?.data);
      })
      .catch(err => { });
  };

  const onBackPressHandler = useCallback(
    (state: string) => {
      const navigateToScreen = backNavigationHandler(state);
      if (navigateToScreen) {
        setCurrentStep(navigateToScreen);

        if (navigateToScreen == "vehicleRegisterationBack") {
          setCurrentScreen("vehicleDetails")
        } else if (navigateToScreen == "DlBack") {
          setCurrentScreen("personalDetails")
        }
      }
      return true;
    },
    [currentStep],
  );

  const onDocumentPressHandler = (document: documentType) => {
    setShowImageModal(true);
    setCurrentDocumentType(document);
  };

  const userPersonalDetailsDataHandler = () => {
    const name = get(reducerData, 'onboardingData.name', '');
    const profilePicture = get(reducerData, 'onboardingData.avatar', '');
    if (name) {
      userPersonalDetails.userFullName = name;
    }
    if (profilePicture) {
      userPersonalDetails.profilePicture = profilePicture;
    }
    setUserPersonalDetails({ ...userPersonalDetails });
  };
  const onImagePickHandler = (image: any) => {
    setShowImageModal(false);
    switch (currentDocumentType) {
      case 'profile':
        userPersonalDetails.profilePicture = image;
        break;

      case 'DlFront':
        userPersonalDetails.drivingLicense.front = image;
        break;

      case 'DlBack':
        userPersonalDetails.drivingLicense.back = image;
        break;

      case 'cnicFront':
        userPersonalDetails.cnic.front = image;
        break;

      case 'cnicBack':
        userPersonalDetails.cnic.back = image;
        break;

      case 'vehicleFirstPic':
        userVehicleDetails.vehiclePictures.first = image;
        break;
      case 'vehicleSecondPic':
        userVehicleDetails.vehiclePictures.second = image;
        break;
      case 'vehicleRegisterationBack':
        userVehicleDetails.vehicleRegisteration.back = image;
        break;
      case 'vehicleRegisterationFront':
        userVehicleDetails.vehicleRegisteration.front = image;
      default:
        break;
    }
    setUserPersonalDetails({ ...userPersonalDetails });
    setUserVehicleDetails({ ...userVehicleDetails });
  };

  const onUserRegisterationChangeHandler = useCallback((value: string) => {
    userVehicleDetails.vehicleRegNum = value;
    setUserVehicleDetails({ ...userVehicleDetails });
  }, []);

  const onVehicleTypeChange = useCallback((value: string) => {
    userVehicleDetails.vehicleType = value;
    setUserVehicleDetails({ ...userVehicleDetails });
  }, []);

  const onUserNameChange = useCallback((value: string) => {
    setUserPersonalDetails({ ...userPersonalDetails, userFullName: value });
  }, []);

  const objectToArrayConverter = useCallback((object: any) => {
    const array = Object.keys(object).map(val => {
      return {
        value: object[val],
      };
    });
    return array;
  }, []);

  const userAuthObjectDataHandler = (data: any) => {
    const authData = { ...reducerData.onboardingData, ...data };
    dispatch(getOnboardingData(authData));
  };

  const userOnBoardingDataUpdateHandler = (
    userData: any,
    stepToGo?: documentType,
  ) => {
    setIsLoading(true);
    const headers = {
      'Content-Type': 'multipart/form-data;',
    };
    onboardingService
      .boarding(userData, headers)
      .then((res: any) => {        
        setIsLoading(false);
        if (res.data.success) {
          userAuthObjectDataHandler(res?.data?.data);
        }
        toastService.shortToast(res?.data?.message);
        if (stepToGo) {

          setCurrentStep(stepToGo);
        } else {
          getUserOnboardingDataHandler();
        }
      })
      .catch(err => {    
        setIsLoading(false);
      });
  };

  const onProfileDetailsHandler = () => {
    const image =
      typeof userPersonalDetails?.profilePicture == 'string'
        ? userPersonalDetails?.profilePicture
        : imageNameHandler(userPersonalDetails?.profilePicture);

    const profileFormData = new FormData();
    profileFormData.append('avatar', image);
    profileFormData.append('name', userPersonalDetails?.userFullName);
    profileFormData.append('data_type', 'profile_data');

    const reducerName = reducerData?.onboardingData?.name;
    const reducerAvatar = reducerData?.onboardingData?.avatar;

    if (
      image == reducerAvatar &&
      userPersonalDetails?.userFullName == reducerName
    ) {
      setCurrentStep('cnicFront');
    } else {
      analytics().logEvent('signupProfile');

      userOnBoardingDataUpdateHandler(profileFormData, 'cnicFront');
    }
  };

  const onCnicDocumentPressHandler = () => {
    const front =
      typeof userPersonalDetails?.cnic?.front == 'string'
        ? userPersonalDetails?.cnic?.front
        : imageNameHandler(userPersonalDetails?.cnic?.front);
    const back =
      typeof userPersonalDetails?.cnic?.back == 'string'
        ? userPersonalDetails?.cnic?.back
        : imageNameHandler(userPersonalDetails?.cnic?.back);

    const driverDocuments = reducerData?.onboardingData?.driver_documents;

    if (
      cnicFrontIndex() !== -1 &&
      cnicBackIndex() !== -1 &&
      userPersonalDetails?.cnic?.front ==
      driverDocuments[cnicFrontIndex()]?.path &&
      userPersonalDetails?.cnic?.back == driverDocuments[cnicBackIndex()]?.path
    ) {
      setCurrentStep('DlFront');
    } else {
      const cnicFormData = new FormData();
      cnicFormData.append('front', front);
      cnicFormData.append('back', back);
      cnicFormData.append('data_type', 'personal_docs');
      cnicFormData.append('doc_type', 'cnic');
      analytics().logEvent('signupDocuments');
      userOnBoardingDataUpdateHandler(cnicFormData, 'DlFront');
    }
  };

  const onDrivingLicensePressHandler = () => {
    const front =
      typeof userPersonalDetails?.drivingLicense?.front == 'string'
        ? userPersonalDetails?.drivingLicense?.front
        : imageNameHandler(userPersonalDetails?.drivingLicense?.front);
    const back =
      typeof userPersonalDetails?.drivingLicense?.back == 'string'
        ? userPersonalDetails?.drivingLicense?.back
        : imageNameHandler(userPersonalDetails?.drivingLicense?.back);

    const driverDocuments = reducerData?.onboardingData?.driver_documents;
    if (
      drivingLicenseFrontIndex() !== -1 &&
      drivingLicenseBackIndex() !== -1 &&
      userPersonalDetails?.drivingLicense?.front ==
      driverDocuments[drivingLicenseFrontIndex()]?.path &&
      userPersonalDetails?.drivingLicense?.back ==
      driverDocuments[drivingLicenseBackIndex()]?.path
    ) {
      setCurrentStep('vehicleType');
      setCurrentScreen("vehicleDetails");
    } else {
      const drivingLicenseFormData = new FormData();
      drivingLicenseFormData.append('front', front);
      drivingLicenseFormData.append('back', back);
      drivingLicenseFormData.append('data_type', 'personal_docs');
      drivingLicenseFormData.append('doc_type', 'driving_license');
      analytics().logEvent('signupDocuments');
      userOnBoardingDataUpdateHandler(drivingLicenseFormData, 'vehicleType');
      setCurrentScreen("vehicleDetails")
    }
  };

  const onVehicleDetailsRequestHandler = () => {    
    const vehiclePicturesFirst = userVehicleDetails?.vehiclePictures?.first;
    const vehiclePicturesSecond = userVehicleDetails?.vehiclePictures?.second;

    const image1 =
      typeof vehiclePicturesFirst == 'string'
        ? vehiclePicturesFirst
        : vehiclePicturesFirst && imageNameHandler(vehiclePicturesFirst);
    const image2 =
      typeof vehiclePicturesSecond == 'string'
        ? vehiclePicturesSecond
        : vehiclePicturesSecond && imageNameHandler(vehiclePicturesSecond);

    const reducerImage1 = reducerData?.onboardingData?.user_vehicle?.image1;
    const reducerImage2 = reducerData?.onboardingData?.user_vehicle?.image2;
    const reducerVehicleRegNum = reducerData?.onboardingData?.user_vehicle?.vehicle_number;
    if (
      reducerImage1 == userVehicleDetails?.vehiclePictures?.first &&
      reducerImage2 == userVehicleDetails?.vehiclePictures?.second &&
      VehicleType == reducerData?.onboardingData?.user_vehicle?.vehicle_id &&
      reducerVehicleRegNum == userVehicleDetails?.vehicleRegNum
    ) { 
      setCurrentStep('vehicleRegisterationFront');
    } else {
      const vechiclesFormData = new FormData();
      vechiclesFormData.append('data_type', 'vehicle_details');
      vechiclesFormData.append('vehicle_id', userVehicleDetails?.vehicleType);
      vechiclesFormData.append(
        'vehicle_number',
        userVehicleDetails?.vehicleRegNum,
      );
      if (vehiclePicturesFirst && vehiclePicturesSecond) {
        vechiclesFormData.append('image1', image1);
        vechiclesFormData.append('image2', image2);
      } else if (vehiclePicturesFirst) {
        vechiclesFormData.append('image1', image1);
        userVehicleDetails.vehiclePictures.second = null;
      } else {
        vechiclesFormData.append('image1', image2);
        userVehicleDetails.vehiclePictures.second = null;
        userVehicleDetails.vehiclePictures.first = image2;
      }
      analytics().logEvent('signupDocuments');
      userOnBoardingDataUpdateHandler(
        vechiclesFormData,
        'vehicleRegisterationFront',
      );
    }
  };

  const onVehicleDocumentsRequestHandler = () => {
    const front =
      typeof userVehicleDetails?.vehicleRegisteration?.front == 'string'
        ? userVehicleDetails?.vehicleRegisteration?.front
        : imageNameHandler(userVehicleDetails?.vehicleRegisteration?.front);
    const back =
      typeof userVehicleDetails?.vehicleRegisteration?.back == 'string'
        ? userVehicleDetails?.vehicleRegisteration?.back
        : imageNameHandler(userVehicleDetails?.vehicleRegisteration?.back);

    const driverDocuments = reducerData?.onboardingData?.driver_documents;

    if (
      vehicleDocumentFrontIndex() !== -1 &&
      vehicleDocumentBackIndex() !== -1 &&
      userVehicleDetails.vehicleRegisteration.front ==
      driverDocuments[vehicleDocumentFrontIndex()]?.path &&
      userVehicleDetails.vehicleRegisteration.back ==
      driverDocuments[vehicleDocumentBackIndex()]?.path
    ) {
      setCurrentStep('interview');
      setCurrentScreen("interview");
    } else {
      const vehicleDocumentsData = new FormData();
      vehicleDocumentsData.append('front', front);
      vehicleDocumentsData.append('back', back);
      vehicleDocumentsData.append('data_type', 'personal_docs');
      vehicleDocumentsData.append('doc_type', 'vehicle_document');
      userOnBoardingDataUpdateHandler(vehicleDocumentsData, 'interview');
      setCurrentScreen("interview");
    }
  };

  const driverDocumentsDataHandler = () => {
    const driverDocuments = get(reducerData, 'onboardingData.driver_documents', []);
    if (cnicFrontIndex() !== -1) {
      userPersonalDetails.cnic.front = driverDocuments[cnicFrontIndex()]?.path;
    }
    if (cnicBackIndex() !== -1) {
      userPersonalDetails.cnic.back = driverDocuments[cnicBackIndex()]?.path;
    }
    if (drivingLicenseFrontIndex() !== -1) {
      userPersonalDetails.drivingLicense.front =
        driverDocuments[drivingLicenseFrontIndex()]?.path;
    }
    if (drivingLicenseBackIndex() !== -1) {
      userPersonalDetails.drivingLicense.back =
        driverDocuments[drivingLicenseBackIndex()]?.path;
    }
    if (vehicleDocumentFrontIndex() !== -1) {
      userVehicleDetails.vehicleRegisteration.front =
        driverDocuments[vehicleDocumentFrontIndex()]?.path;
    }
    if (vehicleDocumentBackIndex() !== -1) {
      userVehicleDetails.vehicleRegisteration.back =
        driverDocuments[vehicleDocumentBackIndex()]?.path;
    }
  };

  const vehicleDetailsDataHandler = () => {
    const reducerVehicleType = reducerData?.onboardingData?.user_vehicle?.vehicle_id;
    const reducerVehicleNumber =
      reducerData?.onboardingData?.user_vehicle?.vehicle_number;
    const reducerFirstImage = reducerData?.onboardingData?.user_vehicle?.image1;
    const reducerSecondImage = reducerData?.onboardingData?.user_vehicle?.image2;

    if (reducerVehicleType) {
      userVehicleDetails.vehicleType = reducerVehicleType;
      setVehicleType(reducerVehicleType)
    }
    if (reducerVehicleNumber) {
      userVehicleDetails.vehicleRegNum = reducerVehicleNumber;
    }
    if (reducerFirstImage) {
      userVehicleDetails.vehiclePictures.first = reducerFirstImage;
    }
    if (reducerSecondImage) {
      userVehicleDetails.vehiclePictures.second = reducerSecondImage;
    }
    setUserVehicleDetails({ ...userVehicleDetails });
  };

  const onInterviewPressHandler = (schedule: string) => {
    const interviewFormData = new FormData();
    interviewFormData.append('schedule', schedule);
    interviewFormData.append('data_type', 'interview_details');
    analytics().logEvent('interviewSchedule');

    userOnBoardingDataUpdateHandler(interviewFormData)
  };

  const currentStepHandler = () => {
    switch (currentStep) {
      case 'userFullName':
        return (
          <TextFormComponent
            onPress={() => {
              setCurrentStep('profile');

            }}
            label={t('enterYourFullName')}
            placeholder="Muhammad Sajid"
            onChangeValue={onUserNameChange}
            value={userPersonalDetails?.userFullName}
          />
        );
      case 'profile':
        return (
          <PictureComponent
            onSubmitPress={onProfileDetailsHandler}
            image={userPersonalDetails?.profilePicture}
            isLoading={isLoading}
            onCloseModal={() => setShowImageModal(false)}
            onImagePickHandler={onImagePickHandler}
            showImageModal={showImageModal}
            onImagePress={() => onDocumentPressHandler('profile')}
            buttonName={pictureComponentBtnNameHandler(userPersonalDetails)}
          />
        );

      case 'cnicFront':
        return (
          <DocumentComponent
            dummyImage={AppImages?.cnicFront}
            title={t('uploadCnicFront')}
            onPress={() => {
              onDocumentPressHandler('cnicFront');
            }}
            onSubmitPress={() => setCurrentStep('cnicBack')}
            picture={userPersonalDetails?.cnic?.front}
            buttonName={t('next')}
          />
        );

      case 'cnicBack':
        return (
          <DocumentComponent
            dummyImage={AppImages?.cnicBack}
            title={t('uploadCnicBack')}
            onPress={() => {
              onDocumentPressHandler('cnicBack');
            }}
            onSubmitPress={onCnicDocumentPressHandler}
            picture={userPersonalDetails?.cnic?.back}
            loadingState={isLoading}
            buttonName={cnicComponentBtnNameHandler(userPersonalDetails)}
          />
        );

      case 'DlFront':
        return (
          <DocumentComponent
            dummyImage={AppImages?.dlFront}
            title={t('uploadDlFront')}
            onPress={() => {
              onDocumentPressHandler('DlFront');
            }}
            onSubmitPress={() => setCurrentStep('DlBack')}
            picture={userPersonalDetails?.drivingLicense?.front}
            buttonName={t('next')}
          />
        );

      case 'DlBack':
        return (
          <DocumentComponent
            dummyImage={AppImages?.dlBack}
            title={t('uploadDlBack')}
            onSubmitPress={onDrivingLicensePressHandler}
            onPress={() => {
              onDocumentPressHandler('DlBack');
              // setCurrentScreen("vehicleDetails")
            }}
            picture={userPersonalDetails?.drivingLicense.back}
            loadingState={isLoading}
            buttonName={drivingLicenseCompBtnNameHandler(userPersonalDetails)}
          />
        );

      case 'vehicleType':
        return (
          <DropDownComponent
            setVehicleType={setVehicleType}
            value={VehicleType}
            setOpen={setOpen}
            open={open}
            setItems={setVehiclesList}
            items={vechilesList}
            placeholder={'Please select your vehicle type'}
            onChangeValue={onVehicleTypeChange}
            onPress={() => setCurrentStep('vehicleNumber')}
            label={t('selectVehicleType')}
            buttonName={t('next')}
          />
        );

      case 'vehicleNumber':
        return (
          <TextFormComponent
            label={t('enterVehicleReg')}
            value={userVehicleDetails?.vehicleRegNum}
            placeholder="HJL - 6518"
            onPress={() => setCurrentStep('vehicleFirstPic')}
            dummyPicture={AppImages?.numPlate}
            onChangeValue={onUserRegisterationChangeHandler}
          />
        );

      case 'vehicleFirstPic':
        return (
          <MultiPictures
            loadingState={isLoading}
            onSubmitPress={onVehicleDetailsRequestHandler}
            firstPic={userVehicleDetails?.vehiclePictures?.first}
            onFirstPicPress={() => onDocumentPressHandler('vehicleFirstPic')}
            onSecondPicPress={() => onDocumentPressHandler('vehicleSecondPic')}
            secondPic={userVehicleDetails?.vehiclePictures?.second}
            dummyImage={AppImages?.vehicleShehzore}
            buttonName={vehiclePictureBtnNameHandler(userVehicleDetails)}
          />
        );

      case 'vehicleRegisterationFront':
        return (
          <DocumentComponent
            dummyImage={AppImages?.vehicleRegisterationFront}
            onSubmitPress={() => setCurrentStep('vehicleRegisterationBack')}
            title={t('uploadFrontVehicleReg')}
            onPress={() => {
              onDocumentPressHandler('vehicleRegisterationFront');
            }}
            picture={userVehicleDetails?.vehicleRegisteration?.front}
            buttonName={t('next')}
          />
        );

      case 'vehicleRegisterationBack':
        return (
          <DocumentComponent
            onSubmitPress={onVehicleDocumentsRequestHandler}
            dummyImage={AppImages?.vehicleRegisterationBack}
            title={t('uploadBackVehicleReg')}
            onPress={() => {
              onDocumentPressHandler('vehicleRegisterationBack');
              // setCurrentScreen("interview")

            }}
            picture={userVehicleDetails?.vehicleRegisteration?.back}
            loadingState={isLoading}
            buttonName={vehicleRegPictureBtnNameHandler(userVehicleDetails)}
          />
        );

      case 'interview':
        return (
          <Interview
            onSubmit={onInterviewPressHandler}
            loadingState={isLoading}
            navigation={navigation}
          />
        );
      default:
        break;
    }
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={styles.container}>
        <LinearGradient
          start={{ x: 0, y: 0.8 }} end={{ x: 0, y: 1.0 }}
          colors={[ColorConstants.white, ColorConstants.gradientPurple]}
          style={styles.container}>
          {showImageModal && (
            <ImageModal
              type={currentDocumentType !== 'profile' ? 'document' : undefined}
              onImagePickHandler={onImagePickHandler}
              onClose={() => setShowImageModal(false)}
              visible={showImageModal}
            />
          )}
          <Header
            onBackPress={
              currentStep == 'userFullName'
                ? undefined
                : () => onBackPressHandler(currentStep)
            }
            title={t(currentScreen)}
            navigation={navigation}
          />
          <View style={styles.progressContainer}>
            <ProgressBar progressCount={onboardingProgressHandler(currentStep)} Array={objectToArrayConverter(userPersonalDetails)} />
            {/* <ProgressBar Array={objectToArrayConverter(userVehicleDetails)} /> */}
          </View>
          {currentStepHandler()}
        </LinearGradient>
      </View>
      {!netInfo && <NoInternetModal visible={true} />}
    </GestureHandlerRootView>
  );
};

export default OnBoardingScreen;