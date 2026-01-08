import { View, Text, StyleSheet, Image } from 'react-native'
import React, { memo } from 'react'
import { markerType } from '../../screens/MoveDetails/types';
import DropPinCount from '../DropPinCount/DropPinCount';
import { useTranslation } from 'react-i18next';
import { AppImages } from '../../constants/AppImages';
import { moderateScale, scale } from 'react-native-size-matters';
import { AppFonts } from '../../constants/AppFonts';
import { ColorConstants } from '../../constants/ColorConstants';


interface Props {
    index?: number;
    marker: markerType
}
const MarkerRow: React.FC<Props> = ({ marker, index }) => {

    const { i18n, t } = useTranslation()

    const styles = getStyles(i18n.language)
    return (
        <View key={index} style={styles.markerContainer}>
            <View style={styles.markerHeadingContainer}>

                <View>
                    {marker.type == "p" ? <Image source={AppImages.mapPin} resizeMode='contain' style={styles.mapIcon} /> :
                        index && <DropPinCount number={index} />}
                </View>
                <View>
                    <Text style={styles.markerLabel}>{t(marker.type == "p" ? "pickup" : "dropOff")}</Text>
                </View>
            </View>
            <View>
                <Text style={styles.markerValue}>{marker.title}</Text>
            </View>
        </View>
    )
}

export default memo(MarkerRow);


const getStyles = (language: string) => StyleSheet.create({
    markerContainer: {
        paddingHorizontal: moderateScale(12),
        paddingVertical: moderateScale(12),
    },
    mapIcon: {
        height: moderateScale(17),
        width: moderateScale(16),
    },
    markerHeadingContainer: {
        flexDirection: language == 'urdu' ? 'row-reverse' : 'row',
        // alignItems: 'center',
        alignContent: "center"
    },
    markerLabel: {
        marginLeft: language == 'urdu' ? undefined : moderateScale(10),
        marginRight: language == 'urdu' ? moderateScale(10) : undefined,
        fontSize: language == 'urdu' ? scale(16) : scale(14),
        fontFamily:
            language == 'urdu'
                ? AppFonts.jameelNooriNastaleeq
                : AppFonts.poppinsMedium,
        lineHeight: language == 'urdu' ?  moderateScale(16 * 1.25) : moderateScale(20),
    },
    markerValue: {
        fontSize: scale(12),
        color: ColorConstants.primaryPurple,
        fontFamily:AppFonts.poppinsRegular
    },
})