import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Button from '../../components/Button';
import InputField from '../../components/InputField';
import { useAuth } from '../../context/AuthContext';

const RegisterScreen = ({ navigation }) => {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.fullName.trim()) newErrors.fullName = 'Nama lengkap harus diisi';
    else if (form.fullName.trim().length < 3) newErrors.fullName = 'Nama lengkap minimal 3 karakter';
    if (!form.email.trim()) {
      newErrors.email = 'Email harus diisi';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = 'Format email tidak valid';
    }
    if (!form.username.trim()) newErrors.username = 'Username harus diisi';
    if (!form.password.trim()) {
      newErrors.password = 'Password harus diisi';
    } else if (form.password.length < 6) {
      newErrors.password = 'Password minimal 6 karakter';
    }
    if (!form.confirmPassword.trim()) {
      newErrors.confirmPassword = 'Konfirmasi password harus diisi';
    } else if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = 'Konfirmasi password tidak cocok';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      await AsyncStorage.setItem('registered_user', JSON.stringify(form));
      await login(form.username, form.password);
    } catch (error) {
      setErrors({ general: 'Registrasi gagal. Silakan coba lagi.' });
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
        <View style={styles.header}>
          <Text style={styles.title}>Buat Akun</Text>
          <Text style={styles.subtitle}>Daftar akun baru KampusMarket</Text>
        </View>

        {errors.general ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{errors.general}</Text>
          </View>
        ) : null}

        <InputField
          label="Nama Lengkap"
          value={form.fullName}
          onChangeText={(v) => updateField('fullName', v)}
          placeholder="Masukkan nama lengkap"
          error={errors.fullName}
          leftIcon="person-outline"
        />

        <InputField
          label="Email"
          value={form.email}
          onChangeText={(v) => updateField('email', v)}
          placeholder="Masukkan email"
          keyboardType="email-address"
          error={errors.email}
          leftIcon="mail-outline"
        />

        <InputField
          label="Username"
          value={form.username}
          onChangeText={(v) => updateField('username', v)}
          placeholder="Masukkan username"
          error={errors.username}
          leftIcon="at-outline"
        />

        <InputField
          label="Password"
          value={form.password}
          onChangeText={(v) => updateField('password', v)}
          placeholder="Masukkan password"
          secureTextEntry
          error={errors.password}
          leftIcon="lock-closed-outline"
        />

        <InputField
          label="Konfirmasi Password"
          value={form.confirmPassword}
          onChangeText={(v) => updateField('confirmPassword', v)}
          placeholder="Ulangi password"
          secureTextEntry
          error={errors.confirmPassword}
          leftIcon="lock-closed-outline"
        />

        <Button title="Daftar" onPress={handleRegister} loading={loading} />

        <TouchableOpacity
          style={styles.linkContainer}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.link}>
            Sudah punya akun?{' '}
            <Text style={styles.linkBold}>Login</Text>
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
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 32,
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
  errorBox: {
    backgroundColor: '#FEF2F2',
    borderRadius: 20,
    padding: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 13,
    textAlign: 'center',
    fontWeight: '500',
  },
  linkContainer: {
    alignItems: 'center',
    marginTop: 28,
    marginBottom: 20,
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

export default RegisterScreen;
