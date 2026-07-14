# KampusMarket 🎓

Aplikasi **KampusMarket** adalah marketplace jual-beli barang bekas mahasiswa yang dibangun menggunakan **React Native (Expo)** dengan sumber data dari **API DummyJSON**. Proyek ini dibuat sebagai tugas **Ujian Akhir Semester (UAS) Praktikum Pemrograman Mobile**.

---

## Identitas Kelompok

| Nama | NPM |
|------|-----|
| **Cinta Valencia Damanhuri** | 233510705 |
| **Refiona Asri Rizky** | 233510386 |

**Universitas Islam Riau**  
**Fakultas Teknik**  
**Program Studi Teknik Informatika**  
Tahun Akademik 2025/2026

---

## Daftar Isi

- [Fitur Aplikasi](#fitur-aplikasi)
- [Teknologi yang Digunakan](#teknologi-yang-digunakan)
- [Struktur Proyek](#struktur-proyek)
- [API yang Digunakan](#api-yang-digunakan)
- [Cara Menjalankan Aplikasi](#cara-menjalankan-aplikasi)
- [Bobot Penilaian](#bobot-penilaian)

---

## Fitur Aplikasi

### 1. Halaman Login
- Input Email/Username dan Password
- Validasi form (email/username tidak boleh kosong, format valid, password minimal 5 karakter)
- Login melalui API DummyJSON atau akun registrasi lokal
- Tombol navigasi ke halaman Register

### 2. Halaman Register
- Input Nama Lengkap, Email, Username, Password, dan Konfirmasi Password
- Validasi form (semua field wajib, email valid, password minimal 6 karakter, konfirmasi password cocok)
- Data disimpan sementara di AsyncStorage

### 3. Halaman Home / Katalog Produk
- **Search Bar** — pencarian produk real-time dengan debounce
- **Filter Kategori** — chip kategori horizontal untuk menyaring produk
- **FlatList 2 kolom** — daftar produk efisien dengan virtualisasi
- Setiap produk menampilkan: gambar, nama, harga, rating, kategori, dan tombol wishlist
- Status **Loading**, **Success**, dan **Error**

### 4. Halaman Detail Produk
- Foto produk (horizontal scroll)
- Nama, harga, deskripsi, brand, kategori, rating, dan stok
- Tombol Tambah/Hapus Wishlist
- Tombol Hubungi Penjual

### 5. Bottom Tab Navigation
- **Beranda** (Home) — katalog produk
- **Wishlist** — daftar produk favorit
- **Profil** — data pengguna dan tombol logout
- User **wajib login** sebelum mengakses tab

---

## Teknologi yang Digunakan

| Teknologi | Versi |
|-----------|-------|
| React Native | 0.81.5 |
| Expo | ~54.0.0 |
| React Navigation (Stack + Bottom Tabs) | ^7.x |
| Axios | ^1.18.1 |
| AsyncStorage | 2.2.0 |
| expo-linear-gradient | ~15.0.8 |
| @expo/vector-icons (Ionicons) | ^15.0.2 |

---

## Struktur Proyek

```
KampusMarket/
├── App.js                          # Entry point (providers + navigator)
├── index.js                        # Expo register root
├── package.json
│
└── src/
    ├── components/                 # Reusable Components (min 3)
    │   ├── Button.jsx              # Tombol (primary/secondary/danger + loading)
    │   ├── InputField.jsx          # Input dengan label, icon, error
    │   ├── ProductCard.jsx         # Kartu produk (gambar, nama, harga, rating)
    │   ├── LoadingSpinner.jsx      # Loading indicator
    │   └── ErrorMessage.jsx        # Error display + retry button
    │
    ├── context/                    # State Management (Context API)
    │   ├── AuthContext.jsx         # Auth state (login/logout)
    │   └── WishlistContext.jsx     # Wishlist state (tambah/hapus)
    │
    ├── hooks/
    │   └── useFetch.js            # Custom hook fetching data
    │
    ├── navigation/
    │   ├── AppNavigator.jsx       # Root navigator (auth ↔ main)
    │   ├── AuthNavigator.jsx      # Stack: Login ↔ Register
    │   └── MainTabNavigator.jsx   # Bottom Tab + Stack Home → Detail
    │
    ├── screens/
    │   ├── auth/
    │   │   ├── LoginScreen.jsx    # Halaman login
    │   │   └── RegisterScreen.jsx # Halaman registrasi
    │   ├── home/
    │   │   ├── HomeScreen.jsx     # Katalog produk
    │   │   └── DetailScreen.jsx   # Detail produk
    │   ├── WishlistScreen.jsx     # Wishlist
    │   └── ProfileScreen.jsx      # Profil & logout
    │
    ├── services/
    │   └── api.js                 # Axios instance & API calls
    │
    └── utils/
        └── format.js              # Format harga Rupiah + kategori
```

---

## API yang Digunakan

Semua data bersumber dari **DummyJSON** (tidak perlu backend sendiri):

| Endpoint | Method | Kegunaan |
|----------|--------|----------|
| `https://dummyjson.com/products?limit=100` | GET | Ambil semua produk |
| `https://dummyjson.com/products/categories` | GET | Ambil daftar kategori |
| `https://dummyjson.com/products/category/{slug}` | GET | Produk berdasarkan kategori |
| `https://dummyjson.com/products/{id}` | GET | Detail produk by ID |
| `https://dummyjson.com/auth/login` | POST | Login simulasi |

**Akun demo:** `emilys` / `emilyspass`

---

## Cara Menjalankan Aplikasi

### Prasyarat

- Node.js (v18 atau lebih baru)
- Expo CLI (`npm install -g expo-cli`) atau npx expo
- Expo Go (di HP) atau emulator Android/iOS
- Git

### Langkah-langkah

1. **Clone repository**
   ```bash
   git clone https://github.com/username/kampusmarket.git
   cd kampusmarket
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Jalankan aplikasi**
   ```bash
   npm start
   ```
   atau
   ```bash
   npx expo start
   ```

4. **Buka di perangkat**
   - **HP (Expo Go)**: Scan QR code yang muncul di terminal
   - **Android Emulator**: Tekan `a` di terminal
   - **iOS Simulator**: Tekan `i` di terminal (macOS saja)
   - **Web**: Tekan `w` di terminal

5. **Login Demo**
   - Username: `emilys`
   - Password: `emilyspass`

---

## Bobot Penilaian

| Aspek | Bobot | Status |
|-------|-------|--------|
| Layout & Komponen (Flexbox, 5 reusable components) | 25% | ✅ |
| Lists & State Management (FlatList, Hooks, Context) | 25% | ✅ |
| Form & Navigasi (Validasi, Stack + Bottom Tab) | 30% | ✅ |
| Networking & API (Axios, Loading/Success/Error) | 15% | ✅ |
| Kualitas Kode & Git | 5% | ✅ |
| **Total** | **100%** | ✅ |

---

## Lisensi

Proyek ini dibuat untuk keperluan akademik — **UAS Praktikum Pemrograman Mobile**  
Universitas Islam Riau — Fakultas Teknik — Program Studi Teknik Informatika
