import { Shift } from '../models/Shift';
import { MockDataService } from './MockDataService';

export class ShiftApiService {
  private static readonly BASE_URL = 'https://mobile.handswork.pro/api';

  static async fetchShiftsByLocation(
    latitude: number,
    longitude: number
  ): Promise<Shift[]> {
    try {
      // For development/testing, use mock data
      // In production, uncomment the API call below
      
      // Simulate API delay
      await new Promise<void>(resolve => setTimeout(resolve, 1000));
      
      // Return mock data for now
      return MockDataService.generateMockShifts();
      
      /* Production API call - uncomment when ready
      const url = `${this.BASE_URL}/shift?lat=${latitude}&lng=${longitude}`;
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // Transform the API response to match our Shift interface
      return data.map((item: any, index: number) => ({
        id: item.id || `shift_${index}`,
        logo: item.logo || '',
        address: item.address || '',
        companyName: item.companyName || '',
        dateStartByCity: item.dateStartByCity || '',
        timeStartByCity: item.timeStartByCity || '',
        timeEndByCity: item.timeEndByCity || '',
        currentWorkers: item.currentWorkers || 0,
        planWorkers: item.planWorkers || 0,
        workTypes: item.workTypes || '',
        priceWorker: item.priceWorker || 0,
        customerFeedbacksCount: item.customerFeedbacksCount || 0,
        customerRating: item.customerRating || 0,
      }));
      */
    } catch (error) {
      console.error('Error fetching shifts:', error);
      throw new Error('Failed to fetch shifts');
    }
  }

  static async fetchShiftDetails(shiftId: string): Promise<Shift> {
    try {
      const url = `${this.BASE_URL}/shift/${shiftId}`;
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      return {
        id: data.id || shiftId,
        logo: data.logo || '',
        address: data.address || '',
        companyName: data.companyName || '',
        dateStartByCity: data.dateStartByCity || '',
        timeStartByCity: data.timeStartByCity || '',
        timeEndByCity: data.timeEndByCity || '',
        currentWorkers: data.currentWorkers || 0,
        planWorkers: data.planWorkers || 0,
        workTypes: data.workTypes || '',
        priceWorker: data.priceWorker || 0,
        customerFeedbacksCount: data.customerFeedbacksCount || 0,
        customerRating: data.customerRating || 0,
      };
    } catch (error) {
      console.error('Error fetching shift details:', error);
      throw new Error('Failed to fetch shift details');
    }
  }
}
