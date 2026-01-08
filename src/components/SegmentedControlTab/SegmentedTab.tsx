import React, { memo, useState } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import SegmentedControlTab from 'react-native-segmented-control-tab';
import { ColorConstants } from '../../constants/ColorConstants';
import { AppFonts } from '../../constants/AppFonts';
import { moderateScale, scale } from 'react-native-size-matters';
import { useTranslation } from 'react-i18next';

interface Props {
  selectedIndex: 0 | 1;
  setSelectedIndex: (index: any) => void;
}
const SegmentedTab: React.FC<Props> = ({ selectedIndex, setSelectedIndex }) => {
  const { t } = useTranslation()
  // const [selectedIndex, setSelectedIndex] = useState(0);
  // For multi select SegmentedControlTab

  const handleSingleIndexSelect = (index: number) => {
    // For single Tab Selection SegmentedControlTab
    setSelectedIndex(index);
  };

  return (
    // <SafeAreaView style={styles.container}>
    // <View style={styles.container}>
    <SegmentedControlTab
      values={[t('submitted'), t('settled')]}
      selectedIndex={selectedIndex}
      tabStyle={styles.tabStyle}
      activeTabStyle={styles.activeTabStyle}
      borderRadius={10}
      tabTextStyle={{
        fontSize: scale(12),
        fontFamily: AppFonts.poppinsBold,
        textAlign: 'center',
        lineHeight: 18,
        color: ColorConstants.grey,
      }}
      onTabPress={handleSingleIndexSelect}
    />
    // </View>
    // </SafeAreaView>
  );
};

export default memo(SegmentedTab)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    // padding: 10,
  },
  headerText: {
    padding: 8,
    fontSize: 14,
    color: '#444444',
    textAlign: 'center',
  },
  tabContent: {
    color: '#444444',
    fontSize: 18,
    margin: 24,
  },
  seperator: {
    marginHorizontal: -10,
    alignSelf: 'stretch',
    borderTopWidth: 1,
    borderTopColor: '#888888',
    marginTop: 24,
  },
  tabStyle: {
    borderColor: ColorConstants.grey,
    height: 40,
    borderRadius: moderateScale(8),
    marginHorizontal: moderateScale(-10),
    color: ColorConstants.grey,
  },
  activeTabStyle: {
    backgroundColor: ColorConstants.primaryPurple,
    borderColor: ColorConstants.primaryPurple,
    borderRadius: moderateScale(8),
    zIndex: 9999,
  },
});
