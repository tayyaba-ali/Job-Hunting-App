import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { router } from 'expo-router';
import { useApp } from '@/contexts/AppContext';
import { ArrowLeft, Upload, User, Mail, Phone, MapPin, Building } from 'lucide-react-native';
import * as DocumentPicker from 'expo-document-picker';

interface FormData {
  firstName: string;
  lastName: string;
  mobile: string;
  email: string;
  pin: string;
  address: string;
  city: string;
  userType: 'JobSeeker' | 'Employer';
  cvUri?: string;
}

const cities = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 
  'Pune', 'Ahmedabad', 'Surat', 'Jaipur', 'Lucknow', 'Kanpur'
];

export default function RegisterScreen() {
  const { registerUser } = useApp();
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    mobile: '',
    email: '',
    pin: '',
    address: '',
    city: '',
    userType: 'JobSeeker',
    cvUri: undefined,
  });
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCVUpload = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
        copyToCacheDirectory: true,
      });
      
      if (!result.canceled) {
        updateFormData('cvUri', result.assets[0].uri);
        Alert.alert('Success', 'CV uploaded successfully!');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to upload CV. Please try again.');
    }
  };

  const validateForm = (): boolean => {
    if (!formData.firstName.trim()) {
      Alert.alert('Error', 'Please enter your first name');
      return false;
    }
    if (!formData.lastName.trim()) {
      Alert.alert('Error', 'Please enter your last name');
      return false;
    }
    if (!formData.mobile.trim() || formData.mobile.length < 10) {
      Alert.alert('Error', 'Please enter a valid mobile number');
      return false;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      Alert.alert('Error', 'Please enter a valid email address');
      return false;
    }
    if (!formData.pin.trim() || formData.pin.length !== 4) {
      Alert.alert('Error', 'Please enter a 4-digit PIN');
      return false;
    }
    if (!formData.address.trim()) {
      Alert.alert('Error', 'Please enter your address');
      return false;
    }
    if (!formData.city.trim()) {
      Alert.alert('Error', 'Please select your city');
      return false;
    }
    if (formData.userType === 'JobSeeker' && !formData.cvUri) {
      Alert.alert('Error', 'Please upload your CV for Job Seeker registration');
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await registerUser(formData);
      Alert.alert(
        'Registration Successful!', 
        `Your application has been submitted for admin approval.\n\nYou will receive a confirmation email at ${formData.email} once your account is approved by our admin team.\n\nThis usually takes 1-2 business days.`,
        [{ text: 'OK', onPress: () => router.replace('/') }]
      );
    } catch (error) {
      Alert.alert('Error', 'Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft color="#1e3a8a" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Register</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <View style={styles.inputContainer}>
              <User color="#64748b" size={20} />
              <TextInput
                style={styles.textInput}
                placeholder="First Name"
                value={formData.firstName}
                onChangeText={(value) => updateFormData('firstName', value)}
                autoCapitalize="words"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.inputContainer}>
              <User color="#64748b" size={20} />
              <TextInput
                style={styles.textInput}
                placeholder="Last Name"
                value={formData.lastName}
                onChangeText={(value) => updateFormData('lastName', value)}
                autoCapitalize="words"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.inputContainer}>
              <Phone color="#64748b" size={20} />
              <TextInput
                style={styles.textInput}
                placeholder="Mobile Number"
                value={formData.mobile}
                onChangeText={(value) => updateFormData('mobile', value)}
                keyboardType="phone-pad"
                maxLength={10}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.inputContainer}>
              <Mail color="#64748b" size={20} />
              <TextInput
                style={styles.textInput}
                placeholder="Email Address"
                value={formData.email}
                onChangeText={(value) => updateFormData('email', value)}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.inputContainer}>
              <Text style={styles.pinIcon}>🔐</Text>
              <TextInput
                style={styles.textInput}
                placeholder="4-Digit PIN"
                value={formData.pin}
                onChangeText={(value) => updateFormData('pin', value)}
                keyboardType="numeric"
                maxLength={4}
                secureTextEntry
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.inputContainer}>
              <MapPin color="#64748b" size={20} />
              <TextInput
                style={styles.textInput}
                placeholder="Address"
                value={formData.address}
                onChangeText={(value) => updateFormData('address', value)}
                multiline
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <TouchableOpacity 
              style={styles.inputContainer}
              onPress={() => setShowCityDropdown(!showCityDropdown)}
            >
              <Building color="#64748b" size={20} />
              <Text style={[styles.textInput, { color: formData.city ? '#000' : '#999' }]}>
                {formData.city || 'Select City'}
              </Text>
            </TouchableOpacity>
            {showCityDropdown && (
              <View style={styles.dropdown}>
                {cities.map((city) => (
                  <TouchableOpacity
                    key={city}
                    style={styles.dropdownItem}
                    onPress={() => {
                      updateFormData('city', city);
                      setShowCityDropdown(false);
                    }}
                  >
                    <Text style={styles.dropdownText}>{city}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          <View style={styles.radioGroup}>
            <Text style={styles.radioLabel}>I am a:</Text>
            <View style={styles.radioButtons}>
              <TouchableOpacity
                style={[styles.radioButton, formData.userType === 'JobSeeker' && styles.radioButtonActive]}
                onPress={() => updateFormData('userType', 'JobSeeker')}
              >
                <Text style={[styles.radioText, formData.userType === 'JobSeeker' && styles.radioTextActive]}>
                  Job Seeker
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.radioButton, formData.userType === 'Employer' && styles.radioButtonActive]}
                onPress={() => updateFormData('userType', 'Employer')}
              >
                <Text style={[styles.radioText, formData.userType === 'Employer' && styles.radioTextActive]}>
                  Employer
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {formData.userType === 'JobSeeker' && (
            <View style={styles.inputGroup}>
              <TouchableOpacity
                style={[styles.uploadButton, formData.cvUri && styles.uploadButtonSuccess]}
                onPress={handleCVUpload}
              >
                <Upload color={formData.cvUri ? "#22c55e" : "#64748b"} size={20} />
                <Text style={[styles.uploadText, formData.cvUri && styles.uploadTextSuccess]}>
                  {formData.cvUri ? "CV Uploaded ✓" : "Upload CV (PDF/DOC)"}
                </Text>
              </TouchableOpacity>
            </View>
          )}

          <TouchableOpacity
            style={[styles.submitButton, isSubmitting && styles.submitButtonDisabled]}
            onPress={handleSubmit}
            disabled={isSubmitting}
          >
            <Text style={styles.submitButtonText}>
              {isSubmitting ? 'Submitting...' : 'Register'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
  scrollView: {
    flex: 1,
  },
  form: {
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
    position: 'relative',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  textInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#000',
  },
  pinIcon: {
    fontSize: 20,
    marginRight: -4,
  },
  dropdown: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    maxHeight: 200,
    zIndex: 1000,
    elevation: 5,
  },
  dropdownItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  dropdownText: {
    fontSize: 16,
    color: '#334155',
  },
  radioGroup: {
    marginBottom: 20,
  },
  radioLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  radioButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  radioButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    alignItems: 'center',
  },
  radioButtonActive: {
    borderColor: '#3b82f6',
    backgroundColor: '#eff6ff',
  },
  radioText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#64748b',
  },
  radioTextActive: {
    color: '#3b82f6',
    fontWeight: '600',
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderWidth: 2,
    borderColor: '#e2e8f0',
    borderStyle: 'dashed',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  uploadButtonSuccess: {
    borderColor: '#22c55e',
    backgroundColor: '#f0fdf4',
  },
  uploadText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
    color: '#64748b',
  },
  uploadTextSuccess: {
    color: '#22c55e',
  },
  submitButton: {
    backgroundColor: '#1e3a8a',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  submitButtonDisabled: {
    backgroundColor: '#94a3b8',
  },
  submitButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});