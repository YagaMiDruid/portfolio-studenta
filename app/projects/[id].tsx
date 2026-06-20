import React from 'react';
import {
  View, Text, SafeAreaView, ScrollView,
  StyleSheet, TouchableOpacity, Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useProjects } from '../../context/ProjectsContext';

export default function ProjectDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { projects, removeProject } = useProjects();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.notFound}>Nie znaleziono projektu</Text>
        <TouchableOpacity style={styles.buttonBack} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Wróć do listy</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const confirmDelete = () => {
    Alert.alert('Usuń projekt', `Czy na pewno chcesz usunąć "${project.name}"?`, [
      { text: 'Anuluj', style: 'cancel' },
      { text: 'Usuń', style: 'destructive', onPress: () => { removeProject(id as string); router.back(); } },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View style={styles.card}>
          <Text style={styles.name}>{project.name}</Text>
          <Text style={styles.description}>{project.description}</Text>

          <Text style={styles.sectionTitle}>Technologie</Text>
          {project.technologies.map((tech, index) => (
            <Text key={index} style={styles.techItem}>• {tech}</Text>
          ))}

          <Text style={styles.sectionTitle}>Rok realizacji</Text>
          <Text style={styles.description}>{project.year}</Text>

          <TouchableOpacity style={styles.buttonDelete} onPress={confirmDelete}>
            <Text style={styles.buttonText}>Usuń projekt</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.buttonBack} onPress={() => router.back()}>
            <Text style={styles.buttonText}>Wróć do listy</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f4f8' },
  card: { backgroundColor: '#ffffff', borderRadius: 12, padding: 20, elevation: 3, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } },
  name: { fontSize: 26, fontWeight: 'bold', marginBottom: 12 },
  description: { fontSize: 16, lineHeight: 24, color: '#333333' },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginTop: 16, marginBottom: 8 },
  techItem: { fontSize: 15, marginBottom: 4, color: '#333333' },
  buttonDelete: { backgroundColor: '#ef4444', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8, alignItems: 'center', marginTop: 24 },
  buttonBack: { backgroundColor: '#666666', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8, alignItems: 'center', marginTop: 12 },
  buttonText: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
  notFound: { fontSize: 20, textAlign: 'center', marginTop: 100 },
});