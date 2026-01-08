import { View, Image, StyleSheet, Dimensions } from 'react-native';
import React from 'react';
import { moderateScale } from 'react-native-size-matters';
import VideoPlayer from './VideoPlayer';
import { ColorConstants } from '../../constants/ColorConstants';


interface Props {
    media: any
}
const ModalMediaContainer: React.FC<Props> = ({ media }) => {
    return (
        <View style={styles.container}>
            {media?.media_type == 'video' ? (
                <View style={styles.imageContainer}>
                    <View style={styles.innerContainer}>
                        <VideoPlayer
                            source={{ uri: media?.image }}
                        //left this link for further testing
                        // source={{
                        //   uri:
                        //     'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
                        // }}
                        />
                    </View>
                </View>
            ) : (
                <View style={styles.imageContainer}>
                    <View style={styles.innerContainer}>
                        <Image
                            style={styles.userImage}
                            // resizeMode={"contain"}
                            source={{ uri: media?.image }}
                        />
                    </View>
                </View>
            )}
        </View>
    );
}

const height = Dimensions.get('window').height;
const width = Dimensions.get('window').width;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignContent: 'center',
        alignItems: 'center',
    },
    videoContainer: {
        height: '100%',
        width: '100%',
    },
    innerContainer: {
        borderWidth: 1,
        borderRadius: moderateScale(10),
        borderColor: ColorConstants.primaryPurple,

        height: height / 2,

        // flex: 1,
        backgroundColor: 'black',
    },
    imageContainer: {
        height: height / 2,
        paddingHorizontal: moderateScale(10),
        borderRadius: moderateScale(10),
        width: width,
    },
    userImage: {
        height: height / 2,
        borderRadius: moderateScale(10),
        width: '100%',
    },
    playBtn: {
        position: 'absolute',
        zIndex: 999999,
    },
    PlayIcon: {
        height: moderateScale(50),
        width: moderateScale(50),
    },
});

export default ModalMediaContainer