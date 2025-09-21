// In App.js in a new project

import * as React from 'react';
import {View, Text} from 'react-native';
import {
    NavigationContainer, createStaticNavigation,
    useNavigation,
} from '@react-navigation/native';
import { Button } from '@react-navigation/elements';


import {createNativeStackNavigator} from '@react-navigation/native-stack';
import VideoScreen from "./components/pages/video";
import YouTubeScreen from "./components/pages/youtube";

function HomeScreen() {
    const navigation = useNavigation();

    return (
        <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
            <Text>Home Screen</Text>
            <Button onPress={() => navigation.navigate('Video')}>
                Go to Details
            </Button>
            <Button onPress={() => navigation.navigate('Youtube')}>
                Go to Yt
            </Button>
        </View>
    );
}


const Stack = createNativeStackNavigator();

function RootStack() {
    return (
        <Stack.Navigator
            initialRouteName="Home"
            screenOptions={{
                headerStyle: {backgroundColor: 'tomato'},
            }}
        >
            <Stack.Screen name="Home" component={HomeScreen}/>
            <Stack.Screen name="Youtube" component={YouTubeScreen}/>
            <Stack.Screen
                name="Video"

                component={VideoScreen}
                options={{title: 'Videos'}}
            />
        </Stack.Navigator>
    );
}

export default function App() {
    return (
        <NavigationContainer>
            <RootStack/>
        </NavigationContainer>
    );
}