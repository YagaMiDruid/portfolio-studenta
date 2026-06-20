import React, { useState } from 'react';
import {
  View, Text, SafeAreaView, ScrollView, StyleSheet,
  TouchableOpacity, Alert, Image, TextInput,
} from 'react-native';
import { useProfile } from '../context/ProfileContext';

export default function ProfileScreen() {
  const { profile, updateProfile } = useProfile();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [skills, setSkills] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const startEdit = () => {
    setName(profile.name);
    setBio(profile.bio);
    setSkills(profile.skills.join(', '));
    setErrors({});
    setEditing(true);
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (name.trim().length < 2) e.name = 'Min. 2 znaki';
    if (bio.trim().length < 10) e.bio = 'Min. 10 znaków';
    const s = skills.split(',').map(t => t.trim()).filter(Boolean);
    if (s.length === 0) e.skills = 'Podaj min. 1 umiejętność';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    const s = skills.split(',').map(t => t.trim()).filter(Boolean);
    updateProfile({ name: name.trim(), bio: bio.trim(), skills: s });
    setEditing(false);
  };

  if (editing) {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={{ padding: 20 }}>
          <Text style={styles.title}>Edytuj profil</Text>

          <Text style={styles.label}>Imię i nazwisko</Text>
          <TextInput
            style={[styles.input, errors.name ? styles.inputError : null]}
            value={name}
            onChangeText={setName}
            placeholder="Twoje imię i nazwisko"
          />
          {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}

          <Text style={styles.label}>O mnie</Text>
          <TextInput
            style={[styles.input, errors.bio ? styles.inputError : null, { height: 80 }]}
            value={bio}
            onChangeText={setBio}
            placeholder="Krótki opis..."
            multiline
          />
          {errors.bio && <Text style={styles.errorText}>{errors.bio}</Text>}

          <Text style={styles.label}>Umiejętności (oddzielone przecinkami)</Text>
          <TextInput
            style={[styles.input, errors.skills ? styles.inputError : null]}
            value={skills}
            onChangeText={setSkills}
            placeholder="np. React Native, Python"
          />
          {errors.skills && <Text style={styles.errorText}>{errors.skills}</Text>}

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.buttonText}>Zapisz</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cancelButton} onPress={() => setEditing(false)}>
            <Text style={styles.buttonText}>Anuluj</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Portfolio Studenta</Text>
        <View style={styles.card}>
          <Image
            source={require('../assets/profile.png')}
            style={styles.image}
          />
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.subtitle}>Informatyka, 3 rok</Text>

          <Text style={styles.sectionTitle}>O mnie</Text>
          <Text style={styles.description}>{profile.bio}</Text>

          <Text style={styles.sectionTitle}>Umiejętności</Text>
          {profile.skills.map((skill, index) => (
            <Text key={index} style={styles.skillItem}>• {skill}</Text>
          ))}

          <TouchableOpacity style={styles.editButton} onPress={startEdit}>
            <Text style={styles.buttonText}>Edytuj profil</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={() => Alert.alert('Cześć!', `Jestem ${profile.name} - student informatyki!`)}
          >
            <Text style={styles.buttonText}>Zobacz więcej</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f4f8' },
  scrollContent: { padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginTop: 40, marginBottom: 20 },
  card: { backgroundColor: '#ffffff', borderRadius: 12, padding: 20, elevation: 3, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } },
  image: { width: 120, height: 120, borderRadius: 60, alignSelf: 'center', marginBottom: 16 },
  name: { fontSize: 24, fontWeight: 'bold', marginBottom: 4 },
  subtitle: { fontSize: 16, color: '#666666', marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginTop: 16, marginBottom: 8 },
  description: { fontSize: 15, lineHeight: 22, color: '#333333' },
  skillItem: { fontSize: 15, marginBottom: 4, color: '#333333' },
  editButton: { marginTop: 24, backgroundColor: '#6366f1', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  button: { marginTop: 12, backgroundColor: '#10b981', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
  label: { fontSize: 14, fontWeight: '600', marginTop: 12, marginBottom: 6 },
  input: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, fontSize: 15 },
  inputError: { borderColor: '#ef4444' },
  errorText: { color: '#ef4444', fontSize: 12, marginTop: 4 },
  saveButton: { backgroundColor: '#3b82f6', paddingVertical: 14, borderRadius: 8, alignItems: 'center', marginTop: 24 },
  cancelButton: { backgroundColor: '#666666', paddingVertical: 14, borderRadius: 8, alignItems: 'center', marginTop: 12 },
});