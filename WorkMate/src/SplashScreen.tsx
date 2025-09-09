import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { RootParamList } from "../App";

type splashScreenNavigationProps = NativeStackNavigationProp<RootParamList,"Splash">; // set the root param and say this type

export function SplashScreen() {

    const navigator = useNavigation<splashScreenNavigationProps>();

    return (

        // main contauner

        <View style={styles.mainContainer}>

            {/* image container */}

            <View style={styles.imageContainer}>

                <Image source={require("../assets/images/solashScreen.jpg")} style={styles.image}></Image>

            </View>

            {/* image container */}

            {/* second container */}

            <View style={styles.secondContainer}>

                {/* text container */}

                <View style={styles.textContainer}>

                    <Text style={styles.mainText}>Welcome To</Text>
                    <Text style={styles.secondText}>Work Mate</Text>

                </View>

                {/* text container */}

                {/* button container */}

                <View style={styles.buttonContainer}>

                    <Pressable style={styles.button} onPress={() =>{ navigator.navigate("SignIn")}}>

                        <Text style={styles.buttonText}>Click To Continue</Text>

                    </Pressable>

                </View>

                {/* button container */}

            </View>

            {/* second container */}

        </View>

    );

}

const styles = StyleSheet.create(

    {

        mainContainer: {

            flex: 1,
            flexDirection:"column",
            backgroundColor: "white"

        },

        image: {

            width: "100%",
            height: "100%",

        },

        imageContainer: {
        
            height: '31%',
            flexDirection:"column"

        },

        secondContainer: {

            flex: 0.9,
            flexDirection:"column",
            alignItems: "center",
            justifyContent: "center"

        },

        textContainer: {

            flexDirection:"column",
            justifyContent: "center",
            alignItems: "center",
            gap: 20,
            width: "90%",            

        },

        mainText: {

            fontSize: 50,
            fontWeight: "bold",
            letterSpacing: 5,
            color: "#000000",

        },

        secondText: {

            fontSize: 30,
            fontWeight: "bold",
            letterSpacing: 3,        
            color: "#000000",

        },

        buttonContainer: {

            flex: 0.5,
            flexDirection:"row",
            marginTop: 80,
            justifyContent: "center",
            alignItems: "center"

        },

        button:{

            backgroundColor:"#0AE946",
            padding:20,
            borderRadius:5,
            justifyContent:"center",
            alignItems:"center",

        },

        buttonText:{
            
            fontSize:25,
            fontWeight:"600",
            color:"#FFFFFF"
        }

    }

)
