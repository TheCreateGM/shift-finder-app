import { useMemo, useCallback } from 'react';

/**
 * Utility functions for performance optimization
 */

export const useOptimizedCallback = <T extends (...args: any[]) => any>(
  callback: T,
  deps: React.DependencyList
): T => {
  return useCallback(callback, deps) as T;
};

export const useOptimizedMemo = <T>(
  factory: () => T,
  deps: React.DependencyList
): T => {
  return useMemo(factory, deps);
};

/**
 * Debounce function for search inputs
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

/**
 * Throttle function for scroll events
 */
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

/**
 * Format currency for display
 */
export const formatCurrency = (amount: number, currency: string = '₽'): string => {
  return `${amount.toLocaleString('ru-RU')} ${currency}`;
};

/**
 * Format rating stars
 */
export const formatRatingStars = (rating: number): string => {
  const fullStars = Math.floor(rating);
  const emptyStars = 5 - fullStars;
  return '★'.repeat(fullStars) + '☆'.repeat(emptyStars);
};

/**
 * Calculate availability status
 */
export const getAvailabilityStatus = (
  currentWorkers: number,
  planWorkers: number
): { status: string; color: string } => {
  if (currentWorkers < planWorkers) {
    return { status: 'Available', color: '#4CAF50' };
  } else {
    return { status: 'Limited', color: '#FF9800' };
  }
};
