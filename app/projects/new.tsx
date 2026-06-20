import React, { useState } from 'react';
import {
  View, Text, SafeAreaView, ScrollView, StyleSheet,
  TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useProjects } from '../../context/ProjectsContext';

export default function NewProjectScreen() {
  const router = useRouter();
  const { addProject } = useProjects();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [technologies, setTechnologies] = useState('');
  const [year, setYear] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (name.trim().length < 3) e.name = 'Min. 3 znaki';
    if (description.trim().length < 10) e.description = 'Min. 10 znaków';
    const techs = technologies.split(',').map(t => t.trim()).filter(Boolean);
    if (techs.length === 0) e.technologies = 'Podaj min. 1 technologię';
    const y = parseInt(year, 10);
    if (isNaN(y) || y < 2000 || y > 2030) e.year = 'Rok 2000-2030';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    const techs = technologies.split(',').map(t => t.trim()).filter(Boolean);
    addProject({
      name: name.trim(),
      description: description.trim(),
      technologies: techs,
      year: parseInt(year, 10),
    });
    Alert.alert('Sukces', 'Projekt dodany!');
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ padding: 20 }}>
          <Text style={styles.title}>Nowy projekt</Text>

          <Text style={styles.label}>Nazwa projektu</Text>
          <TextInput
            style={[styles.input, errors.name ? styles.inputError : null]}
            value={name}
            onChangeText={setName}
            placeholder="Wpisz nazwę projektu"
          />
          {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}

          <Text style={styles.label}>Opis</Text>
          <TextInput
            style={[styles.input, errors.description ? styles.inputError : null, { height: 80 }]}
            value={description}
            onChangeText={setDescription}
            placeholder="Wpisz opis projektu"
            multiline
          />
          {errors.description && <Text style={styles.errorText}>{errors.description}</Text>}

          <Text style={styles.label}>Technologie (oddzielone przecinkami)</Text>
          <TextInput
            style={[styles.input, errors.technologies ? styles.inputError : null]}
            value={technologies}
            onChangeText={setTechnologies}
            placeholder="np. React Native, TypeScript"
          />
          {errors.technologies && <Text style={styles.errorText}>{errors.technologies}</Text>}

          <Text style={styles.label}>Rok realizacji</Text>
          <TextInput
            style={[styles.input, errors.year ? styles.inputError : null]}
            value={year}
            onChangeText={setYear}
            placeholder="np. 2024"
            keyboardType="numeric"
          />
          {errors.year && <Text style={styles.errorText}>{errors.year}</Text>}

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Zapisz projekt</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancelButton} onPress={() => router.back()}>
            <Text style={styles.cancelButtonText}>Anuluj</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f4f8' },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '600', marginTop: 12, marginBottom: 6 },
  input: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, fontSize: 15 },
  inputError: { borderColor: '#ef4444' },
  errorText: { color: '#ef4444', fontSize: 12, marginTop: 4 },
  saveButton: { backgroundColor: '#3b82f6', paddingVertical: 14, borderRadius: 8, alignItems: 'center', marginTop: 24 },
  saveButtonText: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
  cancelButton: { backgroundColor: '#666666', paddingVertical: 14, borderRadius: 8, alignItems: 'center', marginTop: 12 },
  cancelButtonText: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
});