import {createNativeStackNavigator} from '@react-navigation/native-stack'
import { TabBar } from './TabBar';
import { NewTodo } from '../screens/newTodo/NewTodo';
import { colors } from '../styles/colors';

export const StackRoot = ({}) => {

    const Stack = createNativeStackNavigator();

    return (
        <Stack.Navigator>
            
            <Stack.Screen 
            options={{headerShown: false}} 
            name='Inicio' 
            component={TabBar}>
            </Stack.Screen>

            <Stack.Screen 
            name='NewTodo' 
            component={NewTodo} 
            options={{
                headerStyle: {
                    backgroundColor: colors.primary,
                },
                headerTintColor: 'white',
                headerTitle: ''
            }}>

            </Stack.Screen>
        </Stack.Navigator>
    )
}