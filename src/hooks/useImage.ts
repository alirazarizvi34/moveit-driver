import {useState} from 'react';
import ImagePicker, {ImageOrVideo} from 'react-native-image-crop-picker';

export interface mediaObjectType {
  id: number;
  media_key: any;
  media_type: 'image' | 'video' | string;
  url: string;
}

const imageExtensionHandler = (type: string) => {
  const imagesTypes = type.split('/');
  if (Array.isArray(imagesTypes)) {
    return imagesTypes[imagesTypes.length - 1];
  }
};

const useImage = () => {
  const nameHandler = (image: ImageOrVideo) => {
    return (
      new Date().getTime().toString() + '.' + imageExtensionHandler(image?.mime)
    );
  };
  const [userImage, setUserImage] = useState<ImageOrVideo | null>(null);
  const openGallery = (
    type?: 'photo' | 'video',
    height?: number,
    width?: number,
  ) => {
    ImagePicker.openPicker({
      width: width ?? 300,
      height: height ?? 300,
      compressImageQuality: 0.5,
      compressImageMaxHeight: 720,
      compressImageMaxWidth: 720,
      mediaType: type ?? 'photo',
      cropping: type == 'video' ? false : true,
    })
      .then((image: ImageOrVideo) => {
        if (image) {
          setUserImage(image);
        }
      })
      .catch(error => {
        if (error?.code === 'E_PICKER_CANCELLED') {
          return false;
        }
      });
  };
  // };P
  const openCam = (
    type?: 'photo' | 'video',
    height?: number,
    width?: number,
  ) => {
    ImagePicker.openCamera({
      width: width ?? 300,
      height: height ?? 300,
      compressImageQuality: 0.5,
      mediaType: type ?? 'photo',
      cropping: type == 'video' ? false : true,
    })
      .then(image => {
        if (image) {
          setUserImage(image);
        }
      })
      .catch(error => {
        if (error?.code === 'E_PICKER_CANCELLED') {
          return false;
        }
      });
  };

  const imageNameHandler: any = (image: ImageOrVideo) => {
      const imageData = {
        uri: image?.path,
        type: image?.mime,
        name: nameHandler(image),
        size: image?.size,
        width: image?.width,
      };
      return imageData;
  };
  return {openGallery, openCam, userImage, imageNameHandler};
};

export default useImage;
