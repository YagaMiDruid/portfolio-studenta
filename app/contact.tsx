import React from 'react';
import {
  View, Text, SafeAreaView, ScrollView,
  StyleSheet, TouchableOpacity, Linking,
} from 'react-native';

export default function ContactScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.title}>Kontakt</Text>
        <View style={styles.card}>

          <Text style={styles.sectionTitle}>E-mail</Text>
          <Text style={styles.contactText}>zbuker.pavlo@gmail.com</Text>

          <Text style={styles.sectionTitle}>GitHub</Text>
          <Text style={styles.contactText}>github.com/YagaMiDruid</Text>

          <Text style={styles.sectionTitle}>LinkedIn</Text>
          <Text style={styles.contactText}>linkedin.com/in/zbuker-pavlo</Text>

          <Text style={styles.sectionTitle}>ArtStation</Text>
          <Text style={styles.contactText}>artstation.com/yagami_hills</Text>

          <Text style={styles.sectionTitle}>Lokalizacja</Text>
          <Text style={styles.contactText}>Katowice, Polska</Text>

          <TouchableOpacity
            style={styles.buttonBlue}
            onPress={() => Linking.openURL('mailto:zbuker.pavlo@gmail.com')}
          >
            <Text style={styles.buttonText}>Wyślij e-mail</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonDark}
            onPress={() => Linking.openURL('https://github.com/YagaMiDruid')}
          >
            <Text style={styles.buttonText}>Otwórz GitHub</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonLinkedIn}
            onPress={() => Linking.openURL('https://www.linkedin.com/in/zbuker-pavlo-aab537360/')}
          >
            <Text style={styles.buttonText}>Otwórz LinkedIn</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonArt}
            onPress={() => Linking.openURL('https://www.artstation.com/yagami_hills')}
          >
            <Text style={styles.buttonText}>Otwórz ArtStation</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f4f8' },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginTop: 40, marginBottom: 20 },
  card: { backgroundColor: '#ffffff', borderRadius: 12, padding: 20, elevation: 3, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 8, marginTop: 12 },
  contactText: { fontSize: 15, color: '#3b82f6', marginBottom: 8 },
  buttonBlue: { backgroundColor: '#3b82f6', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8, alignItems: 'center', marginTop: 12 },
  buttonDark: { backgroundColor: '#333333', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8, alignItems: 'center', marginTop: 12 },
  buttonLinkedIn: { backgroundColor: '#0077b5', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8, alignItems: 'center', marginTop: 12 },
  buttonArt: { backgroundColor: '#13aff0', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8, alignItems: 'center', marginTop: 12 },
  buttonText: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
});