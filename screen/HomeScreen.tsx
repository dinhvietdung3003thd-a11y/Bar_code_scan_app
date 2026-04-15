import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import InsightCard from '../components/InsightCard';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.hello}>Hello👋🏻</Text>
            <Text style={styles.username}>Christie Doe</Text>
          </View>

          <Image
            source={{
              uri: 'https://randomuser.me/api/portraits/women/44.jpg',
            }}
            style={styles.avatar}
          />
        </View>

        <Text style={styles.sectionTitle}>Your Insights</Text>

        <View style={styles.grid}>
          <InsightCard
            title="Scan new"
            subtitle="Scanned 483"
            type="scan"
            onPress={() => router.push('/scan')}
          />

          <InsightCard
            title="Counterfeits"
            subtitle="Counterfeited 32"
            type="warning"
          />

          <InsightCard
            title="Success"
            subtitle="Checkouts 8"
            type="success"
          />

          <InsightCard
            title="Directory"
            subtitle="History 26"
            type="directory"
          />
        </View>

        <View style={styles.exploreHeader}>
          <Text style={styles.exploreTitle}>Explore More</Text>
          <TouchableOpacity activeOpacity={0.8}>
            <Feather name="arrow-right" size={28} color="#363636" />
          </TouchableOpacity>
        </View>

        <View style={styles.exploreRow}>
          <View style={styles.exploreCard} />
          <View style={styles.exploreCard} />
          <View style={styles.exploreCard} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    paddingHorizontal: 23,
    paddingTop: 18,
    paddingBottom: 130,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
  },
  hello: {
    fontSize: 22,
    fontWeight: '700',
    color: '#363636',
    marginBottom: 2,
  },
  username: {
    fontSize: 15,
    color: '#666666',
  },
  avatar: {
    width: 47,
    height: 46,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '500',
    color: '#363636',
    marginBottom: 18,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  exploreHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 16,
  },
  exploreTitle: {
    fontSize: 18,
    fontWeight: '500',
    color: '#363636',
  },
  exploreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  exploreCard: {
    width: '31%',
    height: 110,
    borderRadius: 16,
    backgroundColor: '#F3F3F5',
  },
});