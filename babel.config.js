module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // Web support for Reanimated
      '@babel/plugin-transform-export-namespace-from',
      // Reanimated worklets plugin - MUST be listed last
      'react-native-worklets/plugin',
    ],
  };
};
