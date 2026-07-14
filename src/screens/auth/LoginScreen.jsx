import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Button from '../../components/Button';
import InputField from '../../components/InputField';
import { useAuth } from '../../context/AuthContext';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const { login } = useAuth();

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const usernameRegex = /^[a-zA-Z0-9_]{3,}$/;
    if (!email.trim()) {
      newErrors.email = 'Email tidak boleh kosong';
    } else if (!emailRegex.test(email.trim()) && !usernameRegex.test(email.trim())) {
      newErrors.email = 'Format email atau username tidak valid';
    }
    if (!password.trim()) {
      newErrors.password = 'Password tidak boleh kosong';
    } else if (password.length < 5) {
      newErrors.password = 'Password minimal 5 karakter';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    setApiError('');
    if (!validate()) return;
    setLoading(true);
    try {
      await login(email.trim(), password);
    } catch (error) {
      const message =
        error.response?.data?.message ||
        (error.response?.status === 400 ? 'Email atau password salah' : null) ||
        'Terjadi kesalahan. Silakan coba lagi.';
      setApiError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.logoSection}>
          <LinearGradient
            colors={['#B86CFF', '#9333EA']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.logoCircle}
          >
            <Ionicons name="school-outline" size={40} color="#FFFFFF" />
          </LinearGradient>
          <Text style={styles.logoText}>KampusMarket</Text>
        </View>

        <View style={styles.header}>
          <Text style={styles.title}>Selamat Datang</Text>
          <Text style={styles.subtitle}>Masuk untuk mulai berbelanja</Text>
        </View>

        {apiError ? (
          <View style={styles.apiErrorBox}>
            <Text style={styles.apiErrorText}>{apiError}</Text>
          </View>
        ) : null}

        <InputField
          label="Email / Username"
          value={email}
          onChangeText={(text) => { setEmail(text); setErrors((prev) => ({ ...prev, email: '' })); }}
          placeholder="Masukkan email atau username"
          keyboardType="email-address"
          error={errors.email}
          leftIcon="mail-outline"
        />

        <InputField
          label="Password"
          value={password}
          onChangeText={(text) => { setPassword(text); setErrors((prev) => ({ ...prev, password: '' })); }}
          placeholder="Masukkan password"
          secureTextEntry
          error={errors.password}
          leftIcon="lock-closed-outline"
        />

        <Button title="Login" onPress={handleLogin} loading={loading} />

        <View style={styles.testCreds}>
          <Ionicons name="information-circle-outline" size={14} color="#B86CFF" />
          <Text style={styles.testCredsText}>
            Test: emilys / emilyspass
          </Text>
        </View>

        <TouchableOpacity
          style={styles.linkContainer}
          onPress={() => navigation.navigate('Register')}
        >
          <Text style={styles.link}>
            Belum punya akun?{' '}
            <Text style={styles.linkBold}>Daftar</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFC',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logoCircle: {
    width: 72,
    height: 72,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    elevation: 6,
    shadowColor: '#9333EA',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  logoText: {
    fontSize: 26,
    fontWeight: '700',
    color: '#9333EA',
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1E1E1E',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    color: '#7C7C7C',
  },
  apiErrorBox: {
    backgroundColor: '#FEF2F2',
    borderRadius: 20,
    padding: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  apiErrorText: {
    color: '#EF4444',
    fontSize: 13,
    textAlign: 'center',
    fontWeight: '500',
  },
  testCreds: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#F8EEFF',
    borderRadius: 20,
  },
  testCredsText: {
    fontSize: 12,
    color: '#B86CFF',
    fontWeight: '600',
    marginLeft: 6,
  },
  linkContainer: {
    alignItems: 'center',
    marginTop: 28,
  },
  link: {
    fontSize: 15,
    color: '#7C7C7C',
  },
  linkBold: {
    color: '#B86CFF',
    fontWeight: '600',
  },
});

export default LoginScreen;
