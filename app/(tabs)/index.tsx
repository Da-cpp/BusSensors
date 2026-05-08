import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Pressable,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

const COLORS = {
  background: '#031339',
  surface: '#1e293b',
  primary: '#f9d212',
  text: '#f8fafc',
  textMuted: '#94a3b8',
  success: '#10b981',
  border: '#334155',
};

export default function LandingPage({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollPadding}>
        
        {/*top Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good Morning,</Text>
            <Text style={styles.userName}>Denee Charles</Text>
          </View>
          <View style={styles.avatar} />
        </View>

        {/*fleet Stats Overview */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Active Buses</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statNumber, { color: COLORS.success }]}>84%</Text>
            <Text style={styles.statLabel}>Avg. Bus Load</Text>
          </View>
        </View>

        {/*visual map placeholder */}
        <Text style={styles.sectionTitle}>Bus Network Status</Text>
        <View style={styles.mapPlaceholder}>
          <View style={[styles.mapPin, { top: '30%', left: '40%' }]} />
          <View style={[styles.mapPin, { top: '60%', left: '20%', opacity: 0.5 }]} />
          <View style={[styles.mapPin, { top: '50%', left: '70%' }]} />
          <Text style={styles.mapText}>Live Fleet GPS Tracking</Text>
        </View>

        
        
        

        {/* call to action */}
        <Pressable style={styles.mainButton}>
          <Text style={styles.buttonText}>Launch Full Scanner</Text>
        </Pressable>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollPadding: { padding: 24, paddingBottom: 60 },
  
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 30 
  },
  greeting: { color: COLORS.textMuted, fontSize: 14 },
  userName: { color: COLORS.text, fontSize: 22, fontWeight: 'bold' },
  avatar: { width: 45, height: 45, borderRadius: 22, backgroundColor: COLORS.primary, borderWidth: 1, borderColor: COLORS.border },

  statsRow: { flexDirection: 'row', gap: 15, marginBottom: 30 },
  statCard: { 
    flex: 1, 
    backgroundColor: COLORS.surface, 
    padding: 20, 
    borderRadius: 20, 
    borderWidth: 1, 
    borderColor: COLORS.border 
  },
  statNumber: { color: COLORS.primary, fontSize: 24, fontWeight: '800' },
  statLabel: { color: COLORS.textMuted, fontSize: 12, marginTop: 4 },

  sectionTitle: { 
    color: COLORS.text, 
    fontSize: 18, 
    fontWeight: '700', 
    marginBottom: 15, 
    letterSpacing: 0.5 
  },

  mapPlaceholder: {
    width: '100%',
    height: 180,
    backgroundColor: '#0a101f',
    borderRadius: 24,
    marginBottom: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  mapPin: { position: 'absolute', width: 12, height: 12, borderRadius: 6, backgroundColor: COLORS.primary },
  mapText: { color: COLORS.textMuted, fontSize: 12, fontWeight: '500' },

  busListItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  busIconContainer: { 
    width: 48, 
    height: 48, 
    backgroundColor: '#161e2b', 
    borderRadius: 12, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  busInfo: { flex: 1, marginLeft: 15 },
  busName: { color: COLORS.text, fontSize: 16, fontWeight: '700' },
  busRoute: { color: COLORS.textMuted, fontSize: 12, marginTop: 2 },
  chevron: { 
    width: 8, 
    height: 8, 
    borderRightWidth: 2, 
    borderTopWidth: 2, 
    borderColor: COLORS.textMuted, 
    transform: [{ rotate: '45deg' }] 
  },

  mainButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 20,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  buttonText: { color: '#000', fontWeight: '800', fontSize: 16 },
});