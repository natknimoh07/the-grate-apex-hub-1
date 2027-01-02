
import * as Linking from 'expo-linking';
import { Image } from 'expo-image';
import { Href, router } from 'expo-router';
import { type ReactNode, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { Text, TextInput } from '@/components/ui/text';
import Svg, { Path as SvgPath } from 'react-native-svg';

import { LogoMark } from '@/components/logo-mark';
import { Button } from '@/components/ui/button';
import { Icon, type IconName } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { webStyle } from '@/components/ui/web';
import { ThemeColors, Type } from '@/constants/theme';
import { acceptCurrentLegalVersions, holdSignUpConsent, needsOnboarding, saveHeldSignUpConsent, useOnboardingState } from '@/data/onboarding';
import { setDisplayName } from '@/data/user';
import { ExperiencePreview } from '@/hooks/use-experience';
import { useTheme } from '@/hooks/use-theme';
import { clearOAuthPending, friendlyGoogleError, isInstalledPwa, peekOAuthPending, signInWithGoogle } from '@/lib/google-auth';
import { useAuth } from '@/hooks/use-auth';
import {
  GoogleAuthProvider,
  getRedirectResult,
  signInWithCredential,
  signOut,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  updatePassword as fbUpdatePassword,
} from 'firebase/auth';
import { registerWithEmail, resolveSignInEmail } from '@/lib/accounts';
import { auth } from '@/lib/firebase';
import { cleanUsername, parseLoginIdentifier, validateUsername } from '@/lib/login-identifier';
import { track } from '@/lib/analytics';
import { SITE_BASE } from '@/lib/live-site';


const HOME_HREF = '/' as Href;

const EXPIRED_LINK_MESSAGE =
  'This password reset link is invalid or has expired. Please request a new one below.';

// Details the old sign-in system added to the address when a reset link was opened
// (e.g. "#access_token=...&type=recovery", or "#error_code=otp_expired").
// They disappear shortly after the page opens, so read them once,
// as soon as this file loads.
const linkParams = readLinkParams();

// Back from Google? (Also read once, at load.) A failed or cancelled Google
// sign-in returns here with an error in the address: explain it as a Google
// problem — not as an expired email link.
const oauthReturn = readOAuthReturn();

// `expected`: this device noted it left for Google. The installed app also checks
// when no note survived (a fresh browsing context after Google), quietly.
function readOAuthReturn(): { flow: 'installed-pwa' | 'legacy'; error: string | null; expected: boolean } | null {
  const pending = peekOAuthPending();
  const flow = pending ?? (isInstalledPwa() ? 'installed-pwa' : null);
  if (!flow) return null;
  const failure = linkParams.get('error_description') ?? linkParams.get('error');
  return { flow, error: failure ? friendlyGoogleError(failure) : null, expected: pending !== null };
}

type Mode = 'signIn' | 'signUp' | 'checkEmail' | 'reset' | 'newPassword';

const MIN_PASSWORD = 8;
const ONBOARDING_HREF = '/onboarding' as Href;

// Email/password sign-in using Firebase Authentication.
// Hidden from the tab bar; open it at /login.
//
// Modes:
//   signIn      — normal Sign In form (+ Continue with Google)
//   signUp      — create an account (+ Continue with Google)
//   checkEmail  — sign-up sent a confirmation link
//   reset       — "Forgot password?": email a reset link
//   newPassword — opened from the reset link: choose a new password
// The sign-in page is always drawn in Originate (owner, 2026-10-25), whichever
// interface the learner chose. Its colours are the learner's own theme, or the device's light or dark
// mode for someone who has not chosen one (the "system" default; owner, 2026-12-30).
export default function LoginRoute() {
  return (
    <ExperiencePreview experience="originate">
      <LoginScreen />
    </ExperiencePreview>
  );
}

function LoginScreen() {
  const colors = useTheme();
  const styles = createStyles(colors);
  const { width } = useWindowDimensions();
  const isWide = Platform.OS === 'web' && width >= 960;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(oauthReturn?.error ?? null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [mode, setMode] = useState<Mode>('signIn');
  const [resetSent, setResetSent] = useState(false);

  // "Create account" form.
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [signUpConfirm, setSignUpConfirm] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [signedUpEmail, setSignedUpEmail] = useState('');
  const [maybeExisting, setMaybeExisting] = useState(false);
  const [resendState, setResendState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [googleLoading, setGoogleLoading] = useState(false);
  // Back from Google: finishing the sign-in (only when this device was expecting it).
  const [finishingGoogle, setFinishingGoogle] = useState(Boolean(oauthReturn?.expected && !oauthReturn.error));
  const onboarding = useOnboardingState();
  // Signed in, but the account itself is still loading (slow connection, or the
  // server is busy): the route guard moves on once it arrives. Say so, instead of
  // showing the sign-in form again as if nothing had happened.
  const { session } = useAuth();
  const signedInWaiting = Boolean(session) && mode !== 'newPassword';
  const [slowAccount, setSlowAccount] = useState(false);
  useEffect(() => {
    if (!signedInWaiting) return;
    const timer = setTimeout(() => setSlowAccount(true), 12_000);
    return () => {
      clearTimeout(timer);
      setSlowAccount(false);
    };
  }, [signedInWaiting]);

  // "Set New Password" form.
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [passwordUpdated, setPasswordUpdated] = useState(false);

  // Detect when the user arrives from a password-reset email.
  useEffect(() => {
    let active = true;

    // (No auth listener here: the router handles password recovery links.)

    // Complete Google redirects when the installed PWA returns. The PWA's
    // Firebase helper lives on our own domain; transfer its Google credential
    // into the app's normal Auth instance so the rest of the app stays shared.
    if (oauthReturn) {
      void (async () => {
        try {
          const redirectAuth = oauthReturn.flow === 'installed-pwa'
            ? (await import('@/lib/firebase-pwa-auth')).getPwaOAuthAuth()
            : auth;
          const result = await getRedirectResult(redirectAuth);
          clearOAuthPending();
          if (!active) return;
          if (!result) {
            if (!oauthReturn.error && oauthReturn.expected && !auth.currentUser) setError('Google sign-in did not return to the app. Please try again.');
            return;
          }

          if (oauthReturn.flow === 'installed-pwa') {
            const credential = GoogleAuthProvider.credentialFromResult(result);
            if (!credential) throw new Error('Google did not return a sign-in credential.');
            await signOut(redirectAuth).catch(() => undefined);
            await signInWithCredential(auth, credential);
          }

          track('login', { method: 'google' });
          await saveHeldSignUpConsent();
        } catch (redirectError: any) {
          clearOAuthPending();
          if (active) setError(friendlyGoogleError(redirectError?.message));
        } finally {
          if (active) setFinishingGoogle(false);
        }
      })();
      if (oauthReturn.error) {
        // Google errors arrive as query parameters, which the router keeps
        // in its own state (and writes back to the address bar as it
        // starts up). Clear them once it has settled, so a refresh shows a
        // clean sign-in page instead of an "expired link" message.
        const timer = setTimeout(() => {
          router.setParams({ error: undefined, error_code: undefined, error_description: undefined });
          clearLinkFromAddress();
        }, 0);
        return () => {
          clearTimeout(timer);
          active = false;
        };
      }
      return () => {
        active = false;
      };
    }

    // (No reset link handling here: the router updates the mode via the
    // PASSWORD_RECOVERY event, which we no longer listen to.)

    return () => {
      active = false;
    };
  }, []);

  function switchMode(next: Mode) {
    setMode(next);
    setError(null);
    setResetSent(false);
    setPasswordUpdated(false);
    setResendState('idle');
  }

  async function sendResetEmail() {
    if (loading) return;
    if (email.trim() === '') {
      setError('Enter your email.');
      return;
    }
    setLoading(true);
    setError(null);
    setResetSent(false);

    try {
      await sendPasswordResetEmail(auth, email.trim());
      setResetSent(true);
    } catch (err: any) {
      console.warn('Reset email error:', err);
      setError(friendlyError(err?.message, err?.code));
    } finally {
      setLoading(false);
    }
  }

  async function updatePassword() {
    if (loading) return;
    if (newPassword === '' || confirmPassword === '') {
      setError('Type your new password in both boxes.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('The two passwords do not match.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      if (auth.currentUser) {
        await fbUpdatePassword(auth.currentUser, newPassword);
        setPasswordUpdated(true);
        setNewPassword('');
        setConfirmPassword('');
      } else {
        setError('No active session. Please request a new password reset link.');
      }
    } catch (err: any) {
      console.warn('Update password error:', err);
      setError(friendlyError(err?.message, err?.code));
    } finally {
      setLoading(false);
    }
  }

  async function signIn() {
    if (loading) return;
    // The button is always ready to press, so say what is missing.
    if (email.trim() === '' || password === '') {
      setError(email.trim() === '' ? 'Enter your username or email.' : 'Enter your password.');
      return;
    }

    setLoading(true);
    setError(null);

    // An email, or a username from the original app (see login-identifier.ts).
    const identifier = parseLoginIdentifier(email);
    try {
      await signInWithEmailAndPassword(auth, await resolveSignInEmail(identifier), password);
      track('login', { method: 'email' });
      setPassword('');
      router.replace(HOME_HREF);
    } catch (err: any) {
      console.warn('Sign-in error:', err);
      setError(
        identifier.kind === 'username' && isWrongUsernameOrPassword(err?.code)
          ? 'Incorrect username or password. Please try again.'
          : friendlyError(err?.message, err?.code)
      );
    } finally {
      setLoading(false);
    }
  }

  async function signUp() {
    if (loading) return;
    const missing =
      username.trim() === '' ? 'Choose a username.'
        : email.trim() === '' ? 'Enter your email.'
          : password === '' || signUpConfirm === '' ? 'Type your password in both boxes.'
            : !acceptedTerms ? 'Please accept the Terms of Service and Privacy Policy to continue.'
              : null;
    if (missing) {
      setError(missing);
      return;
    }
    if (password.length < MIN_PASSWORD) {
      setError(`Use at least ${MIN_PASSWORD} characters for your password.`);
      return;
    }
    if (password !== signUpConfirm) {
      setError('The two passwords do not match.');
      return;
    }

    const usernameProblem = validateUsername(cleanUsername(username));
    if (usernameProblem) {
      setError(usernameProblem);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Username reserved and profile created together (lib/accounts.ts);
      // nothing is left half-made if either fails.
      await registerWithEmail({ email, password, username, displayName: fullName });
      // The Terms box ticked above is the learner's acceptance; save it so the
      // introduction doesn't ask again. (If this fails, the introduction asks.)
      const consent = await acceptCurrentLegalVersions();
      if (consent.error) console.warn('Could not save sign-up consent:', consent.error);
      setPassword('');
      setSignUpConfirm('');
      router.replace(HOME_HREF);
    } catch (err: any) {
      console.warn('Sign-up error:', err);
      setError(friendlyError(err?.message, err?.code));
    } finally {
      setLoading(false);
    }
  }

  async function resendConfirmation() {
    if (!signedUpEmail || resendState === 'sending') return;
    setResendState('sending');
    setError(null);
    try {
      // Email resending is handled by the backend later.
      setResendState('sent');
    } catch {
      setError('Could not reach the server. Check your connection and try again.');
      setResendState('idle');
    }
  }

  async function continueWithGoogle() {
    if (googleLoading || loading) return;
    if (mode === 'signUp' && !acceptedTerms) {
      setError('Please read and accept the Terms of Service and Privacy Policy before creating your account.');
      return;
    }
    if (mode === 'signUp') {
      // Persist consent without consuming the user gesture; popup blockers
      // require Google to open directly from the button press.
      void holdSignUpConsent();
    }
    setGoogleLoading(true);
    setError(null);
    const result = await signInWithGoogle();
    // Web: the page is leaving for Google — keep the spinner (and reset it
    // if the browser later restores this page from its back/forward cache).
    if (result.status === 'redirecting') {
      if (typeof window !== 'undefined') {
        window.addEventListener('pageshow', (event) => {
          if (event.persisted) setGoogleLoading(false);
        }, { once: true });
      }
      return;
    }
    setGoogleLoading(false);
    if (result.status === 'cancelled') setError('Google sign-in was cancelled.');
    else if (result.status === 'error') setError(result.message);
    // 'signed-in' (phones): the auth guard takes the learner onwards.
  }

  const title =
    mode === 'newPassword'
      ? 'Set a new password'
      : mode === 'reset'
        ? 'Reset your password'
        : mode === 'signUp'
          ? 'Create your account'
          : mode === 'checkEmail'
            ? 'Check your email'
            : 'Sign in to GrAte Apex';
  const subtitle =
    mode === 'newPassword'
      ? passwordUpdated
        ? 'All done.'
        : 'Choose a new password for your account.'
      : mode === 'reset'
        ? 'Enter your email and we’ll send you a reset link.'
        : mode === 'checkEmail'
          ? 'One more step to activate your account.'
          : null;

  return (
    <View style={styles.screen}>
      {isWide ? <BrandPanel styles={styles} /> : null}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.container, isWide && styles.containerWide]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.layout}>
          {isWide ? null : (
            // Phones: a small mark, then straight to the form.
            <View style={styles.mobileBrand}>
              <LogoMark height={42} plain />
            </View>
          )}

          <View>
            <View>
              <Text style={[styles.title, !isWide && styles.centred]} accessibilityRole="header">
                {title}
              </Text>
              {subtitle ? <Text style={[styles.subtitle, !isWide && styles.centred]}>{subtitle}</Text> : null}
              <View style={styles.titleGap} />

              {signedInWaiting || finishingGoogle ? (
                <View style={styles.waiting} accessibilityRole="progressbar" accessibilityLabel="Signing you in">
                  <ActivityIndicator color={colors.primary} />
                  <Text style={styles.waitingTitle}>{signedInWaiting ? 'Signing you in…' : 'Finishing Google sign-in…'}</Text>
                  {slowAccount ? (
                    <>
                      <Text style={styles.waitingText}>
                        You are signed in, but your account is slow to load. It keeps trying on its own.
                      </Text>
                      <Button label="Sign out" variant="ghost" onPress={() => void signOut(auth)} style={styles.secondaryAction} />
                    </>
                  ) : null}
                </View>
              ) : mode === 'newPassword' ? (
                passwordUpdated ? (
                  <>
                    <View style={styles.success}>
                      <Icon name="check" size={18} color={colors.successText} strokeWidth={2.6} />
                      <Text style={styles.successText}>
                        Password changed. Sign in with your new password.
                      </Text>
                    </View>
                    <Button label="Return to sign in" size="lg" fullWidth onPress={() => switchMode('signIn')} />
                  </>
                ) : (
                  <>
                    <Field label="New password" styles={styles}>
                      <TextInput
                        style={styles.input}
                        value={newPassword}
                        onChangeText={setNewPassword}
                        placeholder="New password"
                        placeholderTextColor={colors.textTertiary}
                        secureTextEntry={!showNewPassword}
                        autoCapitalize="none"
                        autoCorrect={false}
                        autoComplete="new-password"
                        textContentType="newPassword"
                        returnKeyType="next"
                        accessibilityLabel="New password"
                      />
                      {/* One button shows/hides both password boxes. */}
                      <RevealButton shown={showNewPassword} onToggle={() => setShowNewPassword((shown) => !shown)} plural styles={styles} colors={colors} />
                    </Field>

                    <Field label="Confirm new password" styles={styles}>
                      <TextInput
                        style={styles.input}
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                        onSubmitEditing={updatePassword}
                        placeholder="Type it again"
                        placeholderTextColor={colors.textTertiary}
                        secureTextEntry={!showNewPassword}
                        autoCapitalize="none"
                        autoCorrect={false}
                        autoComplete="new-password"
                        textContentType="newPassword"
                        returnKeyType="go"
                        accessibilityLabel="Confirm new password"
                      />
                    </Field>

                    {error ? <ErrorLine message={error} styles={styles} colors={colors} /> : null}

                    <Button label="Update password" size="lg" fullWidth loading={loading} onPress={updatePassword} style={styles.submit} />
                  </>
                )
              ) : mode === 'signUp' ? (
                <>
                  <Field label="Username" icon="profile" styles={styles} colors={colors}>
                    <TextInput
                      style={styles.input}
                      value={username}
                      onChangeText={setUsername}
                      placeholder="e.g. kofi_a"
                      placeholderTextColor={colors.textTertiary}
                      autoCapitalize="none"
                      autoCorrect={false}
                      autoComplete="username"
                      textContentType="username"
                      maxLength={20}
                      returnKeyType="next"
                      accessibilityLabel="Username"
                    />
                  </Field>
                  <Text style={styles.hintText}>Shown to other students. 3–20 lowercase letters, numbers or underscores.</Text>

                  <Field label="Your name (optional)" icon="profile" styles={styles} colors={colors}>
                    <TextInput
                      style={styles.input}
                      value={fullName}
                      onChangeText={setFullName}
                      placeholder="e.g. Amara"
                      placeholderTextColor={colors.textTertiary}
                      autoCapitalize="words"
                      autoComplete="name"
                      textContentType="name"
                      maxLength={30}
                      returnKeyType="next"
                      accessibilityLabel="Your name"
                    />
                  </Field>

                  <Field label="Email" icon="mail" styles={styles} colors={colors}>
                    <TextInput
                      style={styles.input}
                      value={email}
                      onChangeText={setEmail}
                      placeholder="you@example.com"
                      placeholderTextColor={colors.textTertiary}
                      autoCapitalize="none"
                      autoCorrect={false}
                      autoComplete="email"
                      keyboardType="email-address"
                      textContentType="emailAddress"
                      returnKeyType="next"
                      accessibilityLabel="Email"
                    />
                  </Field>

                  <Field label="Password" icon="lock" styles={styles} colors={colors}>
                    <TextInput
                      style={styles.input}
                      value={password}
                      onChangeText={setPassword}
                      placeholder={`At least ${MIN_PASSWORD} characters`}
                      placeholderTextColor={colors.textTertiary}
                      secureTextEntry={!showPassword}
                      autoCapitalize="none"
                      autoCorrect={false}
                      autoComplete="new-password"
                      textContentType="newPassword"
                      returnKeyType="next"
                      accessibilityLabel="Password"
                    />
                    <RevealButton shown={showPassword} onToggle={() => setShowPassword((shown) => !shown)} plural styles={styles} colors={colors} />
                  </Field>

                  <Field label="Confirm password" styles={styles}>
                    <TextInput
                      style={styles.input}
                      value={signUpConfirm}
                      onChangeText={setSignUpConfirm}
                      onSubmitEditing={signUp}
                      placeholder="Type it again"
                      placeholderTextColor={colors.textTertiary}
                      secureTextEntry={!showPassword}
                      autoCapitalize="none"
                      autoCorrect={false}
                      autoComplete="new-password"
                      textContentType="newPassword"
                      returnKeyType="go"
                      accessibilityLabel="Confirm password"
                    />
                  </Field>

                  {password !== '' && password.length < MIN_PASSWORD ? (
                    <Text style={styles.hintText}>Use at least {MIN_PASSWORD} characters.</Text>
                  ) : null}

                  <Pressable
                    onPress={() => setAcceptedTerms((accepted) => !accepted)}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: acceptedTerms }}
                    accessibilityLabel="I have read and agree to the Terms of Service and Privacy Policy"
                    style={styles.consentRow}
                  >
                    <View style={[styles.consentBox, acceptedTerms && styles.consentBoxChecked]}>
                      {acceptedTerms ? <Icon name="check" size={13} color={colors.onPrimary} strokeWidth={3} /> : null}
                    </View>
                    <Text style={styles.consentCopy}>
                      I agree to the{' '}
                      <Text style={styles.consentLink} onPress={() => router.push('/terms' as Href)}>Terms of Service</Text>
                      {' '}and have read the{' '}
                      <Text style={styles.consentLink} onPress={() => router.push('/privacy' as Href)}>Privacy Policy</Text>.
                    </Text>
                  </Pressable>

                  {error ? <ErrorLine message={error} styles={styles} colors={colors} /> : null}

                  <Button label="Create account" size="lg" fullWidth loading={loading} onPress={signUp} style={styles.submit} />

                  <OrDivider styles={styles} />
                  <GoogleButton loading={googleLoading} disabled={loading} onPress={() => void continueWithGoogle()} styles={styles} />

                  <View style={styles.switchRow}>
                    <Text style={styles.switchText}>Already have an account?</Text>
                    <Interactive onPress={() => switchMode('signIn')} accessibilityLabel="Sign in instead" style={styles.switchLink}>
                      <Text style={styles.linkText}>Sign in</Text>
                    </Interactive>
                  </View>
                </>
              ) : mode === 'checkEmail' ? (
                <>
                  <View style={styles.success}>
                    <Icon name="mail" size={18} color={colors.successText} />
                    <Text style={styles.successText}>
                      We sent a confirmation link to <Text style={styles.strong}>{signedUpEmail}</Text>. Open it to activate your account —
                      it brings you straight back here.
                    </Text>
                  </View>
                  {maybeExisting ? (
                    <Text style={styles.hintText}>If this email already has a GrAte Apex Hub account, just sign in instead.</Text>
                  ) : null}
                  {error ? <ErrorLine message={error} styles={styles} colors={colors} /> : null}
                  <Button label="Back to sign in" size="lg" fullWidth onPress={() => switchMode('signIn')} style={styles.submit} />
                  <Button
                    label={resendState === 'sent' ? 'Link sent again' : 'Resend the link'}
                    variant="ghost"
                    loading={resendState === 'sending'}
                    disabled={resendState === 'sent'}
                    onPress={() => void resendConfirmation()}
                    style={styles.secondaryAction}
                  />
                </>
              ) : mode === 'reset' ? (
                <>
                  <Field label="Email" icon="mail" styles={styles} colors={colors}>
                    <TextInput
                      style={styles.input}
                      value={email}
                      onChangeText={(text) => {
                        setEmail(text);
                        setResetSent(false);
                      }}
                      onSubmitEditing={sendResetEmail}
                      placeholder="you@example.com"
                      placeholderTextColor={colors.textTertiary}
                      autoCapitalize="none"
                      autoCorrect={false}
                      autoComplete="email"
                      keyboardType="email-address"
                      textContentType="emailAddress"
                      returnKeyType="send"
                      accessibilityLabel="Email"
                    />
                  </Field>

                  {resetSent ? (
                    <View style={styles.success}>
                      <Icon name="mail" size={18} color={colors.successText} />
                      <Text style={styles.successText}>Check your email for a link to reset your password.</Text>
                    </View>
                  ) : null}

                  {error ? <ErrorLine message={error} styles={styles} colors={colors} /> : null}

                  <Button
                    label={resetSent ? 'Send again' : 'Send reset link'}
                    size="lg"
                    fullWidth
                    loading={loading}
                    onPress={sendResetEmail}
                    style={styles.submit}
                  />
                  <Button
                    label="Back to sign in"
                    variant="ghost"
                    icon={<Icon name="chevronLeft" size={16} color={colors.text} />}
                    onPress={() => switchMode('signIn')}
                    style={styles.secondaryAction}
                  />
                </>
              ) : (
                <>
                  <GoogleButton loading={googleLoading} disabled={loading} onPress={() => void continueWithGoogle()} styles={styles} />
                  <OrDivider styles={styles} />

                  <Field label="Username or email" icon="profile" styles={styles} colors={colors}>
                    <TextInput
                      style={styles.input}
                      value={email}
                      onChangeText={setEmail}
                      placeholder="Username or email"
                      placeholderTextColor={colors.textTertiary}
                      autoCapitalize="none"
                      autoCorrect={false}
                      autoComplete="username"
                      keyboardType="email-address"
                      textContentType="username"
                      returnKeyType="next"
                      accessibilityLabel="Username or email"
                    />
                  </Field>

                  <Field
                    label="Password"
                    icon="lock"
                    styles={styles}
                    colors={colors}
                    action={
                      <Interactive onPress={() => switchMode('reset')} accessibilityLabel="Forgot password?" style={styles.switchLink}>
                        <Text style={styles.linkText}>Forgot password?</Text>
                      </Interactive>
                    }
                  >
                    <TextInput
                      style={styles.input}
                      value={password}
                      onChangeText={setPassword}
                      onSubmitEditing={signIn}
                      placeholder="Password"
                      placeholderTextColor={colors.textTertiary}
                      secureTextEntry={!showPassword}
                      autoCapitalize="none"
                      autoCorrect={false}
                      autoComplete="password"
                      textContentType="password"
                      returnKeyType="go"
                      accessibilityLabel="Password"
                    />
                    <RevealButton shown={showPassword} onToggle={() => setShowPassword((shown) => !shown)} styles={styles} colors={colors} />
                  </Field>

                  {error ? <ErrorLine message={error} styles={styles} colors={colors} /> : null}

                  <Button label="Sign in" size="lg" fullWidth loading={loading} onPress={signIn} style={styles.submit} />

                  <View style={styles.switchRow}>
                    <Text style={styles.switchText}>New to GrAte Apex Hub?</Text>
                    <Interactive onPress={() => switchMode('signUp')} accessibilityLabel="Create an account" style={styles.switchLink}>
                      <Text style={styles.linkText}>Create an account</Text>
                    </Interactive>
                  </View>
                </>
              )}
            </View>
            <View style={styles.legalRow}>
              <Interactive onPress={() => router.push('/privacy' as Href)} accessibilityLabel="Privacy Policy" style={styles.switchLink}>
                <Text style={styles.legalText}>Privacy Policy</Text>
              </Interactive>
              <Text style={styles.legalDot}>·</Text>
              <Interactive onPress={() => router.push('/terms' as Href)} accessibilityLabel="Terms of Service" style={styles.switchLink}>
                <Text style={styles.legalText}>Terms of Service</Text>
              </Interactive>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

// A username that doesn't exist, or a wrong password, gives the same message
// either way, so the sign-in form never reveals which usernames are taken.
function isWrongUsernameOrPassword(code?: string | null) {
  return (
    code === 'auth/invalid-credential' ||
    code === 'auth/wrong-password' ||
    code === 'auth/user-not-found' ||
    code === 'auth/invalid-email'
  );
}

type LoginStyles = ReturnType<typeof createStyles>;

// Laptops: one photo, the mark and one line. The photo is washed with the page's own colour and fades
// into it towards the form, so there is no edge between them in either theme.
function BrandPanel({ styles }: { styles: LoginStyles }) {
  return (
    <View style={styles.brandPanel}>
      <View pointerEvents="none" aria-hidden style={styles.brandPhoto}>
        <Image source={{ uri: `${SITE_BASE}/images/study/continue-reading.svg` }} style={StyleSheet.absoluteFill} contentFit="cover" contentPosition="center" />
        <View style={styles.brandWash} />
      </View>
      <View style={styles.brandHeader}>
        <LogoMark height={44} plain />
        <Text style={styles.brandName}>GrAte Apex Hub</Text>
      </View>
      <Text style={styles.brandMotto}>{'Learn together.\nRise together.'}</Text>
    </View>
  );
}

// A labelled input shell: optional leading icon, and room for a trailing control.
function Field({
  label,
  action,
  icon,
  styles,
  colors,
  children,
}: {
  label: string;
  /** A link on the label's own line, at the right. */
  action?: ReactNode;
  icon?: IconName;
  styles: LoginStyles;
  colors?: ThemeColors;
  children: ReactNode;
}) {
  return (
    <View style={styles.field}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>{label}</Text>
        {action}
      </View>
      <View style={styles.inputShell}>
        {icon && colors ? <Icon name={icon} size={18} color={colors.textTertiary} style={styles.inputIcon} /> : null}
        {children}
      </View>
    </View>
  );
}

function RevealButton({
  shown,
  onToggle,
  plural,
  styles,
  colors,
}: {
  shown: boolean;
  onToggle: () => void;
  plural?: boolean;
  styles: LoginStyles;
  colors: ThemeColors;
}) {
  return (
    <Interactive
      onPress={onToggle}
      accessibilityLabel={shown ? (plural ? 'Hide passwords' : 'Hide password') : plural ? 'Show passwords' : 'Show password'}
      style={({ hovered }) => [styles.reveal, hovered && styles.revealHover]}
    >
      <Icon name={shown ? 'eyeOff' : 'eye'} size={18} color={colors.textSecondary} />
    </Interactive>
  );
}

// "Continue with Google": the standard white button with Google's mark.
function GoogleButton({
  loading,
  disabled,
  onPress,
  styles,
}: {
  loading: boolean;
  disabled: boolean;
  onPress: () => void;
  styles: LoginStyles;
}) {
  return (
    <Interactive
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityLabel="Continue with Google"
      style={({ hovered, pressed }) => [styles.google, hovered && styles.googleHover, pressed && styles.googlePressed]}
    >
      {loading ? (
        <ActivityIndicator size="small" color="#1F1F1F" />
      ) : (
        <Svg width={18} height={18} viewBox="0 0 48 48" aria-hidden>
          <SvgPath fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.7-.4-3.9z" />
          <SvgPath fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
          <SvgPath fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
          <SvgPath fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.7-.4-3.9z" />
        </Svg>
      )}
      <Text style={styles.googleText}>{loading ? 'Opening Google…' : 'Continue with Google'}</Text>
    </Interactive>
  );
}

function OrDivider({ styles }: { styles: LoginStyles }) {
  return (
    <View style={styles.or} aria-hidden>
      <View style={styles.orLine} />
      <Text style={styles.orText}>or</Text>
      <View style={styles.orLine} />
    </View>
  );
}

// Sign-up errors in plain language.
function friendlySignUpError(signUpError: { code?: string | null; message: string }) {
  const text = signUpError.message.toLowerCase();
  if (text.includes('already registered') || text.includes('already exists')) {
    return 'An account with this email already exists. Sign in instead, or reset your password.';
  }
  if (text.includes('password')) return signUpError.message;
  if (text.includes('signups not allowed') || text.includes('signup is disabled')) {
    return 'New accounts are currently closed. Please try again later.';
  }
  if (text.includes('rate limit')) {
    return 'Too many attempts — please wait a few minutes and try again.';
  }
  if (text.includes('invalid') && text.includes('email')) return 'Please enter a valid email address.';
  return `Could not create your account: ${signUpError.message}`;
}

function ErrorLine({ message, styles, colors }: { message: string; styles: LoginStyles; colors: ThemeColors }) {
  return (
    <View style={styles.error} accessibilityRole="alert">
      <Icon name="warning" size={17} color={colors.error} />
      <Text style={styles.errorText}>{message}</Text>
    </View>
  );
}

// Reads the details after "?" and "#" in the page address (web only).
function readLinkParams() {
  if (typeof window === 'undefined') return new URLSearchParams();

  const query = window.location.search.replace(/^\?/, '');
  const hash = window.location.hash.replace(/^#/, '');
  return new URLSearchParams(`${query}&${hash}`);
}

// Removes a used/failed reset link's details from the address bar, so
// refreshing the page doesn't show the same error again.
function clearLinkFromAddress() {
  if (typeof window === 'undefined') return;

  window.history.replaceState(window.history.state, '', window.location.pathname);
}

// Turns technical errors into plain language.
function friendlyUpdateError(updateError: { code?: string | null; message: string }) {
  const code = updateError.code ?? '';
  const text = updateError.message.toLowerCase();

  // No reset session: the link expired, was already used, or the page
  // was opened without one.
  if (code === 'session_not_found' || text.includes('session missing')) {
    return EXPIRED_LINK_MESSAGE.replace(' below', ' from the Sign In page');
  }
  if (code === 'same_password') {
    return 'Your new password must be different from your old password.';
  }
  if (code === 'weak_password') {
    return `That password is too weak. ${updateError.message}`;
  }
  return `Could not update your password: ${updateError.message}`;
}

// Turns authentication error messages into plain language.
function friendlyError(message?: string | null, code?: string | null) {
  const text = (message || '').toLowerCase();
  const c = code || '';

  if (
    c === 'auth/invalid-credential' ||
    c === 'auth/wrong-password' ||
    c === 'auth/user-not-found' ||
    text.includes('invalid credential') ||
    text.includes('invalid login credentials') ||
    text.includes('wrong-password') ||
    text.includes('user-not-found')
  ) {
    return 'Incorrect email or password. Please try again or reset your password.';
  }
  if (c === 'auth/email-already-in-use' || text.includes('email already')) {
    return 'An account with this email already exists. Please sign in instead.';
  }
  if (c === 'auth/invalid-email' || text.includes('invalid email') || text.includes('invalid-email')) {
    return 'Please enter a valid email address.';
  }
  if (c === 'auth/weak-password' || text.includes('weak password') || text.includes('weak-password')) {
    return 'Password is too weak. Please use at least 8 characters.';
  }
  if (c === 'auth/too-many-requests' || text.includes('too many') || text.includes('rate limit')) {
    return 'Too many attempts — please wait a few minutes and try again.';
  }
  if (c === 'auth/network-request-failed' || text.includes('network')) {
    return 'Network error. Please check your internet connection.';
  }
  return message || 'Authentication failed. Please try again.';
}

// Eased, so neither the start nor the end of the fade shows as a line.
const PHOTO_FADE = 'linear-gradient(90deg, #000 30%, rgba(0,0,0,.92) 42%, rgba(0,0,0,.74) 54%, rgba(0,0,0,.5) 66%, rgba(0,0,0,.26) 78%, rgba(0,0,0,.08) 90%, transparent)';

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    // Its own plain page colour, so a Legacy learner's gradient does not show behind it.
    screen: { flex: 1, flexDirection: 'row', backgroundColor: colors.background },
    scrollView: { flex: 1 },
    container: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 24, paddingVertical: 32 },
    containerWide: { paddingHorizontal: 48, paddingVertical: 48 },
    layout: { width: '100%', maxWidth: 400, alignSelf: 'center', gap: 20 },

    // Brand (laptops)
    brandPanel: { flex: 1, minWidth: 0, justifyContent: 'space-between', padding: 48 },
    brandPhoto: { ...StyleSheet.absoluteFill, overflow: 'hidden', ...webStyle({ maskImage: PHOTO_FADE, WebkitMaskImage: PHOTO_FADE }) },
    brandWash: { ...StyleSheet.absoluteFill, backgroundColor: colors.background, opacity: 0.66 },
    brandHeader: { flexDirection: 'row', alignItems: 'center', gap: 14, alignSelf: 'flex-start' },
    brandName: { fontSize: 20, fontWeight: '600', color: colors.logoLetters },
    brandMotto: { ...Type.display, fontSize: 40, lineHeight: 48, color: colors.text, maxWidth: 480 },

    // Brand (phones)
    mobileBrand: { alignItems: 'center' },

    // Form
    title: { ...Type.title1, color: colors.text },
    subtitle: { ...Type.callout, color: colors.textSecondary, marginTop: 4 },
    centred: { textAlign: 'center' },
    titleGap: { height: 24 },
    field: { marginBottom: 14 },
    labelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
    label: { fontSize: 13, fontWeight: '600', color: colors.text },
    inputShell: {
      flexDirection: 'row',
      alignItems: 'center',
      minHeight: 48,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
      paddingHorizontal: 12,
      gap: 8,
    },
    inputIcon: { marginRight: 2 },
    input: { flex: 1, minWidth: 0, fontSize: 15, color: colors.text, paddingVertical: 12 },
    reveal: { width: 40, height: 40, marginRight: -8, alignItems: 'center', justifyContent: 'center', borderRadius: 8 },
    revealHover: { backgroundColor: colors.surfaceMuted },
    linkText: { fontSize: 13.5, fontWeight: '700', color: colors.primaryText },
    submit: { marginTop: 8 },
    secondaryAction: { marginTop: 8, alignSelf: 'center' },
    waiting: { alignItems: 'center', gap: 10, paddingVertical: 18 },
    waitingTitle: { ...Type.headline, color: colors.text, textAlign: 'center' },
    waitingText: { ...Type.callout, color: colors.textSecondary, textAlign: 'center' },
    error: {
      flexDirection: 'row',
      gap: 10,
      padding: 12,
      borderRadius: 8,
      backgroundColor: colors.errorSubtle,
      borderWidth: 1,
      borderColor: colors.errorBorder,
      marginBottom: 8,
    },
    errorText: { flex: 1, fontSize: 13.5, lineHeight: 19, color: colors.text },
    success: {
      flexDirection: 'row',
      gap: 10,
      padding: 12,
      borderRadius: 8,
      backgroundColor: colors.successSubtle,
      borderWidth: 1,
      borderColor: colors.successBorder,
      marginBottom: 12,
    },
    successText: { flex: 1, fontSize: 13.5, lineHeight: 19, color: colors.text },
    strong: { fontWeight: '800' },
    hintText: { fontSize: 12.5, lineHeight: 18, color: colors.textSecondary, marginTop: -4, marginBottom: 10 },
    consentRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, paddingVertical: 6, marginTop: 2 },
    consentBox: { width: 20, height: 20, borderRadius: 4, borderWidth: 1.5, borderColor: colors.borderStrong, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
    consentBoxChecked: { backgroundColor: colors.primary, borderColor: colors.primary },
    consentCopy: { flex: 1, fontSize: 12.5, lineHeight: 19, color: colors.textSecondary },
    consentLink: { color: colors.primaryText, fontWeight: '700', textDecorationLine: 'underline' },
    or: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 16 },
    orLine: { flex: 1, height: 1, backgroundColor: colors.divider },
    orText: { fontSize: 13, color: colors.textTertiary },
    google: {
      minHeight: 48,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      borderRadius: 8,
      backgroundColor: '#FFFFFF',
      borderWidth: 1,
      borderColor: '#DADCE0',
      paddingHorizontal: 16,
    },
    googleHover: { backgroundColor: '#F7F8FA' },
    googlePressed: { backgroundColor: '#EEF0F3' },
    googleText: { fontSize: 15, fontWeight: '600', color: '#1F1F1F' },
    switchRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 6, marginTop: 18 },
    switchText: { fontSize: 13.5, color: colors.textSecondary },
    legalRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, marginTop: 14 },
    legalDot: { fontSize: 12.5, color: colors.textTertiary },
    legalText: { fontSize: 12.5, color: colors.textTertiary, textDecorationLine: 'underline' },
    switchLink: { borderRadius: 6, paddingHorizontal: 2, paddingVertical: 2 },
  });
}
