// VideoPlayer.js
import React, { useRef, useState, useEffect, Ref, memo } from 'react';
import {
    View,
    StyleSheet,
    Dimensions,
    TouchableOpacity,
    Image,
    ActivityIndicator,
} from 'react-native';
import Video from 'react-native-video';

import { moderateScale } from 'react-native-size-matters';
import { AppImages } from '../../constants/AppImages';



interface Props {
    source: any
}

const VideoPlayer: React.FC<Props> = ({ source }) => {
    const videoRef = useRef<any>(null);
    const [paused, setPaused] = useState(true);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);

    const togglePlayPause = () => {
        setPaused(!paused);
    };

    const onProgress = (data: any) => {
        setCurrentTime(data.currentTime);
    };

    const onLoad = (data: any) => {
        setDuration(data.duration);

    };

    //if controls are enabled this will be used===
    // const handleSliderValueChange = (value) => {
    //   videoRef.current.seek(value);
    //   setCurrentTime(value);
    // };
    const onVideoEnd = () => {
        setCurrentTime(0);
        videoRef.current.seek(0);
        setPaused(true)
    };
    return (
        // <View style={styles.container}>
        <React.Fragment>
            <TouchableOpacity onPress={togglePlayPause} style={styles.playBtn}>
                <Image
                    resizeMode="contain"
                    source={paused ? AppImages.playIcon : AppImages.pauseIcon}
                    style={styles.playIcon}
                />
            </TouchableOpacity>

            <Video
                ref={videoRef}
                // onVideoBuffer={}
                onBuffer={() => console.log('This is bueffer')}
                onEnd={onVideoEnd}
                source={source}
                paused={paused}
                onProgress={onProgress}
                onLoad={onLoad}
                resizeMode="contain"
                style={styles.video}
            />
            {/* <VideoControls
        paused={paused}
        togglePlayPause={togglePlayPause}
        currentTime={currentTime}
        onSliderValueChange={handleSliderValueChange}
        duration={duration}
      /> */}
        </React.Fragment>
        // </View>
    );
};

const height = Dimensions.get('window').height;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        // backgroundColor: 'red',
        // height:300,
        justifyContent: 'center',
        alignContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: moderateScale(10),
        // backgroundColor: 'white',
    },
    video: {
        borderRadius: moderateScale(10),
        // paddingBottom: 20,
        // backgroundColor: 'red',
        // flex: 1,
        // alignSelf: 'center',
        height: height / 2,
        // width
        // height:300,
    },
    loader: {
        zIndex: 99999999,
        top: 0,
        left: 0,
        right: 0,

        position: 'absolute',
    },
    playBtn: {
        // position: 'absolute',
        zIndex: 99999999,
        // position:"a"

        position: 'absolute',
        top: '40%',
        right: '45%',
        // bottom: 0,
        bottom: '40%',
        left: '45%',
    },
    playIcon: {
        height: moderateScale(50),
        width: moderateScale(50),
    },
});

export default memo(VideoPlayer)
