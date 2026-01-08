// In App.js in a new project


import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from '../screens/Home/Home';
import Profile from '../screens/Profile/Profile';
import UpdateProfile from '../screens/UpdateProfile/UpdateProfile';
import MyMoves from '../screens/MyMoves/MyMoves';
import MoveDetails from '../screens/MoveDetails/MoveDetails';
import MyAccount from '../screens/MyAccount/MyAccount';
import VehicleDetails from '../screens/VehicleDetails/VehicleDetails';
import PersonalDetails from '../screens/PersonalDetails/PersonalDetails';
import DocumentUpload from '../screens/DocumentUpload/DocumentUpload';
import UploadReceipt from '../screens/UploadReceipt/UploadReceipt';
import PaymentHsitory from '../screens/PaymentHistory/PaymentHsitory';
import Moves from '../screens/Moves/Moves';
import OnBoardingScreen from '../screens/OnBoarding/OnBoardingScreen';

import MyEarnings from '../screens/MyEarnings/MyEarnings';
import MoveRequests from '../screens/MovesRequests/MoveRequests';
import RequestDetails from '../screens/RequestDetail/RequestDetails';
import { useAppSelector } from '../hooks/useDispatch';
import ManualRideDetails from '../screens/ManualRideDetails/ManualRideDetails';
import { get } from 'lodash';
import StartRide from '../screens/StartRide/StartRide';
const HomeStack = createNativeStackNavigator();

function HomeStackComp() {
  const reducerData = useAppSelector(state => state.userReducer)
  const manualRide = get(reducerData, "manualRide", false)

  return (
    <HomeStack.Navigator
      initialRouteName="Home"
      screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="Home" component={Home} />
      {/* <HomeStack.Screen name="ManualRideRequest" component={ManualRideDetails} /> */}
      {/* <HomeStack.Screen component={StartRide} name='StartRide' /> */}
      <HomeStack.Screen name="Profile" component={Profile} />
      <HomeStack.Screen name="UpdateProfile" component={UpdateProfile} />
      <HomeStack.Screen component={MoveRequests} name="MoveRequests" />
      <HomeStack.Screen component={RequestDetails} name="RequestDetails" />

      <HomeStack.Screen name="UploadReceipt" component={UploadReceipt} />
      <HomeStack.Screen name="PaymentHsitory" component={PaymentHsitory} />
      <HomeStack.Screen name="MyMoves" component={MyMoves} />
      <HomeStack.Screen name="VehicleDetails" component={VehicleDetails} />
      <HomeStack.Screen name="PersonalDetails" component={PersonalDetails} />
      <HomeStack.Screen name="DocumentUpload" component={DocumentUpload} />
      <HomeStack.Screen name="MoveDetails" component={MoveDetails} />
      <HomeStack.Screen name="MyAccount" component={MyAccount} />
      <HomeStack.Screen name="MyEarnings" component={MyEarnings} />
      <HomeStack.Screen name="Moves" component={Moves} />
      <HomeStack.Screen name="OnBoardingScreen" component={OnBoardingScreen} />
    </HomeStack.Navigator>
  );
}

export default HomeStackComp;
