import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import BienvenidaScreen from '../screens/BienvenidaScreen';
import Screen1Agregar from '../screens/Screen1Agregar';
import Screen2Consultar from '../screens/Screen2Consultar';
import Screen3EditarEliminar from '../screens/Screen3EditarEliminar';
import Screen4Api from '../screens/Screen4Api';
import { NavigationContainer } from '@react-navigation/native';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();


function TabsPrincipales() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Agregar" component={Screen1Agregar}  />
      <Tab.Screen name="Consultar" component={Screen2Consultar}  />
      <Tab.Screen name="Gestionar" component={Screen3EditarEliminar}  />
      <Tab.Screen name="API" component={Screen4Api} />
    </Tab.Navigator>
  );
}

function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Bienvenida" component={BienvenidaScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Principal" component={TabsPrincipales} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
}

export function MainNavegacion(){
    return(
        <NavigationContainer>
            <AppNavigator/>
        </NavigationContainer>
    )
}
