import { NavigationContainer } from '@react-navigation/native';
import { StackRoot } from './src/navigation/StackRoot';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function App() {
  return (
    <GestureHandlerRootView> 
      <NavigationContainer>
        <StackRoot></StackRoot>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}
