import React, {memo} from 'react';
import {View} from 'react-native';

const Badge = () => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        right: 5,
        top: 5,
        zIndex: 1,
      }}>
        <View style={{   width: 15,
    height: 15,
    borderRadius: 50,
    backgroundColor: 'red',}} />
    </View>
  );
};
export default memo(Badge);
