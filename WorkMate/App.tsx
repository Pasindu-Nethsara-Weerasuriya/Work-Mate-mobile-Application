import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SplashScreen } from "./src/SplashScreen";
import SignInScreen from "./src/screens/SignInScreen";
import SignUpScreen from "./src/screens/SignUpScreen";
import HomeScreen from "./src/screens/HomeScreen";
import AddTaskScreen from "./src/screens/AddTaskScreen";

export type RootParamList = {

  Splash:undefined,
  SignIn:undefined,
  SignUp:undefined,
  Home:{userName:string}
  AddnewTasks:{userName:string},

}

const Stack = createNativeStackNavigator<RootParamList>();

export default function App() {
  return (

    <NavigationContainer>

      <Stack.Navigator screenOptions={{ headerShown:false }}>

        <Stack.Screen name="Splash" component={SplashScreen}/>
        <Stack.Screen name="SignIn" component={SignInScreen}/>
        <Stack.Screen name="SignUp" component={SignUpScreen}/>
        <Stack.Screen name="Home" component={HomeScreen}/>
        <Stack.Screen name="AddnewTasks" component={AddTaskScreen}/>

      </Stack.Navigator>

    </NavigationContainer>

  );
}

