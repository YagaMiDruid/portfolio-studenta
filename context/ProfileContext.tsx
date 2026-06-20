import React, { createContext, useContext, useEffect, useState } from 'react';
import { saveData, loadData } from '../utils/storage';

export type Profile = {
  name: string;
  bio: string;
  skills: string[];
};

type Ctx = {
  profile: Profile;
  updateProfile: (p: Profile) => void;
};

const ProfileContext = createContext<Ctx | null>(null);
const STORAGE_KEY = '@profile';

const defaultProfile: Profile = {
  name: 'Pavlo Zbuker',
  bio: 'Jestem studentem informatyki z pasją do programowania mobilnego. Interesuję się tworzeniem aplikacji na platformy iOS i Android.',
  skills: ['JavaScript', 'TypeScript', 'React Native', 'HTML & CSS', 'Git', 'Python'],
};

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<Profile>(defaultProfile);

  useEffect(() => {
    (async () => {
      const stored = await loadData<Profile>(STORAGE_KEY);
      if (stored) setProfile(stored);
    })();
  }, []);

  const updateProfile = (p: Profile) => {
    setProfile(p);
    saveData(STORAGE_KEY, p);
  };

  return (
    <ProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile musi byc uzyty w ProfileProvider');
  return ctx;
}