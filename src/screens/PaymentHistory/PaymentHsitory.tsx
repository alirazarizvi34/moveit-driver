import React, {useState} from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';
import SegmentedTab from '../../components/SegmentedControlTab/SegmentedTab';
import {AppImages} from '../../constants/AppImages';
import {ColorConstants} from '../../constants/ColorConstants';
import {AppFonts} from '../../constants/AppFonts';
import Header from '../../components/Header/Header';
import {useTranslation} from 'react-i18next';
import Button from '../../components/Button/Button';
import SingleImageShowModal from '../../components/SingleImageShowModal/SingleImageShowModal';
import {AppConstants} from '../../constants/AppConstants';
import getStyles from './styles';
import PaymentSubmittedList from '../../components/PaymentSubmittedList/PaymentSubmittedList';
import PaymentSettledList from '../../components/PaymentSettledList/PaymentSettledList';

const submittedObj = [
  {
    id: '1',
    date: '19/04/2022',
    time: '09:30 pm',
    status: 'pending',
    image:
      'https://moveit-s3-staging.s3.us-east-2.amazonaws.com/items/kvfEGfVxLo.jpeg',
  },
  {
    id: '2',
    date: '20/05/2022',
    time: '02:30 pm',
    status: 'rejected',
    image:
      'https://moveit-s3-staging.s3.us-east-2.amazonaws.com/items/kvfEGfVxLo.jpeg',
  },
  {
    id: '3',
    date: '23/04/2022',
    time: '08:30 pm',
    status: 'approved',
    image:
      'https://moveit-s3-staging.s3.us-east-2.amazonaws.com/items/kvfEGfVxLo.jpeg',
  },
  {
    id: '4',
    date: '23/04/2022',
    time: '08:30 pm',
    status: 'approved',
    image:
      'https://moveit-s3-staging.s3.us-east-2.amazonaws.com/items/kvfEGfVxLo.jpeg',
  },
  {
    id: '5',
    date: '23/04/2022',
    time: '08:30 pm',
    status: 'approved',
    image:
      'https://moveit-s3-staging.s3.us-east-2.amazonaws.com/items/kvfEGfVxLo.jpeg',
  },
  {
    id: '6',
    date: '23/04/2022',
    time: '08:30 pm',
    status: 'approved',
    image:
      'https://moveit-s3-staging.s3.us-east-2.amazonaws.com/items/kvfEGfVxLo.jpeg',
  },
  {
    id: '7',
    date: '23/04/2022',
    time: '08:30 pm',
    status: 'approved',
    image:
      'https://moveit-s3-staging.s3.us-east-2.amazonaws.com/items/kvfEGfVxLo.jpeg',
  },
  {
    id: '8',
    date: '23/04/2022',
    time: '08:30 pm',
    status: 'approved',
    image:
      'https://moveit-s3-staging.s3.us-east-2.amazonaws.com/items/kvfEGfVxLo.jpeg',
  },
  {
    id: '9',
    date: '23/04/2022',
    time: '08:30 pm',
    status: 'approved',
    image:
      'https://moveit-s3-staging.s3.us-east-2.amazonaws.com/items/kvfEGfVxLo.jpeg',
  },
];

interface Props {
  navigation: any;
  submittedObj: object;
}
const PaymentHsitory: React.FC<Props> = ({navigation}) => {
  const {t, i18n} = useTranslation();
  const styles = getStyles(i18n.language);
  const [imageModal, setImageModal] = useState<boolean>(false);
  const [image, setImage] = useState<string | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<0 | 1>(0);

  const imageModalHandler = (image: string) => {
    setImage(image);
    setImageModal(true);
  };
  const onCloseImageModal = () => {
    setImageModal(false);
  };

  return (
    <View style={styles.container}>
      <Header navigation={navigation} title={t('Payment History')} />
      <View style={styles.segmentTabView}>
        <SegmentedTab
          selectedIndex={selectedIndex}
          setSelectedIndex={setSelectedIndex}
        />
      </View>

      {selectedIndex == 0 ? (
        <FlatList
          data={submittedObj}
          keyExtractor={item => item?.id}
          renderItem={({item}) => (
            <PaymentSubmittedList
              item={item}
              imageModalHandler={image => imageModalHandler(image)}
            />
          )}
        />
      ) : (
        <FlatList
          data={AppConstants.settledPayments}
          // keyExtractor={item => item?.id}
          renderItem={({item, index}) => (
            <PaymentSettledList
              onPress={image => imageModalHandler(image)}
              amount={item.value}
              date={item.date}
              type={item.type}
              key={index}
            />
          )}
        />
      )}

      <View style={styles.buttonView}>
        <Button
          // onPress={submit}
          type={'secondaryYellow'}
          size={'large'}
          text={t('newPayment')}
        />
      </View>

      {imageModal && image && (
        <SingleImageShowModal
          visible={imageModal}
          image={image}
          onClose={onCloseImageModal}
        />
      )}
    </View>
  );
};

export default PaymentHsitory;
