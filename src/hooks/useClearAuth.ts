import {View, Text} from 'react-native';
import React from 'react';
import {useAppDispatch} from './useDispatch';
import {USER_IS_LOGOUT} from '../redux/actions';
import toastService from '../services/toastService';

const useClearAuth = () => {
  const dispatch = useAppDispatch();
  const clearAuthData = () => {
    dispatch({type: USER_IS_LOGOUT});
    // toastService.
  };
  return {clearAuthData};
};

export default useClearAuth;
