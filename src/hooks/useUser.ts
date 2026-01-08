import {View, Text} from 'react-native';
import React, {useState} from 'react';
import {useAppDispatch} from './useDispatch';
import {SetUserLoggin, USER_IS_LOGOUT} from '../redux/actions';
import {useSelector} from 'react-redux';
import {NavigationProp, useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import authService from '../services/authService';

export interface authData {
  access_token: string;
  admin_approved: 0 | 1;
  doc_status: 0 | 1;
  driver: driver;
  driver_docs: driverDocs[];
  email: string;
  id: number;
  is_profile_completed: string;
  role: string;
  token: string;
  username: string;
}

export interface userBasicInfo {}

export interface driver {}
export interface driverDocs {}

export type RootStackParamList = {
  OnBoardingScreen: {} | undefined;
};
const useUser = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [isLoading, setIsLoading] = useState(false);
  const reducerData = useSelector((state: any) => state.userReducer);

  const logUserHandler = (authData: authData) => {
    dispatch(SetUserLoggin(authData));
    AsyncStorage.setItem('auth', JSON.stringify(authData));
    if (authData.admin_approved == 1) {
      navigation.navigate('OnBoardingScreen');
    }
  };

  const logoutUserHandler = () => {
    setIsLoading(true);
    authService
      .logoutUser()
      .then(res => {
        setIsLoading(false);
        dispatch({type: USER_IS_LOGOUT});
      })
      .catch(err => {
        setIsLoading(false);
      });
  };
  return {logUserHandler, logoutUserHandler, isLoading};
};

export default useUser;
