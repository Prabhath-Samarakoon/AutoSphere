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
import { styles } from './LoginScreen.styles';
import { validateEmail, validatePassword } from '../../utils/validation';

const loginBackground = require('../../../assets/images/auth/login-background.jpg');

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const emailInputRef = useRef(null);
  const passwordInputRef = useRef(null);
  const [cardOpacity] = useState(() => new Animated.Value(0));

  useEffect(() => {
    Animated.timing(cardOpacity, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, [cardOpacity]);

  const emailError = validateEmail(email);
  const passwordError = validatePassword(password);
  const isFormValid = email.trim() !== '' && password !== '' && !emailError && !passwordError;

  const handleLogin = () => {
    if (!isFormValid || isLoading) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigation.replace('CustomerHome');
    }, 1000);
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
                    <Text style={styles.brandTitle}>AutoSphere</Text>
                    <Text style={styles.brandSubtitle}>
                      Ride & Fleet Management
                    </Text>
                  </View>

                  <View style={styles.form}>
                    <View style={styles.fieldGroup}>
                      <Text style={styles.label}>Email</Text>
                      <Input
                        ref={emailInputRef}
                        accessibilityLabel="Email input"
                        placeholder="Enter your email"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                        containerStyle={{ marginBottom: 0 }}
                        style={[
                          styles.input,
                          emailFocused && styles.inputFocused,
                        ]}
                        onFocus={() => setEmailFocused(true)}
                        onBlur={() => {
                          setEmailFocused(false);
                          setEmailTouched(true);
                        }}
                        placeholderTextColor={Colors.gray}
                        returnKeyType="next"
                        onSubmitEditing={() => passwordInputRef.current?.focus()}
                        blurOnSubmit={false}
                      />
                      {emailTouched && emailError ? (
                        <View style={styles.errorContainer}>
                          <Text style={styles.errorText}>{emailError}</Text>
                        </View>
                      ) : null}
                    </View>

                    <View style={styles.fieldGroup}>
                      <Text style={styles.label}>Password</Text>
                      <Input
                        ref={passwordInputRef}
                        accessibilityLabel="Password input"
                        placeholder="Enter your password"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                        autoCapitalize="none"
                        autoCorrect={false}
                        containerStyle={{ marginBottom: 0 }}
                        style={[
                          styles.input,
                          passwordFocused && styles.inputFocused,
                        ]}
                        onFocus={() => setPasswordFocused(true)}
                        onBlur={() => {
                          setPasswordFocused(false);
                          setPasswordTouched(true);
                        }}
                        placeholderTextColor={Colors.gray}
                        returnKeyType="done"
                        onSubmitEditing={() => {
                          if (isFormValid && !isLoading) {
                            handleLogin();
                          }
                        }}
                      />
                      {passwordTouched && passwordError ? (
                        <View style={styles.errorContainer}>
                          <Text style={styles.errorText}>{passwordError}</Text>
                        </View>
                      ) : null}
                    </View>

                    <Pressable
                      style={styles.forgotPassword}
                      onPress={() => Alert.alert('Coming Soon')}
                      accessibilityLabel="Forgot password"
                      hitSlop={Spacing.sm}
                    >
                      <Text style={styles.forgotPasswordText}>
                        Forgot Password?
                      </Text>
                    </Pressable>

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
                        title="Login"
                        accessibilityLabel="Login button"
                        variant="primary"
                        style={styles.loginButton}
                        onPress={handleLogin}
                        disabled={!isFormValid}
                      />
                    )}

                    <View style={styles.footer}>
                      <Text style={styles.footerText}>
                        {"Don't have an account?"}
                      </Text>
                      <Pressable
                        onPress={() => navigation.navigate('Register')}
                        hitSlop={Spacing.sm}
                        accessibilityLabel="Create account"
                      >
                        <Text style={styles.footerLink}>Create Account</Text>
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
