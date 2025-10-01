import React, { useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { observer } from 'mobx-react-lite';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import { ShiftStore } from '../stores/ShiftStore';
import { GeolocationService } from '../services/GeolocationService';
import { ShiftApiService } from '../services/ShiftApiService';
import ShiftCard from '../components/ShiftCard';
import { Shift } from '../models/Shift';

type RootStackParamList = {
  ShiftsList: undefined;
  ShiftDetails: { shift: Shift };
};

type ShiftsListScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'ShiftsList'
>;

interface ShiftsListScreenProps {
  shiftStore: ShiftStore;
}

const ShiftsListScreen: React.FC<ShiftsListScreenProps> = observer(({ shiftStore }) => {
  const navigation = useNavigation<ShiftsListScreenNavigationProp>();

  const loadShifts = useCallback(async () => {
    try {
      shiftStore.setIsLoading(true);
      shiftStore.clearError();

      // Get user location
      const location = await GeolocationService.requestLocationWithPermission();
      shiftStore.setUserLocation(location);

      // Fetch shifts based on location
      const shifts = await ShiftApiService.fetchShiftsByLocation(
        location.latitude,
        location.longitude
      );
      
      shiftStore.setShifts(shifts);
    } catch (error) {
      console.error('Error loading shifts:', error);
      shiftStore.setError(error instanceof Error ? error.message : 'Failed to load shifts');
      
      Alert.alert(
        'Error',
        'Failed to load shifts. Please check your location permissions and try again.',
        [{ text: 'OK' }]
      );
    } finally {
      shiftStore.setIsLoading(false);
    }
  }, [shiftStore]);

  useEffect(() => {
    loadShifts();
  }, [loadShifts]);

  const handleShiftPress = useCallback((shift: Shift) => {
    navigation.navigate('ShiftDetails', { shift });
  }, [navigation]);

  const handleRefresh = useCallback(() => {
    loadShifts();
  }, [loadShifts]);

  const renderShiftItem = useCallback(({ item }: { item: Shift }) => (
    <ShiftCard shift={item} onPress={handleShiftPress} />
  ), [handleShiftPress]);

  const renderEmptyComponent = useCallback(() => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>
        {shiftStore.isLoading ? 'Loading shifts...' : 'No shifts found in your area'}
      </Text>
      {!shiftStore.isLoading && (
        <Text style={styles.emptySubtext}>
          Try refreshing or check your location settings
        </Text>
      )}
    </View>
  ), [shiftStore.isLoading]);

  const renderHeader = useCallback(() => (
    <View style={styles.header}>
      <Text style={styles.title}>Available Shifts</Text>
      {shiftStore.userLocation && (
        <Text style={styles.subtitle}>
          Near your location
        </Text>
      )}
    </View>
  ), [shiftStore.userLocation]);

  if (shiftStore.isLoading && shiftStore.shifts.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2196F3" />
        <Text style={styles.loadingText}>Finding shifts near you...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={shiftStore.shifts}
        keyExtractor={(item) => item.id}
        renderItem={renderShiftItem}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmptyComponent}
        refreshControl={
          <RefreshControl
            refreshing={shiftStore.isLoading}
            onRefresh={handleRefresh}
            colors={['#2196F3']}
            tintColor="#2196F3"
          />
        }
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  listContainer: {
    paddingBottom: 20,
  },
  header: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    textAlign: 'center',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
});

export default ShiftsListScreen;
