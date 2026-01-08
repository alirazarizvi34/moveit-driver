import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';

import getStyles from './styles';
import Header from '../../components/Header/Header';
import { useTranslation } from 'react-i18next';
import AvatarCard from '../../components/AvatarCard/AvatarCard';
import { AppConstants } from '../../constants/AppConstants';
import { AppImages } from '../../constants/AppImages';
import Button from '../../components/Button/Button';
import ProfileNavigationCard from '../../components/ProfileNavigationCard/ProfileNavigationCard';
import BalanceCard from '../../components/BalanceCard/BalanceCard';
import { version } from '../../../package.json';
import LanguageSelectModal from '../../components/LanguageSelectModal/LanguageSelectModal';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useAppSelector } from '../../hooks/useDispatch';
import { get } from 'lodash';
import useUser from '../../hooks/useUser';
import useNetInfo from '../../hooks/useNetInfo';
import NoInternetModal from '../../components/NoInternetModal/NoInternetModal';
import toastService from '../../services/toastService';
import LoaderModal from '../../components/LoaderModal/LoaderModal';

interface Props {
  navigation: any;
}
const Profile: React.FC<Props> = ({ navigation }) => {
  const { t, i18n } = useTranslation();
  const reducerData = useAppSelector(state => state.userReducer);
  const account_payable = reducerData?.ridesInfo?.account_payable;
  const { netInfo } = useNetInfo(navigation);
  const userName = get(reducerData, 'auth.name', '');
  const userNumber = get(reducerData, 'auth.username', '');
  const userImage = get(reducerData, 'auth.avatar', '');
  const styles = getStyles(i18n.language);
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [loader, setLoader] = useState(false);

  const { logoutUserHandler, isLoading } = useUser();

  const accountDeletionHandler = () => {
    setLoader(true),
      setTimeout(() => {
        setLoader(false);
      }, 1500);
    setTimeout(() => {
      toastService.shortToast(AppConstants.toastMessages.accountDeleteMessage);
    }, 1800);
  };
  const balanceCardHandler = () => {
    return Math.sign(account_payable) == 1 ? 'negative' : 'positive'
  }
  return (
    <GestureHandlerRootView style={styles.container}>
      <Header navigation={navigation} title={t('settings')} />
      {loader && <LoaderModal load={loader} />}
      {showLanguageModal && (
        <LanguageSelectModal
          navigation={navigation}
          title={t('selectLanguage')}
          mode="light"
          buttonType="primaryPurple"
          onLanguageChange={() => setShowLanguageModal(false)}
          visible={showLanguageModal}
          onClose={() => setShowLanguageModal(false)}
        />
      )}
      <ScrollView>
        <View style={styles.innerContainer}>
          <View style={styles.detailsContainer}>
            <AvatarCard image={userImage} />
            <Text style={styles.title}>{userName}</Text>
            <Text style={styles.number}>+{userNumber}</Text>
            <View style={styles.buttonContainer}>
              <Button
                size="mini"
                onPress={() => {
                  navigation.navigate('UpdateProfile');
                }}
                type="primaryPurple"
                text={t('updateProfile')}
                shape={'rounded'}
              />
            </View>
          </View>
          <View style={styles.navigationsCardContainer}>
            <ProfileNavigationCard
              onPress={() => {
                navigation.navigate('MyAccount');
              }}
              language={i18n.language}
              icon={AppImages.mapIcon}
              title={t('myAccounts')}
            />
            <ProfileNavigationCard
              onPress={() => {
                navigation.navigate('MyMoves');
              }}
              icon={AppImages.navigationIcon}
              title={t('myMoves')}
              language={i18n.language}
            />
            <ProfileNavigationCard
              onPress={() => { navigation.navigate('MyEarnings') }}
              language={i18n.language}
              icon={AppImages.dollarIcon}
              title={t('myEarnings')}
            />
            <ProfileNavigationCard
              onPress={() => setShowLanguageModal(true)}
              icon={AppImages.languageIcon}
              language={i18n.language}
              title={t('language')}
            />
            {/* <ProfileNavigationCard
              onPress={() => {}}
              language={i18n.language}
              icon={AppImages.timeIcon}
              title={t('paymentHistory')}
            /> */}
            <ProfileNavigationCard
              onPress={() => { }}
              icon={AppImages.documentIcon}
              language={i18n.language}
              title={t('termsAndCondition')}
            />
           
          </View>
          <View style={styles.balanceContainer}>
            <BalanceCard
              balance={account_payable}
              state={balanceCardHandler()}
            />
          </View>
          <View style={styles.bottomContainer}>
            <Button
              loadingStatus={isLoading}
              text={t('logout')}
              type="primaryPurple"
              shape="rounded"
              size="small"
              onPress={logoutUserHandler}
            />
          </View>
          <View style={styles.accountDeleteContainer}>
            <TouchableOpacity
              activeOpacity={AppConstants.activeOpacity}
              onPress={accountDeletionHandler}>
              <Text style={styles.accountDeleteText}>
                {t('request_account_delete')}
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.appVersionContainer}>
            <Text style={styles.appversionText}>App Version {version}</Text>
          </View>
        </View>
      </ScrollView>
      {!netInfo && <NoInternetModal visible={true} />}
    </GestureHandlerRootView>
  );
};

export default Profile;
