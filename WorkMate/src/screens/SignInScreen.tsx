import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Dimensions, Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { RootParamList } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { useEffect, useState } from "react";
import { ALERT_TYPE, AlertNotificationRoot, Toast } from "react-native-alert-notification";
import AsyncStorage from "@react-native-async-storage/async-storage";

type SignInScreenNavigationProp = NativeStackNavigationProp<RootParamList, "SignIn">;

const PUBLIC_URL = "https://6656d077fbc1.ngrok-free.app";

export default function SignInScreen() {    

    const navigator = useNavigation<SignInScreenNavigationProp>();

    //get and set

    const [getUserName, setUserName] = useState("");
    const [getPassword, setPassword] = useState("");

    //set the user name and password using async storage

    useEffect(() =>{

        //create annoynomuse function to load user name

        const loadUserName = async () =>{

            try {
                
                //get the user name from async storage
                const storeduserName = await AsyncStorage.getItem("userName");

                //check if the user name is empty

                if(storeduserName !== null){

                    //set user name
                    setUserName(storeduserName);

                }

            } catch (error) {
                
                console.log(error);

            }

        }

        loadUserName();

        //when we set the dependency array its only run onece on mount

    }, []);

    useEffect(() => {

        const loadPassword = async () => {

            try {
                
                //get the password from async

                const StoredPassword = await AsyncStorage.getItem("password");

                //check if the password is empty

                if(StoredPassword !== null){

                    //set the password to the user
                    setPassword(StoredPassword);

                }

            } catch (error) {
                
                console.log(error);

            }

        }

        loadPassword();

    }, []);

    return (

        // main container

        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'} keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0} style={styles.mainContainer}>

            <AlertNotificationRoot>

                <ScrollView>

                    <View>

                        {/* image container */}

                        <View style={styles.imageContainer}>

                            <Image source={require("../../assets/images/SignIn.jpg")} style={styles.Image}></Image>

                        </View>

                        {/* image container */}

                        {/* second container */}

                        <View style={styles.secondeContainer}>

                            {/* sign heading */}

                            <View style={styles.headingContainer}>

                                <Text style={styles.headingtext}>Sign in to Account</Text>

                            </View>

                            {/* sign heading */}

                            <View style={styles.signInBox}>

                                {/* text boxes */}

                                <View style={styles.textBox}>

                                    <TextInput placeholder="Enter User Name" style={styles.input} onChangeText={setUserName} value={getUserName} />

                                </View>

                                <View style={styles.textBox}>

                                    <TextInput placeholder="Enter Your Password" style={styles.input} onChangeText={setPassword} value={getPassword} secureTextEntry />

                                </View>

                                {/* text boxes */}

                                {/* buttons */}

                                <View style={styles.buttonContainer}>

                                    <Pressable style={styles.button} onPress={async () => {

                                        //create js object

                                        const user = {

                                            UserName: getUserName,
                                            Password: getPassword,

                                        }

                                        //convert js object to string

                                        const userJson = JSON.stringify(user);

                                        const response = await fetch(

                                            PUBLIC_URL + "/WorkMate/UserSignIn",

                                            {

                                                method: "POST",
                                                headers: {
                                                    "Content-Type": "application/json"
                                                },
                                                body: userJson

                                            }

                                        );

                                        if (response.ok) {

                                            const json = await response.json();

                                            if (json.status) {

                                                if (json.message == "1") {

                                                    Toast.show({
                                                        type: ALERT_TYPE.SUCCESS,
                                                        title: 'Successfully Sign In',
                                                        textBody: 'Welcome Back' + " " + getUserName,
                                                        onHide: () => {

                                                            navigator.navigate("Home",{userName:getUserName});

                                                        }                                                        

                                                    })

                                                    //set user name
                                                    await AsyncStorage.setItem("userName",getUserName);

                                                    //set password

                                                    await AsyncStorage.setItem("password",getPassword);

                                                    setUserName("");
                                                    setPassword("");

                                                } else {

                                                    Toast.show({
                                                        type: ALERT_TYPE.WARNING,
                                                        title: 'Warning',
                                                        textBody: json.message,

                                                    })

                                                }

                                            } else {

                                                Toast.show({
                                                    type: ALERT_TYPE.WARNING,
                                                    title: 'Warning',
                                                    textBody: json.message,

                                                })

                                            }

                                        } else {

                                            Toast.show({

                                                type: ALERT_TYPE.DANGER,
                                                title: 'Warning',
                                                textBody: 'Something Went wrong, Please contact support for help',

                                            })

                                        }

                                    }}>

                                        <Text style={styles.Buttontext}>Sign In</Text>

                                    </Pressable>

                                    <View style={styles.newAccContainer}>

                                        <Text style={styles.createAccountLink}>Dont you have and account?</Text>
                                        <Text style={styles.createAccountLink} onPress={() => { navigator.navigate("SignUp") }}>Create Account</Text>

                                    </View>

                                </View>

                                {/* buttons */}

                            </View>

                        </View>

                        {/* image container */}

                    </View>

                </ScrollView>

            </AlertNotificationRoot>


        </KeyboardAvoidingView>


    );

}

const styles = StyleSheet.create(

    {

        mainContainer: {

            flex: 1,
            flexDirection: "column",
            backgroundColor: "white",

        },

        Image: {

            width: '100%',
            height: 285,

        },

        imageContainer: {

            flexDirection: "column",
            width: Dimensions.get('screen').width,

        },

        secondeContainer: {

            justifyContent: "center",
            padding: 10,
            alignItems: "center"

        },

        headingContainer: {

            margin: 30,
            marginBottom: 40,

        },

        headingtext: {

            color: "#000000",
            fontSize: 35,
            fontWeight: "bold",
            letterSpacing: 3

        },

        signInBox: {

            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            backgroundColor: "#4368E4",
            padding: 30,
            margin: 5,
            borderRadius: 8,
            width: '100%',

        },

        textBox: {

            backgroundColor: "#FFFFFF",
            width: '100%',
            height: 65,
            borderRadius: 5,
            justifyContent: "center",
            padding: 10,
            marginBottom: 40,

        },

        input: {

            fontSize: 20,
            fontWeight: "500",

        },

        buttonContainer: {

            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: 25,

        },

        button: {

            backgroundColor: "#E9720A",
            padding: 20,
            width: 150,
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 4,

        },

        Buttontext: {

            fontSize: 20,
            fontWeight: "800",
            color: "#FFFFFF",

        },

        newAccContainer: {

            flexDirection: "row",
            gap: 6,

        },

        createAccountLink: {

            fontSize: 17,
            color: "#FFFFFF",
            fontWeight: "500",

        },

    }

);
