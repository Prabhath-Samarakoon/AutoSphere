import { useState, useEffect, useRef } from 'react';
import {
  Animated,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
  Keyboard,
  TouchableWithoutFeedback,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import Button from '../../components/Button/Button';
import BrandLogo from '../../components/BrandLogo/BrandLogo';
import Input from '../../components/Input/Input';
import Loading from '../../components/Loading/Loading';
import { Colors, Spacing } from '../../theme';
import { styles } from './RegisterScreen.styles';
import {
  validateEmail,
  validatePassword,
  validateFullName,
  validatePhone,
  validateConfirmPassword,
} from '../../utils/validation';

const loginBackground = require('../../../assets/images/auth/login-background.jpg');

const FIELDS = [
  { key: 'fullName', label: 'Full Name', placeholder: 'Enter your full name', accessibilityLabel: 'Full Name input' },
  {
    key: 'email',
    label: 'Email Address',
    placeholder: 'Enter your email address',
    keyboardType: 'email-address',
    autoCapitalize: 'none',
    accessibilityLabel: 'Email input',
  },
  {
    key: 'phone',
    label: 'Phone Number',
    placeholder: 'Enter your phone number',
    keyboardType: 'phone-pad',
    accessibilityLabel: 'Phone number input',
  },
  {
    key: 'password',
    label: 'Password',
    placeholder: 'Enter your password',
    secureTextEntry: true,
    autoCapitalize: 'none',
    accessibilityLabel: 'Password input',
  },
  {
    key: 'confirmPassword',
    label: 'Confirm Password',
    placeholder: 'Confirm your password',
    secureTextEntry: true,
    autoCapitalize: 'none',
    accessibilityLabel: 'Confirm Password input',
  },
];

export default function RegisterScreen({ navigation }) {
  const [values, setValues] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [focusedField, setFocusedField] = useState(null);
  const [touched, setTouched] = useState({
    fullName: false,
    email: false,
    phone: false,
    password: false,
    confirmPassword: false,
  });
  const [isLoading, setIsLoading] = useState(false);

  const fullNameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const passwordRef = useRef(null);
  const confirmPasswordRef = useRef(null);

  const refs = {
    fullName: fullNameRef,
    email: emailRef,
    phone: phoneRef,
    password: passwordRef,
    confirmPassword: confirmPasswordRef,
  };

  const [cardOpacity] = useState(() => new Animated.Value(0));

  useEffect(() => {
    Animated.timing(cardOpacity, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, [cardOpacity]);

  const updateValue = (key, text) => {
    setValues((prev) => ({ ...prev, [key]: text }));
  };

  const errors = {
    fullName: validateFullName(values.fullName),
    email: validateEmail(values.email),
    phone: validatePhone(values.phone),
    password: validatePassword(values.password),
    confirmPassword: validateConfirmPassword(values.password, values.confirmPassword),
  };

  const isFormValid =
    values.fullName.trim() !== '' &&
    values.email.trim() !== '' &&
    values.phone.trim() !== '' &&
    values.password !== '' &&
    values.confirmPassword !== '' &&
    !errors.fullName &&
    !errors.email &&
    !errors.phone &&
    !errors.password &&
    !errors.confirmPassword;

  const handleRegister = () => {
    if (!isFormValid || isLoading) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert(
        'Success',
        'Account created successfully.',
        [
          {
            text: 'OK',
            onPress: () => navigation.navigate('Login'),
          },
        ],
        { cancelable: false }
      );
    }, 1000);
  };

  const getFieldKeyboardProps = (key, index) => {
    const isLast = index === FIELDS.length - 1;
    return {
      returnKeyType: isLast ? 'done' : 'next',
      onSubmitEditing: () => {
        if (!isLast) {
          const nextKey = FIELDS[index + 1].key;
          refs[nextKey].current?.focus();
        } else {
          if (isFormValid && !isLoading) {
            handleRegister();
          }
        }
      },
      blurOnSubmit: isLast,
    };
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.root}>
        <StatusBar style="light" translucent />

        <ImageBackground
          source={loginBackground}
          style={styles.background}
          imageStyle={styles.backgroundImage}
        >
          <View style={styles.overlay} />

          <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
            <KeyboardAvoidingView
              style={styles.keyboardView}
              behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
              <ScrollView
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled"
                bounces={false}
                showsVerticalScrollIndicator={false}
              >
                <Animated.View style={[styles.card, { opacity: cardOpacity }]}>
                  <View style={styles.brandSection}>
                    <BrandLogo size={76} accessibilityLabel="AutoSphere Logo" />
                    <Text style={styles.brandTitle}>Create Account</Text>
                    <Text style={styles.brandSubtitle}>
                      Ride & Fleet Management
                    </Text>
                  </View>

                  <View style={styles.form}>
                    {FIELDS.map((field, index) => (
                      <View key={field.key} style={styles.fieldGroup}>
                        <Text style={styles.label}>{field.label}</Text>
                        <Input
                          ref={refs[field.key]}
                          placeholder={field.placeholder}
                          value={values[field.key]}
                          onChangeText={(text) => updateValue(field.key, text)}
                          keyboardType={field.keyboardType || 'default'}
                          secureTextEntry={field.secureTextEntry || false}
                          autoCapitalize={field.autoCapitalize || 'sentences'}
                          autoCorrect={false}
                          containerStyle={{ marginBottom: 0 }}
                          style={[
                            styles.input,
                            focusedField === field.key && styles.inputFocused,
                          ]}
                          onFocus={() => setFocusedField(field.key)}
                          onBlur={() => {
                            setFocusedField(null);
                            setTouched((prev) => ({ ...prev, [field.key]: true }));
                          }}
                          placeholderTextColor={Colors.gray}
                          accessibilityLabel={field.accessibilityLabel}
                          {...getFieldKeyboardProps(field.key, index)}
                        />
                        {touched[field.key] && errors[field.key] ? (
                          <View style={styles.errorContainer}>
                            <Text style={styles.errorText}>{errors[field.key]}</Text>
                          </View>
                        ) : null}
                      </View>
                    ))}

                    {isLoading ? (
                      <View style={styles.loadingContainer}>
                        <Loading
                          size="small"
                          color={Colors.white}
                          style={{ backgroundColor: Colors.primary }}
                        />
                      </View>
                    ) : (
                      <Button
                        title="Register"
                        accessibilityLabel="Register button"
                        variant="primary"
                        style={styles.registerButton}
                        onPress={handleRegister}
                        disabled={!isFormValid}
                      />
                    )}

                    <View style={styles.footer}>
                      <Text style={styles.footerText}>
                        Already have an account?
                      </Text>
                      <Pressable
                        onPress={() => navigation.navigate('Login')}
                        hitSlop={Spacing.sm}
                        accessibilityLabel="Login"
                      >
                        <Text style={styles.footerLink}>Login</Text>
                      </Pressable>
                    </View>
                  </View>
                </Animated.View>
              </ScrollView>
            </KeyboardAvoidingView>
          </SafeAreaView>
        </ImageBackground>
      </View>
    </TouchableWithoutFeedback>
  );
}
