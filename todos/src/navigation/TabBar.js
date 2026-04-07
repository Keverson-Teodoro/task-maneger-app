import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import {Home} from '../screens/home/Home'
import Ionicons from '@react-native-vector-icons/ionicons';
import { colors } from '../styles/colors';
import {View, Text, TouchableOpacity} from 'react-native'

export const TabBar = () => {

    const Tab = createBottomTabNavigator();
    const INITIAL_ROUTE_NAME = 'Home'
    const HOME_SCREEN_NAME = 'Home'

    return (
        <Tab.Navigator 
            initialRouteName={INITIAL_ROUTE_NAME}
            screenOptions={({route}) => ({
                tabBarIcon: ({focused, color, size}) => {
                    let iconName;
                    let routeName = route.name;

                    if (routeName === HOME_SCREEN_NAME) {
                        iconName = focused ? iconName = 'home-sharp' : 'home-outline';
                    }

                    return <Ionicons name={iconName} color={colors.primary} size={size}></Ionicons>
                },
                headerStyle: {
                    backgroundColor: colors.primary, 
                    height: 180,
                },
                headerTitleStyle: {
                    justifyContent: 'flex-end',
                    
                },
                headerTintColor: '#fff',
                
            })}
        >
            <Tab.Screen 
            name={HOME_SCREEN_NAME}
            component={Home} 
            options={{
                headerTitle: "Bem vindo",
                headerRight: () => (
                    <View style={{margin: 20}} >
                        <TouchableOpacity>
                            <Ionicons name="search" color="#fff" size={24} />
                        </TouchableOpacity>
                    </View>
                ),
                
            }}
            >

            </Tab.Screen>
        </Tab.Navigator>
    )
}