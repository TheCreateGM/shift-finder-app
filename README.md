# Shift Finder App

A React Native CLI application that displays a list of available part-time shifts based on the user's geolocation.

## Overview

This application allows users to find nearby part-time job shifts by requesting their precise geolocation and fetching relevant opportunities from a remote API. The app demonstrates modern React Native development practices with MobX state management, optimized performance, and clean architecture.

## Features

- **Geolocation Integration**: Requests precise user location on first launch
- **Shift Discovery**: Fetches available shifts based on user coordinates
- **Detailed Views**: Comprehensive shift information with company details
- **Real-time Data**: Shows current worker count vs. required positions
- **Performance Optimized**: Uses React.memo, useMemo, and useCallback for optimal rendering
- **Modern UI**: Clean, intuitive interface with proper loading states and error handling

## Technical Stack

- **React Native CLI** (0.81.4) - No Expo dependencies
- **MobX** - State management with reactive programming
- **TypeScript** - Type-safe development
- **React Navigation** - Screen navigation and routing
- **Geolocation** - Location services integration
- **Performance Utils** - Custom optimization utilities

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ShiftCard.tsx   # Shift list item component
│   └── DefaultLogo.tsx # Company logo placeholder
├── models/             # TypeScript interfaces
│   └── Shift.ts        # Shift data models
├── navigation/          # Navigation configuration
│   └── AppNavigator.tsx
├── screens/            # Application screens
│   ├── ShiftsListScreen.tsx
│   └── ShiftDetailsScreen.tsx
├── services/           # External service integrations
│   ├── GeolocationService.ts
│   ├── ShiftApiService.ts
│   └── MockDataService.ts
├── stores/             # MobX state stores
│   └── ShiftStore.ts
└── utils/              # Utility functions
    └── PerformanceUtils.ts
```

## Functional Requirements

### ✅ Geolocation
- Requests precise user location on first launch
- Handles permission requests gracefully
- Provides fallback for denied permissions

### ✅ Shift Data
- Fetches shifts using coordinates: `https://mobile.handswork.pro/api/shift?lat={lat}&lng={lng}`
- Displays comprehensive shift information
- Shows real-time availability status

### ✅ Navigation
- List view with shift cards
- Detailed view for individual shifts
- Smooth transitions between screens

### ✅ Data Management
- MobX store for reactive state management
- Cached data to avoid unnecessary API calls
- Error handling and loading states

## Data Fields

The application handles the following shift data fields:

- `logo` - Employer's logo URL
- `address` - Shift location address
- `companyName` - Employer company name
- `dateStartByCity` - Shift start date
- `timeStartByCity` - Start time
- `timeEndByCity` - End time
- `currentWorkers` - Number of people already hired
- `planWorkers` - Number of people required
- `workTypes` - Service type name
- `priceWorker` - Shift payment amount (in rubles)
- `customerFeedbacksCount` - Number of customer reviews
- `customerRating` - Employer rating (maximum 5)

## Performance Optimizations

- **React.memo**: Prevents unnecessary re-renders of components
- **useMemo**: Caches expensive calculations
- **useCallback**: Optimizes function references
- **Custom utilities**: Centralized formatting and status calculations
- **Efficient list rendering**: Optimized FlatList implementation

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development)

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ShiftFinderApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **iOS Setup** (macOS only)
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Run the application**
   ```bash
   # Android
   npx react-native run-android
   
   # iOS
   npx react-native run-ios
   ```

## Development Notes

### Mock Data
The application currently uses mock data for development and testing. To switch to the production API:

1. Open `src/services/ShiftApiService.ts`
2. Comment out the mock data section
3. Uncomment the production API call section

### Permissions
- **Android**: Location permissions are configured in `android/app/src/main/AndroidManifest.xml`
- **iOS**: Location usage description is set in `ios/ShiftFinderApp/Info.plist`

### State Management
The app uses MobX for state management with a single `ShiftStore` that manages:
- Shift data
- Loading states
- Error handling
- User location
- Selected shift details

## API Integration

The application integrates with the Handswork API:
- **Base URL**: `https://mobile.handswork.pro/api`
- **Endpoint**: `/shift?lat={latitude}&lng={longitude}`
- **Method**: GET
- **Response**: Array of shift objects

## Limitations & Considerations

- **No Expo**: Built with React Native CLI only
- **Location Dependency**: Requires location permissions to function
- **Network Required**: Needs internet connection for data fetching
- **Platform Specific**: Separate builds for Android and iOS

## Future Enhancements

- Push notifications for new shifts
- User authentication and profiles
- Shift application tracking
- Offline data caching
- Advanced filtering and search
- Map integration for shift locations

## Contributing

This project follows standard React Native development practices:
- TypeScript for type safety
- MobX for state management
- Component-based architecture
- Performance-first approach

## License

This project is created for demonstration purposes as part of a technical assessment.