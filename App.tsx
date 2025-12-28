import {SafeAreaView, StatusBar, Text} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import MainNavigation from './src/navigation/mainNavigation';

function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <GestureHandlerRootView>
          <StatusBar />
          <MainNavigation />
        </GestureHandlerRootView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;

