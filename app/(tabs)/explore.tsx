import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';

//  Would need two sensors for this, one infront of the other
// 


interface Seat {
  id: number;
  occupied: boolean;
}

interface BusData {
  id: string;
  route: string;
  seats: Seat[];
  layout: { left: number; right: number }; 
  totalRows: number;
}

// theme
const COLORS = {
  background: '#031339',
  surface: '#1e293b',
  primary: '#f9d212', 
  success: '#10b981',
  danger: '#f43f5e',
  text: '#f8fafc',
  textMuted: '#94a3b8',
  border: '#334155',
};


const BUS_DATA: BusData[] = [
  { 
    id: 'EXP-101', 
    route: 'Downtown Express', 
    layout: { left: 2, right: 2 }, 
    totalRows: 8,
    
    seats: Array.from({ length: 37 }, (_, i) => ({ id: i + 1, occupied: Math.random() > 0.6 })) 
  },
  { 
    id: 'CTY-402', 
    route: 'Crosstown Connector', 
    layout: { left: 3, right: 3 }, 
    totalRows: 12, 
    
    seats: Array.from({ length: 65 }, (_, i) => ({ id: i + 1, occupied: Math.random() > 0.4 })) 
  },
];

export default function SeatTrackerApp() {
  const [selectedBus, setSelectedBus] = useState<BusData>(BUS_DATA[0]);
  const [seats, setSeats] = useState<Seat[]>(selectedBus.seats);

  //sync seats when switching the buses
  useEffect(() => {
    setSeats(selectedBus.seats);
  }, [selectedBus]);

  //random simulation, flips seat every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setSeats(prev => {
        const updated = [...prev];
        const i = Math.floor(Math.random() * updated.length);
        updated[i] = { ...updated[i], occupied: !updated[i].occupied };
        return updated;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [selectedBus]);

  const availableCount = seats.filter(s => !s.occupied).length;

  //layout
  const renderBusLayout = () => {
    const { left, right } = selectedBus.layout;
    const seatsPerRow = left + right;
    const rows = [];
    
    // rows with isle calculations
    for (let i = 0; i < selectedBus.totalRows; i++) {
      const rowSeats = [];
      for (let j = 0; j < seatsPerRow; j++) {
        const seatIndex = i * seatsPerRow + j;
        const seat = seats[seatIndex];

        if (seat) {
          rowSeats.push(
            <View 
              key={`seat-${seat.id}`} 
              style={[styles.seat, seat.occupied ? styles.seatOccupied : styles.seatAvailable]}
            >
              <View style={styles.seatCushion} />
            </View>
          );
        }

        // insert isle gap after left
        if (j === left - 1) {
          rowSeats.push(<View key={`aisle-${i}`} style={styles.aisle} />);
        }
      }
      rows.push(<View key={`row-${i}`} style={styles.row}>{rowSeats}</View>);
    }

    //back bench
    const backRowStart = selectedBus.totalRows * seatsPerRow;
    const backRowSeats = seats.slice(backRowStart);
    
    if (backRowSeats.length > 0) {
      rows.push(
        <View key="back-row" style={[styles.row, styles.backRowContainer]}>
          {backRowSeats.map((seat) => (
            <View 
              key={`back-${seat.id}`} 
              style={[styles.seat, seat.occupied ? styles.seatOccupied : styles.seatAvailable]}
            >
              <View style={styles.seatCushion} />
            </View>
          ))}
        </View>
      );
    }

    return rows;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.paddingContainer}>
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>LOVEBUS<Text style={{ color: COLORS.primary }}>SCAN</Text></Text>
            <Text style={styles.title}>Occupancy</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{availableCount} Available</Text>
          </View>
        </View>

        {/*bus tabs*/}
        <View style={styles.tabBar}>
          {BUS_DATA.map(bus => (
            <Pressable
              key={bus.id}
              onPress={() => setSelectedBus(bus)}
              style={[styles.tab, selectedBus.id === bus.id && styles.activeTab]}
            >
              <Text style={[styles.tabText, selectedBus.id === bus.id && styles.activeTabText]}>
                {bus.id}
              </Text>
            </Pressable>
          ))}
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <View style={styles.busCard}>
            <Text style={styles.routeLabel}>ACTIVE ROUTE</Text>
            <Text style={styles.routeName}>{selectedBus.route}</Text>

            <View style={styles.busInterior}>
              {/* cockpit or driver area*/}
              <View style={styles.cockpit}>
                <View style={styles.steeringWheel} />
                <Text style={styles.driverText}>Front of Bus</Text>
              </View>

              {/* dynamic available or occupied seating area */}
              <View style={styles.busBodyContainer}>
                {renderBusLayout()}
              </View>
            </View>

            {/* legend */}
            <View style={styles.footer}>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: COLORS.success }]} />
                <Text style={styles.legendLabel}>Available</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: COLORS.danger }]} />
                <Text style={styles.legendLabel}>Occupied</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  paddingContainer: { flex: 1, paddingHorizontal: 20, paddingTop: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 20 },
  brand: { fontSize: 12, fontWeight: '800', color: COLORS.textMuted, letterSpacing: 2 },
  title: { fontSize: 28, fontWeight: 'bold', color: COLORS.text },
  
  badge: { backgroundColor: 'rgba(249, 210, 18, 0.15)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  badgeText: { color: COLORS.primary, fontSize: 12, fontWeight: '700' },

  tabBar: { flexDirection: 'row', backgroundColor: COLORS.surface, borderRadius: 14, padding: 5, marginBottom: 20 },
  tab: { flex: 1, paddingVertical: 12, alignItems: 'center', borderRadius: 10 },
  activeTab: { backgroundColor: COLORS.primary },
  tabText: { color: COLORS.textMuted, fontWeight: '600', fontSize: 13 },
  activeTabText: { color: '#000' },

  scrollContent: { paddingBottom: 40 },
  busCard: { backgroundColor: COLORS.surface, borderRadius: 28, padding: 20, borderWidth: 1, borderColor: COLORS.border },
  routeLabel: { color: COLORS.textMuted, fontSize: 10, fontWeight: '700', letterSpacing: 1, marginBottom: 2 },
  routeName: { color: COLORS.text, fontSize: 18, fontWeight: '600', marginBottom: 25 },

  busInterior: { 
    backgroundColor: '#0a101f', 
    borderRadius: 45, 
    paddingVertical: 35, 
    paddingHorizontal: 10, 
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border 
  },
  cockpit: { 
    width: '100%', 
    borderBottomWidth: 1, 
    borderBottomColor: COLORS.border, 
    paddingBottom: 20, 
    marginBottom: 25, 
    flexDirection: 'row', 
    justifyContent: 'center', 
    gap: 12 
  },
  steeringWheel: { width: 35, height: 6, borderRadius: 3, backgroundColor: COLORS.border },
  driverText: { color: COLORS.textMuted, fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase' },

  busBodyContainer: { width: '100%' },
  row: { flexDirection: 'row', justifyContent: 'center', marginBottom: 10 },
  backRowContainer: { marginTop: 15, borderTopWidth: 1, borderTopColor: COLORS.border, paddingTop: 15 },
  
  seat: { 
    width: 34, 
    height: 34, 
    marginHorizontal: 3, 
    borderRadius: 7, 
    padding: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 2,
  },
  seatCushion: { 
    flex: 1, 
    borderRadius: 4, 
    opacity: 0.2, 
    backgroundColor: 'white', 
    borderBottomWidth: 2, 
    borderBottomColor: 'rgba(0,0,0,0.3)' 
  },
  seatAvailable: { backgroundColor: COLORS.success },
  seatOccupied: { backgroundColor: COLORS.danger },
  aisle: { width: 25 },

  footer: { 
    flexDirection: 'row', 
    justifyContent: 'center', 
    gap: 30, 
    marginTop: 25, 
    paddingTop: 20, 
    borderTopWidth: 1, 
    borderTopColor: COLORS.border 
  },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendLabel: { color: COLORS.textMuted, fontSize: 13, fontWeight: '500' },
});