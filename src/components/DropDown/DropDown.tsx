import {View, Text} from 'react-native';
import React, {memo} from 'react';
import getStyles from './styles';
import {Picker} from '@react-native-picker/picker';
import {useTranslation} from 'react-i18next';
import {ColorConstants} from '../../constants/ColorConstants';
import {vehicle} from '../../screens/OnBoarding/OnBoardingScreen';
import DropDownPicker, {ItemType} from 'react-native-dropdown-picker';
import {AppFonts} from '../../constants/AppFonts';
interface pickerType {
  value: string | null;
  onChangeValue: (text: any) => void;
  onSelectItem?: (text: any) => void;
  placeholder: string;
  label: string;
  setValue: (data: string | null) => void;
  setOpen: (data: boolean) => void;
  setItems: (data: vehicle[]) => void;
  items: vehicle[];
  open: boolean;
  labelStyle?: object;
  selectedItemColor?: string
}

interface option {
  value: ItemType<string>;
  id: ItemType<number>;
  label: ItemType<string>;
}

const DropDown: React.FC<pickerType> = ({
  onChangeValue,
  onSelectItem,
  value,
  placeholder,
  label,
  setValue,
  setOpen,
  setItems,
  items,
  open,
  labelStyle,
  selectedItemColor
}) => {
  const {t, i18n} = useTranslation();
  const styles = getStyles(i18n.language);

  const vehicleTypeHandler = () => {
    const vehicleObject: ItemType<string>[] = items.map((item: vehicle) => {
      return {label: item?.name, value: item?.id.toString()};
    });
    return vehicleObject;
  };

  return (
    <View style={styles.container}>
      <Text style={{...styles.label, ...labelStyle}}>{label}</Text>
      <View style={styles.pickerContainer}>
        <DropDownPicker
          open={open}
          value={value}
          listMode="SCROLLVIEW"
          dropDownDirection="BOTTOM"
          scrollViewProps={{
            nestedScrollEnabled: true,
          }}
          listItemContainerStyle={styles.listItemContainerStyle}
          dropDownContainerStyle={styles.dropDownContainerStyle}
          items={vehicleTypeHandler()}
          setOpen={(value: any) => setOpen(value)}
          setValue={(value: any) => setValue(value)}
          setItems={(value: any) => setItems(value)}
          placeholder={placeholder}
          labelStyle={{
            color: selectedItemColor ? selectedItemColor : ColorConstants.primaryPurple,
            fontSize: 14,
            fontFamily: AppFonts.poppinsHeavy,
          }}
          onChangeValue={value => {
            onChangeValue(value);
          }}
          onSelectItem={value => {
            onSelectItem && onSelectItem(value);
          }}
          textStyle={styles.textStyle}
          style={styles.style}
          placeholderStyle={styles.placeholderStyle}
        />
      </View>
    </View>
  );
};

export default memo(DropDown);
