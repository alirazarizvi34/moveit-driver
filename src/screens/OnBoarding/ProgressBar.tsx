import { View, Text, StyleSheet } from 'react-native';
import React, { memo } from 'react';
import { moderateScale } from 'react-native-size-matters';
import * as Progress from 'react-native-progress';
import { ColorConstants } from '../../constants/ColorConstants';
import { userDetails, vehicleDetails } from './OnBoardingScreen';

type value = { value: any }
interface Props {
  Array: value[];
  progressCount: number

}
const ProgressBar: React.FC<Props> = ({ Array, progressCount }) => {




  // const progressHandler = (value: any) => {

  //   const currentType = typeof (value)

  //   if (currentType == "string") {
  //     if (value !== "") {
  //       return 1
  //     } else {
  //       return 0
  //     }
  //   } else if (currentType == "object") {
  //     if (value?.hasOwnProperty("first") && value?.hasOwnProperty("second")) {
  //       if (value.first !== null ||value.second !== null) {
  //         return 1

  //       }  else {
  //         return 0
  //       }

  //     } else if (value?.hasOwnProperty("front") || value?.hasOwnProperty("back")) {

  //       if (value.front !== null && value.back !== null) {

  //         return 1

  //       } else if (value.front || value.back) {
  //         return 0.5

  //       } else {
  //         return 0
  //       }

  //     } else {
  //       if (value) {
  //         return 1
  //       } else {
  //         return 0
  //       }
  //     }
  //   }

  //   // if(docu)
  // }
  const progressArray = [1, 2, 3, 4, 5, 6, 7, 8];
  const progressHandler = (progress: number) => {
    if (progress < progressCount) {
      return 1;
    } else if (progress == progressCount || progress == 1) {
      return 0.55;
    }else {
      return 0;
    }
  };

  return (
    <View style={styles.container}>
      {progressArray.map((progress, index) => (
        <Progress.Bar
          height={10}
          progress={progressHandler(progress)}
          animated={false}
          key={index}
          width={30}
          color="orange"
          style={styles.progressBar}
        />
      ))}
    </View>
  );
};

export default memo(ProgressBar);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignContent: 'space-between',
    paddingVertical: moderateScale(5),
    // marginVertical: moderateScale(5)/,
  },
  progressBar: {
    // width: moderateScale(50),
    // // backgroundColor: 'orange',
    // height: moderateScale(10),
    // borderRadius: moderateScale(10),
    borderRadius: moderateScale(10),
    backgroundColor: ColorConstants.lightGray,
    borderWidth: 0,
    marginHorizontal: moderateScale(3),
    // marginVertical:moderateScale(10)
  },
});
