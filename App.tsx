// import React from 'react';
// import {
//   StatusBar,
//   StyleSheet,
//   Text,
//   View,
//   useColorScheme,
// } from 'react-native';
// import {
//   SafeAreaProvider,
//   SafeAreaView,
//   useSafeAreaInsets,
// } from 'react-native-safe-area-context';
// import { NewAppScreen } from '@react-native/new-app-screen';
// import { createStaticNavigation } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { HomeScreen, ProfileScreen } from './src/screens/Screens';
// export type RootStackParamList = {
//   Home: undefined;
//   Profile: { name: string };
// };
// const RootStack = createNativeStackNavigator<RootStackParamList>({
//   screens: {
//     Home: {
//       screen: HomeScreen,
//       options: { title: 'Welcome' },
//     },
//     Profile: {
//       screen: ProfileScreen,
//     },
//   },
// });

// const Navigation = createStaticNavigation(RootStack);
// export default function App() {
//   return <Navigation />;
// }
// export default function App() {
//   const isDarkMode = useColorScheme() === 'dark';
//   console.log('isDarkMode');

//   return (
//     <SafeAreaProvider
//       style={{
//         backgroundColor: '#0ff0f0',
//       }}
//     >
//       <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
//       <SafeAreaView style={{ flex: 1 }}>
//         <Home />
//       </SafeAreaView>
//     </SafeAreaProvider>
//   );
// }

// App.tsx
import * as React from 'react';
import { Button, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

// 1) Define your route param list (the single source of truth)
export type RootStackParamList = {
  Home: undefined; // no params
  Profile: { name: string }; // requires a name param
};

// 2) Create a typed stack
const Stack = createNativeStackNavigator<RootStackParamList>();

// 3) Type each screen’s props with the screen name
type HomeProps = NativeStackScreenProps<RootStackParamList, 'Home'>;
type ProfileProps = NativeStackScreenProps<RootStackParamList, 'Profile'>;

function HomeScreen({ navigation }: HomeProps) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Button
        title="Go to Jane's profile"
        onPress={() => navigation.navigate('Profile', { name: 'Jane' })}
      />
    </View>
  );
}

function ProfileScreen({ route }: ProfileProps) {
  // route.params is strongly typed: { name: string }
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Profile of {route.params.name}</Text>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
