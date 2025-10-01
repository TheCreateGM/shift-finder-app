import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface DefaultLogoProps {
  size?: number;
  companyName?: string;
}

const DefaultLogo: React.FC<DefaultLogoProps> = ({ size = 50, companyName = 'Company' }) => {
  const initials = companyName
    .split(' ')
    .map(word => word.charAt(0))
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <View style={[styles.container, { width: size, height: size, borderRadius: size / 2 }]}>
      <Text style={[styles.text, { fontSize: size * 0.4 }]}>
        {initials}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});

export default DefaultLogo;
