import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Dimensions, Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { RootParamList } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { useState } from "react";
import { ALERT_TYPE, AlertNotificationRoot, Toast } from "react-native-alert-notification";

type SignUpScreenNavigationProp = NativeStackNavigationProp<RootParamList, "SignUp">;

const PUBLIC_URL = "https://6656d077fbc1.ngrok-free.app";

export default function SignUpScreen() {

    const navigator = useNavigation<SignUpScreenNavigationProp>();

    //get and set

    const [getFullName, setFullName] = useState("");
    const [getuserName, setuserName] = useState("");
    const [getEmail, setEmail] = useState("");
    const [getPassword, setPassword] = useState("");    

    return (

        // main container

        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'} keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0} style={styles.mainContainer}>

            <AlertNotificationRoot>

                <ScrollView>

                    <View>

                        {/* image container */}

                        <View style={styles.imageContainer}>

                            <Image source={require("../../assets/images/signup.jpg")} style={styles.Image}></Image>

                        </View>

                        {/* image container */}

                        {/* second container */}

                        <View style={styles.secondeContainer}>

                            {/* sign heading */}

                            <View style={styles.headingContainer}>

                                <Text style={styles.headingtext}>Create new Account</Text>

                            </View>

                            {/* sign heading */}

                            <View style={styles.signInBox}>

                                {/* text boxes */}

                                <View style={styles.textBox}>

                                    <TextInput placeholder="Enter Full Name" style={styles.input} onChangeText={setFullName} value={getFullName} />

                                </View>

                                <View style={styles.textBox}>

                                    <TextInput placeholder="Enter User Name" style={styles.input} onChangeText={setuserName} value={getuserName} />

                                </View>

                                <View style={styles.textBox}>

                                    <TextInput placeholder="Enter Email Address" style={styles.input} onChangeText={setEmail} value={getEmail} keyboardType="email-address" />

                                </View>

                                <View style={styles.textBox}>

                                    <TextInput placeholder="Enter Your Password" style={styles.input} onChangeText={setPassword} value={getPassword} secureTextEntry />

                                </View>

                                {/* text boxes */}

                                {/* buttons */}

                                <View style={styles.buttonContainer}>

                                    <Pressable style={styles.button} onPress={async () => {


                                        //create user data js object

                                        const userData = {

                                            FullName: getFullName,
                                            UserName: getuserName,
                                            Email: getEmail,
                                            Password: getPassword

                                        }

                                        //convert user data object to a string

                                        const dataJson = JSON.stringify(userData);

                                        const response = await fetch(

                                            PUBLIC_URL + "/WorkMate/UserSignUp",

                                            {

                                                method: "POST",
                                                headers: {
                                                    "Content-Type": "application/json"
                                                },
                                                body: dataJson

                                            },
                                        );

                                        if (response.ok) {

                                            //if response is ok

                                            const json = await response.json();

                                            if (json.status) {

                                                //if status is true

                                                if (json.message == "1") {

                                                    Toast.show({

                                                        type: ALERT_TYPE.SUCCESS,
                                                        title: 'Successfully Create Account',
                                                        textBody: 'New user account has been creating successfully',
                                                        onHide: () => {

                                                            navigator.navigate("Home",{userName:getuserName});

                                                        }

                                                    })

                                                    setFullName("");
                                                    setuserName("");
                                                    setEmail("");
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
                                                textBody: 'Something went wrong, Please contact support for more details',

                                            })

                                        }


                                    }}>

                                        <Text style={styles.Buttontext}>Create Account</Text>

                                    </Pressable>

                                    <View style={styles.newAccContainer}>

                                        <Text style={styles.createAccountLink}>Already have an account?</Text>
                                        <Text style={styles.createAccountLink} onPress={() => { navigator.navigate("SignIn") }}>Sign In</Text>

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
            height: 270,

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

            margin: 20,
            marginBottom: 40,

        },

        headingtext: {

            color: "#000000",
            fontSize: 34,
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
            width: 200,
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
