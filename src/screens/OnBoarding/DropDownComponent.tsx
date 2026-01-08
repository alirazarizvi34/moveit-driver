import {View, Text, ScrollView, Image, StyleSheet} from 'react-native';
import React from 'react';
// import getStyles from './styles';
import {useTranslation} from 'react-i18next';
import Button from '../../components/Button/Button';
import {ColorConstants} from '../../constants/ColorConstants';
import {moderateScale, moderateVerticalScale} from 'react-native-size-matters';
import DropDown from '../../components/DropDown/DropDown';
import {vehicle} from './OnBoardingScreen';

type Option = {value: string; id: number; label: string};
interface Props {
  value: string | null;
  onChangeValue: (string: any) => void;
  placeholder: string;
  label: string;
  onPress: () => void;
  setVehicleType: (data: string | null) => void;
  setOpen: (data: boolean) => void;
  setItems: (data: vehicle[])=> void;
  items: vehicle[];
  open: boolean;
  buttonName: string;
}

const DropDownComponent: React.FC<Props> = ({
  buttonName,
  label,
  onChangeValue,
  onPress,
  placeholder,
  value,
  setVehicleType,
  setOpen,
  setItems,
  items,
  open,
}) => {
  const {i18n, t} = useTranslation();
  const styles = getStyles(i18n.language);

  return (
    <View style={{flex: 1}}>
      <ScrollView>
        <View style={styles.innerContainer}>
          <DropDown
            label={label}
            value={value}
            setValue={setVehicleType}
            setOpen={setOpen}
            setItems={setItems}
            onChangeValue={onChangeValue}
            items={items}
            open={open}
            placeholder={placeholder}          
            />
        </View>
      </ScrollView>
      {value && (
        <View style={styles.buttonContainer}>
          <Button
            text={buttonName}
            onPress={onPress}
            type={'primaryPurple'}
            size="large"
          />
        </View>
      )}
    </View>
  );
};

export default DropDownComponent;

const getStyles = (language: string) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: ColorConstants.white,
    },
    innerContainer: {
      flex: 1,
      marginVertical: moderateVerticalScale(20),
      paddingHorizontal: moderateScale(22),
    },

    buttonContainer: {
      paddingHorizontal: moderateScale(22),
      paddingVertical: moderateScale(20),
    },
    imageContainer: {
      paddingHorizontal: moderateScale(22),
      paddingTop: moderateScale(100),
    },
    dummyPicture: {
      height: moderateScale(140),
      width: '100%',
    },
  });
