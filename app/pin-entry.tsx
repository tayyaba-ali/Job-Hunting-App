import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import { useApp } from '@/contexts/AppContext';
import { ArrowLeft, Lock } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function PinEntryScreen() {
  const { authenticateUser } = useApp();
  const [pin, setPin] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleNumberPress = (number: string) => {
    if (pin.length < 4) {
      setPin(prev => prev + number);
    }
  };

  const handleBackspace = () => {
    setPin(prev => prev.slice(0, -1));
  };

  const handleSubmit = async () => {
    if (pin.length !== 4) {
      Alert.alert('Error', 'Please enter a 4-digit PIN');
      return;
    }

    setIsLoading(true);
    try {
      const isAuthenticated = await authenticateUser(pin);
      if (isAuthenticated) {
        router.replace('/(tabs)');
      } else {
        Alert.alert(
          'Authentication Failed', 
          'Invalid PIN or account not approved yet.\n\nIf you recently registered, please wait for admin approval. You will receive an email confirmation once approved.'
        );
        setPin('');
      }
    } catch (error) {
      Alert.alert('Error', 'Authentication failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const renderPinDot = (index: number) => (
    <View
      key={index}
      style={[
        styles.pinDot,
        index < pin.length ? styles.pinDotFilled : styles.pinDotEmpty
      ]}
    />
  );

  const renderNumberButton = (number: string) => (
    <TouchableOpacity
      key={number}
      style={styles.numberButton}
      onPress={() => handleNumberPress(number)}
      activeOpacity={0.7}
    >
      <Text style={styles.numberButtonText}>{number}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft color="#1e3a8a" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Enter PIN</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.lockIconContainer}>
          <Lock color="#3b82f6" size={48} strokeWidth={1.5} />
        </View>

        <Text style={styles.title}>Enter Your PIN</Text>
        <Text style={styles.subtitle}>
          Please enter your 4-digit PIN to access your account
        </Text>

        <View style={styles.pinContainer}>
          {[0, 1, 2, 3].map(renderPinDot)}
        </View>

        <View style={styles.keypad}>
          <View style={styles.keypadRow}>
            {['1', '2', '3'].map(renderNumberButton)}
          </View>
          <View style={styles.keypadRow}>
            {['4', '5', '6'].map(renderNumberButton)}
          </View>
          <View style={styles.keypadRow}>
            {['7', '8', '9'].map(renderNumberButton)}
          </View>
          <View style={styles.keypadRow}>
            <View style={styles.numberButton} />
            {renderNumberButton('0')}
            <TouchableOpacity
              style={styles.numberButton}
              onPress={handleBackspace}
              activeOpacity={0.7}
            >
              <Text style={styles.backspaceText}>⌫</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity
          style={[
            styles.submitButton,
            pin.length !== 4 && styles.submitButtonDisabled,
            isLoading && styles.submitButtonDisabled
          ]}
          onPress={handleSubmit}
          disabled={pin.length !== 4 || isLoading}
          activeOpacity={0.8}
        >
          <Text style={styles.submitButtonText}>
            {isLoading ? 'Verifying...' : 'Continue'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.registerLink}
          onPress={() => router.push('/register')}
        >
          <Text style={styles.registerLinkText}>
            Don't have an account? Register here
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  backButton: {
    padding: 8,
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e3a8a',
  },
  content: {
    flex: 1,
    paddingHorizontal: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#eff6ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
  },
  pinContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 40,
    gap: 16,
  },
  pinDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
  },
  pinDotEmpty: {
    borderColor: '#d1d5db',
    backgroundColor: 'transparent',
  },
  pinDotFilled: {
    borderColor: '#3b82f6',
    backgroundColor: '#3b82f6',
  },
  keypad: {
    marginBottom: 32,
  },
  keypadRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16,
    gap: 24,
  },
  numberButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  numberButtonText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1e293b',
  },
  backspaceText: {
    fontSize: 24,
    color: '#64748b',
  },
  submitButton: {
    backgroundColor: '#1e3a8a',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    minWidth: 200,
    alignItems: 'center',
    marginBottom: 24,
  },
  submitButtonDisabled: {
    backgroundColor: '#94a3b8',
  },
  submitButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  registerLink: {
    padding: 8,
  },
  registerLinkText: {
    color: '#3b82f6',
    fontSize: 14,
    fontWeight: '500',
  },
});