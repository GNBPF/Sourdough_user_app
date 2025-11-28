// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Configure resolver to handle react-dom (required by Clerk but not used in RN)
config.resolver = {
  ...config.resolver,
  resolveRequest: (context, moduleName, platform) => {
    // Mock react-dom for React Native (Clerk dependency)
    if (moduleName === 'react-dom') {
      return {
        type: 'sourceFile',
        filePath: path.resolve(__dirname, 'src/utils/react-dom-mock.ts'),
      };
    }
    // Use default resolution for other modules
    return context.resolveRequest(context, moduleName, platform);
  },
};

module.exports = config;
