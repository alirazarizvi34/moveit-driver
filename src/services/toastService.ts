import Toast from 'react-native-simple-toast';

class ToastService {
  shortToast = (msg: string) => {
    Toast.show(`${msg}`, Toast.SHORT);
  };

  longToast = (msg: string) => {
    Toast.show(`${msg}`, Toast.LONG);
  };
}

export default new ToastService();
