import 'react-native-gesture-handler';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import React, { useEffect, useState } from 'react';
import AppLoading from './AppLoading';
import DrawerNavigator from './DrawerNavigator';
import { NavigationContainer } from '@react-navigation/native';
import { onAuthStateChanged } from 'firebase/auth';
import { firebaseAuth } from './firebaseConfig';
import Login from './screens/login';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import baseStyles from './baseStyles';
import { UserContext, CategoryContext, ProfilePictureContext } from './appContexts';
import { getUser } from './services/userService';
import { getProfilePictureUrl } from './services/imageStorage';

const Stack = createNativeStackNavigator();

const AppProviders = ({ user, profilePicture, setProfilePicture, currentCategory, setCurrentCategory, children }) => (
  <ProfilePictureContext.Provider value={{ profilePicture, setProfilePicture }}>
    <UserContext.Provider value={user}>
      <CategoryContext.Provider value={{ currentCategory, setCurrentCategory }}>
        {children}
      </CategoryContext.Provider>
    </UserContext.Provider>
  </ProfilePictureContext.Provider>
);

const App = () => {
  // The saved session is read from device storage before the first auth callback.
  // Keep the loader up until that read finishes, so a returning user never sees the login form.
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(undefined);
  const [profilePicture, setProfilePicture] = useState(undefined);
  const [currentCategory, setCurrentCategory] = useState('book');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(firebaseAuth, (authUser) => {
      if (!authUser) {
        setUser(undefined);
        setProfilePicture(undefined);
        setLoading(false);
        return;
      }

      getProfilePictureUrl(authUser.uid).then((url) => {
        if (url) {
          setProfilePicture(url);
        }
      });

      getUser(authUser.uid).then((profile) => {
        // A missing Users document is still a signed-in session. Screens read the auth uid as id.
        setUser(profile ?? { id: authUser.uid });
      }).catch((error) => {
        console.log('error', error);
        setUser({ id: authUser.uid });
      }).finally(() => {
        setLoading(false);
      });
    });
    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <SafeAreaProvider>
        <NavigationContainer>
          <View style={baseStyles.softBackground}>
            <AppLoading />
          </View>
        </NavigationContainer>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        {user ? (
          <AppProviders
            user={user}
            profilePicture={profilePicture}
            setProfilePicture={setProfilePicture}
            currentCategory={currentCategory}
            setCurrentCategory={setCurrentCategory}
          >
            <DrawerNavigator />
          </AppProviders>
        ) : (
          <Stack.Navigator initialRouteName='Login'>
            <Stack.Screen name='Login' component={Login} />
          </Stack.Navigator>
        )}
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
