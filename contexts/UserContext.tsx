import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { getPersona } from '@/data/personas';
import type { Persona, PersonaId, UserProfile } from '@/types';

const PERSONA_KEY = '@metanobr/persona';
const PROFILE_KEY = '@metanobr/profile';
const ONBOARDING_KEY = '@metanobr/onboardingDone';

const DEFAULT_PROFILE: UserProfile = { name: '', organization: '' };

interface UserContextValue {
  persona: PersonaId | null;
  personaData: Persona;
  profile: UserProfile;
  onboardingDone: boolean;
  ready: boolean;
  setPersona: (id: PersonaId) => Promise<void>;
  setProfile: (profile: UserProfile) => Promise<void>;
  completeOnboarding: (persona: PersonaId, profile?: Partial<UserProfile>) => Promise<void>;
  resetUser: () => Promise<void>;
}

const UserContext = createContext<UserContextValue | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [persona, setPersonaState] = useState<PersonaId | null>(null);
  const [profile, setProfileState] = useState<UserProfile>(DEFAULT_PROFILE);
  const [onboardingDone, setOnboardingDone] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [p, prof, ob] = await Promise.all([
          AsyncStorage.getItem(PERSONA_KEY),
          AsyncStorage.getItem(PROFILE_KEY),
          AsyncStorage.getItem(ONBOARDING_KEY),
        ]);
        if (!active) return;
        if (p) setPersonaState(p as PersonaId);
        if (prof) setProfileState({ ...DEFAULT_PROFILE, ...JSON.parse(prof) });
        if (ob === 'true') setOnboardingDone(true);
      } catch {
        // ignora
      } finally {
        if (active) setReady(true);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const setPersona = useCallback(async (id: PersonaId) => {
    setPersonaState(id);
    await AsyncStorage.setItem(PERSONA_KEY, id);
  }, []);

  const setProfile = useCallback(async (next: UserProfile) => {
    setProfileState(next);
    await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(next));
  }, []);

  const completeOnboarding = useCallback(
    async (id: PersonaId, partialProfile?: Partial<UserProfile>) => {
      const nextProfile = { ...DEFAULT_PROFILE, ...partialProfile };
      setPersonaState(id);
      setProfileState(nextProfile);
      setOnboardingDone(true);
      await Promise.all([
        AsyncStorage.setItem(PERSONA_KEY, id),
        AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(nextProfile)),
        AsyncStorage.setItem(ONBOARDING_KEY, 'true'),
      ]);
    },
    [],
  );

  const resetUser = useCallback(async () => {
    setPersonaState(null);
    setProfileState(DEFAULT_PROFILE);
    setOnboardingDone(false);
    await AsyncStorage.multiRemove([PERSONA_KEY, PROFILE_KEY, ONBOARDING_KEY]);
  }, []);

  const value = useMemo<UserContextValue>(
    () => ({
      persona,
      personaData: getPersona(persona),
      profile,
      onboardingDone,
      ready,
      setPersona,
      setProfile,
      completeOnboarding,
      resetUser,
    }),
    [persona, profile, onboardingDone, ready, setPersona, setProfile, completeOnboarding, resetUser],
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser(): UserContextValue {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser deve ser usado dentro de UserProvider');
  return ctx;
}
