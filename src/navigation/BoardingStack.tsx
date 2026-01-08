// In App.js in a new project

import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import LanguageSelect from '../screens/LanguageSelect/LanguageSelect';
import Login from '../screens/Login/Login';
import Verification from '../screens/Verification/Verification';
import PersonalDetails from '../screens/PersonalDetails/PersonalDetails';
import DocumentUpload from '../screens/DocumentUpload/DocumentUpload';
import VehicleDetails from '../screens/VehicleDetails/VehicleDetails';
import Interview from '../screens/Interview/Interview';
import OnBoardingScreen from '../screens/OnBoarding/OnBoardingScreen';
import InterviewScheduled from '../screens/InterviewScheduled/InterviewScheduled';
import {AccountStatus} from './AppNavigation';
import {useAppSelector} from '../hooks/useDispatch';
import PendingApproval from '../screens/OnBoarding/PendingApproval';
import Approval from '../screens/Approval/Approval';

const BoardingStack = createNativeStackNavigator();

function BoardingStackComp() {
  const reducerData = useAppSelector(state => state.userReducer);
  const accountStatus: AccountStatus = reducerData?.auth?.account_status;
  const profileComplete = reducerData?.auth?.is_profile_completed;

  return (
    <BoardingStack.Navigator
      initialRouteName="OnBoardingScreen"
      screenOptions={{headerShown: false}}>
      {profileComplete == '1' &&
      (accountStatus == 'pending') ? (
        <BoardingStack.Screen name="Interview" component={PendingApproval} />
      ) : (accountStatus == 'under_review') ? ( 
        <BoardingStack.Screen name="Approval" component={Approval} />
      ): (
        <>
          <BoardingStack.Screen
            name="PersonalDetails"
            component={PersonalDetails}
          />
          <BoardingStack.Screen
            name="DocumentUpload"
            component={DocumentUpload}
          />
          <BoardingStack.Screen
            name="VehicleDetails"
            component={VehicleDetails}
          />
          <BoardingStack.Screen name="InterviewScreen" component={Interview} />
          <BoardingStack.Screen
            name="OnBoardingScreen"
            component={OnBoardingScreen}
          />

          <BoardingStack.Screen
            name="InterviewScheduled"
            component={InterviewScheduled}
          />
        </>
      )}
    </BoardingStack.Navigator>
  );
}

export default BoardingStackComp;
