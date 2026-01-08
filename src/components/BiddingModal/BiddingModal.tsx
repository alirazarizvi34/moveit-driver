import { View, Text, StyleSheet, Dimensions, Modal, ScrollView } from 'react-native'
import React from 'react'
import { ColorConstants } from '../../constants/ColorConstants'
import { moderateScale, moderateVerticalScale, scale } from 'react-native-size-matters'
import { AppFonts } from '../../constants/AppFonts'
import { useTranslation } from 'react-i18next'
import Input from '../Input/Input'
import Button from '../Button/Button'
import * as Yup from 'yup'
import { useFormik } from 'formik'
import BottomModalContainer from '../BottomModalContainer/BottomModalContainer'
import { rideData } from '../../hooks/useRides'
import rideRequestService from '../../services/rideRequestService'
import { get } from 'lodash'
import { useAppSelector } from '../../hooks/useDispatch'
import TextInputWithBottomBorder from '../InputWithBottomBorder/InputWithBottomBorder'
import IconMaterial from 'react-native-vector-icons/MaterialCommunityIcons'


interface Props {
  visible: boolean;
  onClose: () => void;
  title: string;
  currentRide: rideData | null;
  onSendRequestHandler: (id: number, amount: string) => void;
  loadingState: boolean

}


const BiddingModal: React.FC<Props> = ({ onClose, visible, title, currentRide, onSendRequestHandler, loadingState }) => {
  const userReducer = useAppSelector(state => state.userReducer)
  const getDriverBidThreshold = get(userReducer, "bootmeUpData.upper_bid_threshold", 0)

  const initialValues = {
    biddingAmount: `${currentRide?.about_ride?.bidding_amount}`,
  };
  let maxAmount: number;

  if (currentRide) {
    maxAmount = rideRequestService.maxBidding(getDriverBidThreshold, parseFloat(currentRide?.about_ride?.bidding_amount.toString()));
  }

  let minAmount = 0

  if (currentRide) {
    minAmount = currentRide.about_ride.bidding_amount

  }

  const validationSchema = () => Yup.object().shape({
    biddingAmount: Yup.number()
      .label('Amount')
      .min(minAmount, `Please enter amount greater than ${minAmount - 1}`)
      .max(maxAmount, `Please enter amount less than ${maxAmount + 1}`)
      .required('Please enter bidding amount'),
  });

  const onSubmit = () => {
    if (maxAmount < parseFloat(values?.biddingAmount)) {
      formik.setErrors({
        biddingAmount: i18n.language === 'urdu' ? `براہ کرم PKR ${maxAmount} کی کم از کم رقم درج کریں۔` : `Please enter amount less than PKR ${maxAmount}`,
      });
      return;
    }
    if (currentRide) {
      onSendRequestHandler(currentRide.id, values?.biddingAmount)
    }
  }


  const formik = useFormik({
    // This props help when the state value change to re-render formik
    // enableReinitialize: true,
    initialValues,
    validationSchema,
    onSubmit,
  });

  const {
    values,
    touched,
    errors,
    handleChange,
    handleBlur,
    isSubmitting,
    isValid,
    handleSubmit,
  } = formik;
  const { i18n, t } = useTranslation();
  const styles = getStyles(i18n.language);
  return (
    <BottomModalContainer

      draggable
      visible={visible}
      onClose={onClose}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalView}>
          <Text style={styles.titleTextStyle}>
            {title}
          </Text>

          <ScrollView>
            <View style={styles.inputContainer}>

              <TextInputWithBottomBorder
                maxLength={10}
                value={`${values.biddingAmount}`}

                leftText={t('PKR')}
                keyboardType="number-pad"
                // inlineStyle={{ fontSize: scale(32), fontFamily: latoBold }}
                onChangeText={handleChange('biddingAmount')}
                onBlur={handleBlur('biddingAmount')}

              />
            </View>
            <View
              style={styles.showValidationStyle}>
              <IconMaterial
                name={
                  errors?.biddingAmount
                    ? 'alert-circle'
                    : 'check-circle'
                }
                size={scale(20)}
                color={
                  errors?.biddingAmount
                    ? red : green
                }
              />
              <Text
                style={[styles.errorText, {
                  color: errors?.biddingAmount
                    ? red
                    : primaryPurple
                }]}>
                {errors?.biddingAmount
                  ? t(errors?.biddingAmount)
                  : t('perfect')}
              </Text>
            </View>

            <View
              style={styles.extimateFareView
              }>
              <Text
                style={styles.suggesttedFareText}

              >
                {t('suggestedFare')}
              </Text>

              <Text style={styles.extimateFare}>
                PKR {currentRide?.about_ride?.est_fare}
                {/* PKR 3232 */}
              </Text>
            </View>

            <View style={styles.buttonContainer}>
              <Button
                loadingStatus={loadingState}
                type="primaryPurple"
                disabled={errors.biddingAmount?true:false}
                size="large"
                text={t('sendOffer')}
                onPress={onSubmit}
              />
            </View>
          </ScrollView>
        </View>
      </View>
    </BottomModalContainer>
  )
}


const { white, color444444, primaryPurple, red, green } = ColorConstants
const { poppinsSemiBold, poppinsBold, jameelNooriNastaleeq } = AppFonts
const deviceHeight = Dimensions.get("window").height

const getStyles = (language: string) => StyleSheet.create({
  modalStyle: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  inputContainer: {
    // paddingHorizontal: moderateScale(20)
  },
  modalContainer: {
    flex: 1,
    // backgroundColor: '#000000AA',
    paddingVertical: moderateScale(10),
    justifyContent: 'flex-end',
  },
  modalView: {
    backgroundColor: white,
    width: '100%',
    maxHeight: deviceHeight * 0.5,
    borderTopRightRadius: moderateScale(15),
    borderTopLeftRadius: moderateScale(15),
  },
  buttonContainer: {
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    marginBottom: moderateVerticalScale(26),
    marginHorizontal: moderateScale(16),
  },
  titleTextStyle: {
    textAlign: 'center',
    marginTop: moderateVerticalScale(18),
    fontFamily: language == "urdu" ? jameelNooriNastaleeq : poppinsSemiBold,
    fontSize: language == "urdu" ? scale(24) : scale(18),
    color: color444444,
  },
  showValidationStyle: {
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginHorizontal: moderateScale(31),
    flexDirection: language == "urdu" ? "row-reverse" : "row",
    marginTop: moderateVerticalScale(10),
  },
  extimateFareView: {
    borderColor: primaryPurple,
    borderWidth: 2,
    marginVertical: moderateVerticalScale(30),
    marginHorizontal: moderateScale(16),
    borderRadius: moderateScale(10),
    flexDirection: language === 'urdu' ? 'row-reverse' : 'row',
    justifyContent: 'space-between',
    padding: moderateScale(10),
    alignItems: 'center',
  },
  extimateFare: {
    fontFamily: poppinsBold,
    fontSize: scale(24),
    lineHeight: moderateVerticalScale(32),
    paddingTop: moderateVerticalScale(4),
    color: primaryPurple,
  },
  suggesttedFareText: {
    lineHeight:
      language === 'urdu'
        ? moderateVerticalScale(37)
        : moderateVerticalScale(22),
    fontFamily:
      language === 'urdu'
        ? jameelNooriNastaleeq
        : poppinsSemiBold,
    fontSize: language === 'urdu' ? scale(26) : scale(18),
    color: color444444,
  },
  errorText: {
    lineHeight:
      language === 'urdu'
        ? moderateVerticalScale(34)
        : moderateVerticalScale(12),
    marginHorizontal: moderateScale(5),

    fontSize: language === 'urdu' ? scale(16) : scale(10),
    fontFamily:
      language === 'urdu'
        ? jameelNooriNastaleeq
        : poppinsSemiBold,
  }
});

export default BiddingModal