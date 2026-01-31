import { Button } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ListScreen from './screens/ListScreen';
import DetailScreen from './screens/DetailScreen';
import CreateScreen from './screens/CreateScreen';

export type RootStackParamList = {
  List: undefined;
  Detail: { id: number };
  Create: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="List"
        screenOptions={{ headerTitleAlign: 'center' }}
      >
        <Stack.Screen
          name="List"
          component={ListScreen}
          options={({ navigation }) => ({
            title: 'Items',
            headerRight: () => (
              <Button
                title="Add"
                onPress={() => navigation.navigate('Create')}
              />
            ),
          })}
        />

        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={{ title: 'Details' }}
        />

        <Stack.Screen
          name="Create"
          component={CreateScreen}
          options={{ title: 'Create Item' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
