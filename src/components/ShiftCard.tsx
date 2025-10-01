import React, { memo, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { Shift } from '../models/Shift';
import DefaultLogo from './DefaultLogo';
import { formatCurrency, formatRatingStars, getAvailabilityStatus } from '../utils/PerformanceUtils';

interface ShiftCardProps {
  shift: Shift;
  onPress: (shift: Shift) => void;
}

const { width } = Dimensions.get('window');

const ShiftCard: React.FC<ShiftCardProps> = memo(({ shift, onPress }) => {
  const formattedPrice = useMemo(() => formatCurrency(shift.priceWorker), [shift.priceWorker]);
  const formattedRating = useMemo(() => formatRatingStars(shift.customerRating), [shift.customerRating]);
  const availability = useMemo(() => getAvailabilityStatus(shift.currentWorkers, shift.planWorkers), [shift.currentWorkers, shift.planWorkers]);

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(shift)}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        {shift.logo ? (
          <Image
            source={{ uri: shift.logo }}
            style={styles.logo}
          />
        ) : (
          <DefaultLogo size={50} companyName={shift.companyName} />
        )}
        <View style={styles.headerInfo}>
          <Text style={styles.companyName} numberOfLines={1}>
            {shift.companyName}
          </Text>
          <View style={styles.ratingContainer}>
            <Text style={styles.rating}>{formattedRating}</Text>
            <Text style={styles.feedbackCount}>
              ({shift.customerFeedbacksCount})
            </Text>
          </View>
        </View>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>{formattedPrice}</Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.workType}>{shift.workTypes}</Text>
        <Text style={styles.address} numberOfLines={2}>
          📍 {shift.address}
        </Text>
        
        <View style={styles.timeContainer}>
          <Text style={styles.date}>{shift.dateStartByCity}</Text>
          <Text style={styles.time}>
            {shift.timeStartByCity} - {shift.timeEndByCity}
          </Text>
        </View>

        <View style={styles.workersContainer}>
          <Text style={styles.workersText}>
            👥 {shift.currentWorkers}/{shift.planWorkers} workers
          </Text>
          <View style={styles.availabilityIndicator}>
            <View
              style={[
                styles.availabilityDot,
                { backgroundColor: availability.color },
              ]}
            />
            <Text style={styles.availabilityText}>
              {availability.status}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  logo: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  headerInfo: {
    flex: 1,
  },
  companyName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 14,
    color: '#FFD700',
    marginRight: 4,
  },
  feedbackCount: {
    fontSize: 12,
    color: '#666',
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  content: {
    gap: 8,
  },
  workType: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2196F3',
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  address: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  date: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  time: {
    fontSize: 14,
    color: '#666',
  },
  workersContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  workersText: {
    fontSize: 14,
    color: '#666',
  },
  availabilityIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  availabilityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 4,
  },
  availabilityText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
});

ShiftCard.displayName = 'ShiftCard';

export default ShiftCard;
