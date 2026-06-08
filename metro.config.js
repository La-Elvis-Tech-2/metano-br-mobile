// Learn more: https://docs.expo.dev/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// react-native-gifted-charts requires `react-native-linear-gradient`, which is not
// available in Expo Go. Alias it to `expo-linear-gradient` so Metro resolves it and
// gradient fills render correctly inside Expo Go.
config.resolver.extraNodeModules = {
  ...(config.resolver.extraNodeModules || {}),
  'react-native-linear-gradient': path.resolve(__dirname, 'node_modules/expo-linear-gradient'),
};

module.exports = config;
