// In App.js in a new project

import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {useSelector} from 'react-redux';
import Login from '../screens/Login/Login';
import LanguageSelect from '../screens/LanguageSelect/LanguageSelect';
import Verification from '../screens/Verification/Verification';


const AuthStack = createNativeStackNavigator();

function AuthStackComp() {
  const reducerData = useSelector((state: any) => state.userReducer);
  const getLanguage = reducerData?.language;
  
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      {!getLanguage &&
      <AuthStack.Screen name="LanguageSelect" component={LanguageSelect} />
      }
      <AuthStack.Screen name="Login" component={Login} />
      <AuthStack.Screen name="Verification" component={Verification} />
    </AuthStack.Navigator>
  );
}

export default AuthStackComp;