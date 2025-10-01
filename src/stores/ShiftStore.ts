import { makeAutoObservable } from 'mobx';
import { Shift, ShiftDetails } from '../models/Shift';

export class ShiftStore {
  shifts: Shift[] = [];
  selectedShift: ShiftDetails | null = null;
  isLoading: boolean = false;
  error: string | null = null;
  userLocation: { latitude: number; longitude: number } | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  setShifts(shifts: Shift[]) {
    this.shifts = shifts;
  }

  setSelectedShift(shift: ShiftDetails | null) {
    this.selectedShift = shift;
  }

  setIsLoading(loading: boolean) {
    this.isLoading = loading;
  }

  setError(error: string | null) {
    this.error = error;
  }

  setUserLocation(location: { latitude: number; longitude: number } | null) {
    this.userLocation = location;
  }

  getShiftById(id: string): ShiftDetails | null {
    const shift = this.shifts.find(s => s.id === id);
    return shift ? { ...shift, id } : null;
  }

  clearError() {
    this.error = null;
  }
}
