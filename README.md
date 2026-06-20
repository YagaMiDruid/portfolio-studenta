Portfolio Studenta

Aplikacja mobilna stworzona w React Native / Expo prezentująca portfolio studenta Pavlo Zbuker.

---

Opis projektu

Portfolio Studenta to aplikacja mobilna umożliwiająca prezentację profilu studenta, jego projektów oraz danych kontaktowych. Użytkownik może dodawać nowe projekty, edytować dane profilu, a wszystkie zmiany są zapisywane lokalnie na urządzeniu.

---

Instrukcja uruchomienia

Wymagania
- Node.js (wersja 20.x lub nowsza)
- Aplikacja **Expo Go** na telefonie (Android / iOS)
- Telefon i komputer w tej samej sieci Wi-Fi

Kroki

1. Sklonuj repozytorium:
```bash
git clone https://github.com/YagaMiDruid/portfolio-studenta.git
cd portfolio-studenta
```

2. Zainstaluj zależności:
```bash
npm install --legacy-peer-deps
```

3. Uruchom serwer deweloperski:
```bash
npx expo start --clear
```

4. Zeskanuj kod QR w aplikacji **Expo Go** na telefonie.

---

Lista funkcjonalności

Ekrany
- Profil – zdjęcie, imię, opis "O mnie", lista umiejętności
- Projekty – lista projektów w formie kart
- Szczegóły projektu – nazwa, opis, technologie, rok realizacji
- Kontakt – dane kontaktowe z przyciskami do e-maila, GitHub, LinkedIn, ArtStation

Funkcje
-  Edycja danych profilu (imię, opis, umiejętności)
-  Dodawanie nowych projektów przez formularz
-  Usuwanie projektów (z listy i z ekranu szczegółów)
-  Walidacja danych w formularzach
-  Trwałe zapisywanie danych (AsyncStorage)
-  Otwieranie linków zewnętrznych (e-mail, GitHub, LinkedIn, ArtStation)

Nawigacja
- Nawigacja dolna Tabs (Profil, Projekty, Kontakt)
- Nawigacja Stack (lista projektów → szczegóły)
- Routing dynamiczny `[id].tsx`

---

Technologie

| Technologia | Wersja |
|---|---|
| React Native | 0.81.5 |
| Expo | ~54.0.34 |
| Expo Router | ~6.0.24 |
| AsyncStorage | 2.2.0 |
| TypeScript | ~5.9.2 |

---

## 📁 Struktura projektu

```
portfolio-studenta/
├── app/
│   ├── _layout.tsx          # Główny layout (Tabs)
│   ├── index.tsx            # Ekran Profil
│   ├── contact.tsx          # Ekran Kontakt
│   └── projects/
│       ├── _layout.tsx      # Layout Stack
│       ├── index.tsx        # Lista projektów
│       ├── new.tsx          # Formularz dodawania
│       └── [id].tsx         # Szczegóły projektu
├── context/
│   ├── ProjectsContext.tsx  # Globalny stan projektów
│   └── ProfileContext.tsx   # Globalny stan profilu
├── data/
│   └── projects.ts          # Dane startowe projektów
├── utils/
│   └── storage.ts           # Funkcje AsyncStorage
└── assets/
    └── profile.png          # Zdjęcie profilowe
```

---

Autor

Pavlo Zbuker
- GitHub: [YagaMiDruid](https://github.com/YagaMiDruid)
- LinkedIn: [zbuker-pavlo](https://www.linkedin.com/in/zbuker-pavlo-aab537360/)
- E-mail: zbuker.pavlo@gmail.com
- ArtStation: [yagami_hills](https://www.artstation.com/yagami_hills)

---

Przedmiot
Programowanie mobilne na iOS
Rok akademicki 2025/2026
