module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./'],
        alias: {
          '@app': './src/app',
          '@features': './src/features',
          '@shared': './src/shared',
          '@assets': './assets',
          '@apptypes': './src/types',
        },
      },
    ],
    'react-native-reanimated/plugin',
  ],
};
