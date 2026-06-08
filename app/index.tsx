import { Redirect } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

import { LoadingState } from '@/components/LoadingState';
import { useTheme } from '@/contexts/ThemeContext';
import { useUser } from '@/contexts/UserContext';

export default function Index() {
  const { colors, ready: themeReady } = useTheme();
  const { onboardingDone, ready: userReady } = useUser();

  if (!themeReady || !userReady) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <LoadingState label="Inicializando centro de controle…" />
      </View>
    );
  }

  return <Redirect href={onboardingDone ? '/dashboard' : '/onboarding'} />;
}
