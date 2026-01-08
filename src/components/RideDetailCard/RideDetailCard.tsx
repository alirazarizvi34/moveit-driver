import { View, Text } from 'react-native';
import React, { memo } from 'react';
import getStyles from './styles';
import { useTranslation } from 'react-i18next';

interface Props {
  kmTravelled: string;
  timeTaken: string;
  loadingUnloading: string;
  transportCharges: string;
  moveitShare: string;
  tax: string;
  subtotal: string
}
const RideDetailCard: React.FC<Props> = ({
  kmTravelled,
  loadingUnloading,
  moveitShare,
  tax,
  timeTaken,
  transportCharges,
  subtotal
}) => {
  const { t, i18n } = useTranslation();
  const styles = getStyles(i18n.language);
  
  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>{t('moveDetails')}</Text>
      </View>
      <View style={styles.detailCard}>
        <View style={styles.detailRow}>
          <Text style={styles.label}>{t('kmTravelled')}</Text>
          <Text style={styles.description}>{kmTravelled}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>{t('timeTaken')}</Text>

          <Text style={styles.description}>{timeTaken}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>{t('loadingCharges')}</Text>

          <Text style={styles.description}>PKR {loadingUnloading}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>{t('transportCharges')}</Text>

          <Text style={styles.description}>PKR {transportCharges}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>{t('moveitShare')}:</Text>

          <Text style={styles.description}>PKR {moveitShare}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>{t('subtotal')}</Text>

          <Text style={styles.description}>PKR {parseFloat(subtotal).toFixed(2)}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>{t('tax')}</Text>

          <Text style={styles.description}>PKR {tax}</Text>
        </View>
      </View>
    </View>
  );
};

export default memo(RideDetailCard)
