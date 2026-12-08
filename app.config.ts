/// <reference types="node" />
import { ExpoConfig, ConfigContext } from 'expo/config';

//Expo configuration of the app (name, icons, plugins and permissions)
//The API keys in 'extra' are read from the environment variables (.env file)
export default ({ config }: ConfigContext): ExpoConfig => ({
    ...config,
    name: 'volunteam',
    slug: 'volunteam',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    updates: {
        fallbackToCacheTimeout: 0,
    },
    assetBundlePatterns: ['**/*'],
    ios: {
        supportsTablet: true,
        bundleIdentifier: 'com.hnnhdvnts.volunteam',
    },
    android: {
        package: 'com.hnnhdvnts.volunteam',
    },
    web: {
        favicon: './assets/favicon.png',
    },
    plugins: [
        '@react-native-community/datetimepicker',
        'expo-font',
        'expo-status-bar',
        [
            'expo-splash-screen',
            {
                image: './assets/splash.png',
                resizeMode: 'cover',
                backgroundColor: '#031A62',
            },
        ],
        [
            'expo-location',
            {
                locationWhenInUsePermission: 'The app uses your location to show nearby events on the map.',
            },
        ],
        [
            'expo-image-picker',
            {
                photosPermission: 'The app accesses your photos to let you add them to events.',
                cameraPermission: 'The app accesses your camera to let you add pictures to events.',
            },
        ],
    ],
    extra: {
        eas: {
            projectId: 'd32e37f9-b273-45c1-a362-068cbdb3763b',
        },
        IMGBB_API_KEY: process.env.IMGBB_API_KEY,
        FREEIMAGE_API_KEY: process.env.FREEIMAGE_API_KEY,
    },
});
