import {useState, useRef, useEffect} from 'react';
import NetInfo from '@react-native-community/netinfo';

const useNetInfo = (navigation:any) => {
    const netInfoSubscriptionRef = useRef<any>(null);
    const [netInfo, setNetInfo] = useState<boolean | null>(true);

    useEffect(() => {
        const blurListener = navigation.addListener('blur', () => {
          // Function to be executed when the screen loses focus
          if (netInfoSubscriptionRef.current) {
            netInfoSubscriptionRef.current();
            netInfoSubscriptionRef.current = null;
          }
        });
        const focusListener = navigation.addListener('focus', () => {
          // Function to be executed when the screen gains focus
          if (!netInfoSubscriptionRef.current) {
            netInfoSubscriptionRef.current = NetInfo.addEventListener(state => {
              // Function to be executed when network connectivity changes
              setNetInfo(state?.isInternetReachable);
            });
          }
        });
      }, [navigation]);
  
  return {netInfo};
};

export default useNetInfo;