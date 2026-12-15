module.exports = {
  dependencies: {
    // The app talks to Firebase through the JS SDK. These native modules
    // need a GoogleService-Info.plist that this project does not have.
    '@react-native-firebase/app': { platforms: { ios: null } },
    '@react-native-firebase/auth': { platforms: { ios: null } },
    '@react-native-firebase/firestore': { platforms: { ios: null } },
    '@react-native-firebase/storage': { platforms: { ios: null } },
  },
};
