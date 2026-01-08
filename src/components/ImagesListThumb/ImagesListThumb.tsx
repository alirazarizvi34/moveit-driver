import { View, Text, Image, StyleSheet } from 'react-native';
import React, { memo } from 'react';
import { moderateScale } from 'react-native-size-matters';

import { AppImages } from '../../constants/AppImages';
import { ColorConstants } from '../../constants/ColorConstants';


interface Props {
    mediaList: any[]
}
const ImagesRowThumb: React.FC<Props> = ({ mediaList }) => {
    return (
        <View style={styles.container}>
            {Array.isArray(mediaList) &&
                mediaList.map((media, index) => (
                    <View key={index} style={styles.imageContainer}>
                        {media?.media_type == 'video' && (
                            <Image
                                source={AppImages.playIcon}
                                resizeMode="center"
                                style={styles.playIcon}
                            />
                        )}
                        <Image source={{ uri: media?.url }} style={styles.media} />
                    </View>
                ))}
        </View>
    );
}


export default memo(ImagesRowThumb)

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
    },
    imageContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: moderateScale(3),
        borderWidth: 1,
        borderColor: ColorConstants.primaryPurple,
        backgroundColor: ColorConstants.white,
        overflow: 'hidden',
        height: moderateScale(19),
        width: moderateScale(19),
        marginLeft: moderateScale(-10),
    },
    media: {
        height: moderateScale(19),
        width: moderateScale(19),
    },
    playIcon: {
        height: 15,
        width: 15,
        position: 'absolute',
    },
});
