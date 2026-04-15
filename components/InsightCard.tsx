import { AntDesign, Feather, Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type InsightCardProps = {
  title: string;
  subtitle: string;
  type: 'scan' | 'warning' | 'success' | 'directory';
  onPress?: () => void;
};

export default function InsightCard({
  title,
  subtitle,
  type,
  onPress,
}: InsightCardProps) {
  const renderIcon = () => {
    switch (type) {
      case 'scan':
        return <Feather name="briefcase" size={24} color="#6478FF" />;
      case 'warning':
        return <Ionicons name="warning-outline" size={24} color="#EE9A71" />;
      case 'success':
        return <AntDesign name="check-circle" size={22} color="#64DACE" />;
      case 'directory':
        return <Feather name="calendar" size={22} color="#47BEFF" />;
      default:
        return null;
    }
  };

  const getBgColor = () => {
    switch (type) {
      case 'scan':
        return '#E7E4FF';
      case 'warning':
        return '#FCE9E1';
      case 'success':
        return '#DFF8F4';
      case 'directory':
        return '#DFF3FF';
      default:
        return '#F3F3F3';
    }
  };

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={onPress}
    >
      <View style={[styles.iconWrap, { backgroundColor: getBgColor() }]}>
        {renderIcon()}
      </View>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#F8F8FB',
    borderRadius: 16,
    paddingVertical: 26,
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  iconWrap: {
    width: 55,
    height: 55,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  title: {
    fontSize: 16,
    fontWeight: '400',
    color: '#363636',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 11,
    color: '#C7C7CC',
  },
});