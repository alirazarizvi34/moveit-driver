import {setLanguage} from '../redux/actions/index';
import {useAppDispatch, useAppSelector} from './useDispatch';
import {useTranslation} from 'react-i18next'; // Replace with the correct import for your i18n library
import {useCallback} from 'react';
import {useNavigation} from '@react-navigation/native';

const useLanguage = () => {
  const dispatch = useAppDispatch();
  const reducerData = useAppSelector(state => state.userReducer);
  const language = reducerData?.auth?.language;
  const {i18n} = useTranslation();
  const navigation = useNavigation;

  const changeLanguageHandler = useCallback(
    (language: any) => {
      dispatch(setLanguage(language));
      i18n.changeLanguage(language);
    },
    [dispatch, i18n],
  );

  const checkLanguageHandler = () => {
    if (language) {
      changeLanguageHandler(language);
    }
  };

  return {changeLanguageHandler, checkLanguageHandler};
};

export default useLanguage;
