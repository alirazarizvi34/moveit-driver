// In App.js in a new project

import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import RideJourney from '../screens/RideJourney/RideJourney';
import Invoice from '../screens/Invoice/Invoice';
import MoveRequests from '../screens/MovesRequests/MoveRequests';
import MoveDetails from '../screens/MoveDetails/MoveDetails';
import RequestDetails from '../screens/RequestDetail/RequestDetails';
import StartRide from '../screens/StartRide/StartRide';
import { get } from 'lodash';
import { useAppSelector } from '../hooks/useDispatch';
import Home from '../screens/Home/Home';
import ManualRideDetails from '../screens/ManualRideDetails/ManualRideDetails';

const RideStack = createNativeStackNavigator();

function RideStackComp() {
  const reducerData = useAppSelector(state => state.userReducer)
  const manualRide = get(reducerData, "manualRide", false)
  const currentRideStatus = get(reducerData, "currentRideStatus", "")

  return (
    <RideStack.Navigator
      // initialRouteName="MoveRequests"
      screenOptions={{ headerShown: false }}>

      {/* <RideStack.Screen component={Home} name="Home" /> */}
      {manualRide && <RideStack.Screen component={ManualRideDetails} name="ManualRideRequest" />}
      {currentRideStatus == "accepted" ?
        (
          <>
            <RideStack.Screen component={StartRide} name='StartRide' />
            <RideStack.Screen component={RideJourney} name="RideJourney" />
          </>
          
        ) :
        currentRideStatus == "finalised" ? (
          <>
            <RideStack.Screen component={Invoice} name="Invoice" />
            <RideStack.Screen component={MoveRequests} name="MoveRequests" />
          </>

        )
          :
          (<>
            <RideStack.Screen component={RideJourney} name="RideJourney" />
            <RideStack.Screen component={StartRide} name='StartRide' />
            {!manualRide&&<RideStack.Screen component={MoveRequests} name="MoveRequests" />}
            <RideStack.Screen component={Invoice} name="Invoice" />
            <RideStack.Screen component={RequestDetails} name="RequestDetails" />

          </>)
      }
    </RideStack.Navigator >
  );
}

export default RideStackComp;
