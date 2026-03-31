import React from 'react';
import { Human } from '../components/human/human';
import AppText from '../app/tabs/App'
import { View } from 'react-native';
import styles from '../App.style';
import {Text} from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';


export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <Text>Hello</Text>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
