import React from 'react';
import {
  View, Text, SafeAreaView, FlatList,
  StyleSheet, TouchableOpacity, Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useProjects } from '../../context/ProjectsContext';

export default function ProjectsScreen() {
  const router = useRouter();
  const { projects, removeProject } = useProjects();

  const confirmDelete = (id: string, name: string) => {
    Alert.alert(
      'Usuń projekt',
      `Czy na pewno chcesz usunąć projekt "${name}"?`,
      [
        { text: 'Anuluj', style: 'cancel' },
        { text: 'Usuń', style: 'destructive', onPress: () => removeProject(id) },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Moje projekty</Text>
      <FlatList
        data={projects}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 20 }}
        ListHeaderComponent={
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => router.push('/projects/new')}
          >
            <Text style={styles.addButtonText}>+ Dodaj projekt</Text>
          </TouchableOpacity>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/projects/${item.id}`)}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.projectName}>{item.name}</Text>
              <TouchableOpacity onPress={() => confirmDelete(item.id, item.name)}>
                <Text style={styles.deleteBtn}>Usuń</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.projectDesc}>{item.description}</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f4f8' },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginTop: 40, marginBottom: 10 },
  addButton: { backgroundColor: '#10b981', paddingVertical: 12, borderRadius: 8, alignItems: 'center', marginBottom: 16 },
  addButtonText: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
  card: { backgroundColor: '#ffffff', borderRadius: 10, padding: 16, marginBottom: 12, elevation: 2, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4, shadowOffset: { width: 0, height: 1 } },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  projectName: { fontSize: 18, fontWeight: 'bold', flex: 1 },
  projectDesc: { fontSize: 14, color: '#666666' },
  deleteBtn: { color: '#ef4444', fontSize: 14, fontWeight: '600', marginLeft: 8 },
});