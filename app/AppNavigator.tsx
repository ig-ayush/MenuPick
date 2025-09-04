import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import DishListScreen from './DishListScreen';
import IngredientScreen from './IngredientScreen';

const Stack = createNativeStackNavigator();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="DishList">
        <Stack.Screen name="DishList" component={DishListScreen} options={{ title: 'Party Menu Selection' }} />
        <Stack.Screen name="Ingredient" component={IngredientScreen} options={{ title: 'Ingredient List' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;