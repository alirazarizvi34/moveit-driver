import {View, Text, FlatList} from 'react-native';
import React from 'react';
import getStyles from './styles';
import EarningCard, {cardData} from '../../components/EarningCard/EarningCard';
import {AppConstants} from '../../constants/AppConstants';
import Header from '../../components/Header/Header';
import {useTranslation} from 'react-i18next';

interface Props {
  navigation: any;
  route: {
    params: {
      cardData: cardData;
    };
  };
}
const Moves: React.FC<Props> = ({navigation, route}) => {
  const {t, i18n} = useTranslation();
  const styles = getStyles(i18n.language);

  const {moveDate, totalMoves} = route.params.cardData;

  return (
    <View style={styles.container}>
      <Header title={t('Moves')} navigation={navigation} />
      <View style={styles.topBar}>
        <Text style={styles.topBarLabel}>
          {t('date')}: <Text style={styles.topbarValue}>{moveDate}</Text>
        </Text>
      </View>
      <View style={styles.innerContainer}>
        <View style={styles.topContainer}>
          <Text style={styles.totalMoveText}>{t('totalMoves')}</Text>
          <Text style={styles.totalMoveText}>{totalMoves}</Text>
        </View>
        <FlatList
          showsVerticalScrollIndicator={false}
          data={AppConstants.myEarningsData}
          renderItem={({item, index}) => {
            return (
              <EarningCard
                key={index}
                cardData={item}
                onPress={() =>
                  navigation.navigate('MoveDetails', {
                    params: item.rideData,
                  })
                }
                mini
              />
            );
          }}
        />
      </View>
    </View>
  );
};

export default Moves;
