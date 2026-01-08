import React, { memo, useState } from 'react';
import { View, TouchableOpacity, Image, StyleSheet, Text ,Linking} from 'react-native';
import { useTranslation } from 'react-i18next';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { AppImages } from '../../constants/AppImages';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';
import { AppFonts } from '../../constants/AppFonts';
import { ColorConstants } from '../../constants/ColorConstants';
import { useNavigation } from '@react-navigation/native';
import { AppConstants } from '../../constants/AppConstants';
import { useSelector } from 'react-redux';

interface Props {
  title?: string;

  skipButton?: boolean;
  notificationBell?: boolean;
  navigation?: any;
  customerCareBtn?: boolean;
  home?: boolean;
  onBackPress?: () => void
}
const Header: React.FC<Props> = ({
  title,
  skipButton,
  home,
  customerCareBtn,
  navigation,
  onBackPress
}) => {
  const { t, i18n } = useTranslation();
  const { canGoBack } = useNavigation();
  const reducerData = useSelector((state: any) => state.userReducer);
  const support_no = reducerData?.bootmeUpData?.support_no;
  const [getLoader, setLoader] = useState(false);
  const userCanGoBack = canGoBack();
  const goBack = () => {
    if (onBackPress) {
      onBackPress()
    } else {

      navigation.goBack();
    }
  };
  const styles = getStyles(i18n.language);

  const openWhatsapp = () => {
    Linking.openURL(
        'http://api.whatsapp.com/send?phone=' + support_no,
    );
};

  return (
    <View style={styles.mainContainer}>
      <View style={styles.iconContainer}>
        {navigation && !home && (userCanGoBack || onBackPress) && (
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.navigationView}
            onPress={goBack}>
            <Icon name="keyboard-arrow-left" size={35} color={ColorConstants.primaryPurple} />
          </TouchableOpacity>
        )}
        {navigation && home && <TouchableOpacity onPress={() => navigation.navigate("Profile")} activeOpacity={AppConstants.activeOpacity}>

          <Image style={styles.menuIcon} resizeMode="contain" source={AppImages.menuIcon} />

        </TouchableOpacity>}
      </View>
      <View style={styles.titleContainer}>
        {title ? (
          <Text style={styles.titleStyle}> {title} </Text>
        ) : !home && (
          <Image source={AppImages.horizontalLine} style={styles.logo} />
        )}
      </View>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center'}}>
        {skipButton && (
          <TouchableOpacity activeOpacity={AppConstants.activeOpacity} >
            <Text style={styles.skipStyle}>{t('skip')}</Text>
          </TouchableOpacity>
        )}
        {customerCareBtn && <TouchableOpacity onPress={openWhatsapp} style={styles.customerCareBtn}>
        <Image source={AppImages.customerCare} resizeMode='contain' style={styles.customerCareIcon} />
      </TouchableOpacity>}
      </View>
      <View style={styles.homeContainer}>
        {home && <Text style={styles.homeHeading}>{t("moveit")}{" "}<Text style={styles.partnerLabel}>{t("partner")}</Text></Text>}
      </View>
      {/* {customerCareBtn && <TouchableOpacity style={styles.customerCareBtn}>
        <Image source={AppImages.customerCare} resizeMode='contain' style={styles.customerCareIcon} />
      </TouchableOpacity>} */}
    </View>
  );
};
export default memo(Header);

const getStyles = (language: string) =>
  StyleSheet.create({
    mainContainer: {
      flexDirection: 'row',
      paddingHorizontal: moderateScale(12),
      height: moderateScale(78),
      elevation: 5,
      backgroundColor: '#F7EDFF',
    },
    customerCareBtn: {
      backgroundColor: ColorConstants.secondaryYellow,
      height: moderateScale(36),
      width: moderateScale(36),
      borderRadius: moderateScale(20),
      alignSelf: "center",
      justifyContent: "center",
      alignContent: "center",
      alignItems: "center",
    },
    customerCareIcon: {
      height: moderateScale(20),
      width: moderateScale(20)
    },
    cancelRideComponentText: {
      lineHeight:
        language === 'urdu'
          ? moderateVerticalScale(26)
          : moderateVerticalScale(15),
      fontSize: language === 'urdu' ? scale(14) : scale(12),
      fontFamily:
        language === 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsRegular,
    },
    cancelRideComponentBtn: {
      backgroundColor: ColorConstants.white,
      width: scale(62),
      height: scale(24),
    },
    backButton: {
      height: moderateScale(40),
      width: moderateScale(40),
    },
    logo: {
      height: moderateScale(24),
      width: moderateScale(104),
    },
    menuIcon: {
      height: moderateScale(24),
      width: moderateScale(24),
    },
    notificationIcon: {
      height: moderateScale(30),
      width: moderateScale(30),
    },
    iconContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    iconView: {
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: ColorConstants.babyPink,
    },
    skipStyle: {
      color: ColorConstants.white,
      textDecorationLine: 'underline',
    },
    titleContainer: {
      flex: 3,
      alignItems: 'center',
      justifyContent: 'center',
    },
    titleStyle: {
      color: ColorConstants.primaryPurple,
      fontFamily:
        language === 'urdu'
          ? AppFonts.jameelNooriNastaleeq
          : AppFonts.poppinsBold,
      fontSize: language === 'urdu' ? scale(24) : scale(18),
      lineHeight:language == 'urdu' ? moderateScale(24 * 1.26): moderateScale(22),
      paddingTop:language == 'urdu' ? moderateScale(24 - (24 * 0.76)) : moderateScale(5),
    },
    navigationView: {
      justifyContent: 'center',
      alignItems: 'center',
      width: moderateScale(42),
      height: moderateScale(42),
    },
    homeContainer: {
      justifyContent: "center",
    },
    homeHeading: {
      fontSize: language == "urdu" ? scale(32) : scale(20),
      fontFamily: language == "urdu" ? AppFonts.jameelNooriNastaleeq : AppFonts.poppinsMedium,
      lineHeight:language == 'urdu' ? moderateScale(32 * 1.26): moderateScale(22),
      paddingTop:language == 'urdu' ? moderateScale(32 - (32 * 0.76)) : moderateScale(6),
      color: ColorConstants.primaryPurple,
    },
    partnerLabel: {
      color: ColorConstants.secondaryYellow
    }
  });
