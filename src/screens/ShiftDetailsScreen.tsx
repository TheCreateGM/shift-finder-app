import React, { memo, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import { Shift } from '../models/Shift';
import DefaultLogo from '../components/DefaultLogo';
import { formatCurrency, formatRatingStars, getAvailabilityStatus } from '../utils/PerformanceUtils';

type RootStackParamList = {
  ShiftsList: undefined;
  ShiftDetails: { shift: Shift };
};

type ShiftDetailsScreenRouteProp = RouteProp<RootStackParamList, 'ShiftDetails'>;
type ShiftDetailsScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'ShiftDetails'
>;

interface ShiftDetailsScreenProps {
  navigation: ShiftDetailsScreenNavigationProp;
}

const ShiftDetailsScreen: React.FC<ShiftDetailsScreenProps> = memo(({ navigation }) => {
  const route = useRoute<ShiftDetailsScreenRouteProp>();
  const { shift } = route.params;

  const formattedPrice = useMemo(() => formatCurrency(shift.priceWorker), [shift.priceWorker]);
  const formattedRating = useMemo(() => formatRatingStars(shift.customerRating), [shift.customerRating]);
  const availability = useMemo(() => getAvailabilityStatus(shift.currentWorkers, shift.planWorkers), [shift.currentWorkers, shift.planWorkers]);

  const handleApplyPress = () => {
    Alert.alert(
      'Apply for Shift',
      `Apply for the ${shift.workTypes} position at ${shift.companyName}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Apply', onPress: () => {
          Alert.alert('Success', 'Your application has been submitted!');
        }},
      ]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        {shift.logo ? (
          <Image
            source={{ uri: shift.logo }}
            style={styles.logo}
          />
        ) : (
          <DefaultLogo size={80} companyName={shift.companyName} />
        )}
        <View style={styles.headerInfo}>
          <Text style={styles.companyName}>{shift.companyName}</Text>
          <View style={styles.ratingContainer}>
            <Text style={styles.rating}>{formattedRating}</Text>
            <Text style={styles.feedbackCount}>
              ({shift.customerFeedbacksCount} reviews)
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Position Details</Text>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Work Type:</Text>
            <Text style={styles.detailValue}>{shift.workTypes}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Payment:</Text>
            <Text style={styles.detailValue}>{formattedPrice}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Status:</Text>
            <View style={styles.statusContainer}>
              <View style={[styles.statusDot, { backgroundColor: availability.color }]} />
              <Text style={[styles.statusText, { color: availability.color }]}>
                {availability.status}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Schedule</Text>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Date:</Text>
            <Text style={styles.detailValue}>{shift.dateStartByCity}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Time:</Text>
            <Text style={styles.detailValue}>
              {shift.timeStartByCity} - {shift.timeEndByCity}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Location</Text>
          <View style={styles.addressContainer}>
            <Text style={styles.addressIcon}>📍</Text>
            <Text style={styles.addressText}>{shift.address}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Team</Text>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Current Workers:</Text>
            <Text style={styles.detailValue}>{shift.currentWorkers}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Required Workers:</Text>
            <Text style={styles.detailValue}>{shift.planWorkers}</Text>
          </View>
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${(shift.currentWorkers / shift.planWorkers) * 100}%`,
                    backgroundColor: availability.color,
                  },
                ]}
              />
            </View>
            <Text style={styles.progressText}>
              {shift.currentWorkers} of {shift.planWorkers} positions filled
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Company Rating</Text>
          <View style={styles.ratingDetails}>
            <Text style={styles.ratingStars}>{formattedRating}</Text>
            <Text style={styles.ratingNumber}>{shift.customerRating}/5</Text>
            <Text style={styles.ratingCount}>
              Based on {shift.customerFeedbacksCount} reviews
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.applyButton,
            { backgroundColor: availability.color }
          ]}
          onPress={handleApplyPress}
          disabled={shift.currentWorkers >= shift.planWorkers}
        >
          <Text style={styles.applyButtonText}>
            {shift.currentWorkers >= shift.planWorkers ? 'Position Filled' : 'Apply for Shift'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 16,
  },
  headerInfo: {
    flex: 1,
  },
  companyName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 16,
    color: '#FFD700',
    marginRight: 8,
  },
  feedbackCount: {
    fontSize: 14,
    color: '#666',
  },
  content: {
    padding: 20,
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 14,
    color: '#666',
    flex: 1,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    flex: 1,
    textAlign: 'right',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
  },
  addressContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  addressIcon: {
    fontSize: 16,
    marginRight: 8,
    marginTop: 2,
  },
  addressText: {
    fontSize: 14,
    color: '#333',
    flex: 1,
    lineHeight: 20,
  },
  progressContainer: {
    marginTop: 12,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  ratingDetails: {
    alignItems: 'center',
  },
  ratingStars: {
    fontSize: 24,
    color: '#FFD700',
    marginBottom: 4,
  },
  ratingNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  ratingCount: {
    fontSize: 14,
    color: '#666',
  },
  footer: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  applyButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  applyButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});

ShiftDetailsScreen.displayName = 'ShiftDetailsScreen';

export default ShiftDetailsScreen;
