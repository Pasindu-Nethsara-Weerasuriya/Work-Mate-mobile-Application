import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import { Dimensions, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { ALERT_TYPE, AlertNotificationRoot, Toast } from "react-native-alert-notification";
import DateTimePickerModal from "react-native-modal-datetime-picker";

const PUBLIC_URL = "https://6656d077fbc1.ngrok-free.app"

type AddTashScreenProp = {

    route:{params:{userName:string}}; //geth the user name from home using props

}

export default function AddTaskScreen({route}:AddTashScreenProp) {

    //set and get

    //for date

    const [date, setDate] = useState(new Date());
    const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

    const showDatePicker = () => setDatePickerVisibility(true);
    const hideDatePicker = () => setDatePickerVisibility(false);

    const handleConfirm = (selectedDate: Date) => {

        setDate(selectedDate);
        hideDatePicker();

    };

    //for date

    const [getTaskName, setTaskName] = useState("");
    const [getDescription, setDescription] = useState("");

    return (

        // main container

        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'padding'} keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0} style={styles.mainContainer}>

            <AlertNotificationRoot>

                <View >

                    {/* user daya card */}

                    <LinearGradient colors={['#2660F4', '#21E455']} start={{ x: 0, y: 1 }} end={{ x: 1, y: 0 }} style={styles.dataCardContainer}>

                        {/* main user data 28,20*/}

                        <View style={styles.userData}>

                            <Text style={styles.userheadingText}>Welcome Back</Text>
                            <Text style={styles.userheadingText}>&nbsp;{route.params.userName}</Text>

                        </View>

                        {/* main user data */}

                        {/* card heading */}

                        <View style={styles.mainHeading}>

                            <Text style={styles.mainHeadingText}>Set Your Daily Tasks</Text>

                        </View>

                        {/* card heading */}

                    </LinearGradient>

                    {/* second container */}

                    <View style={styles.secondContainer}>

                        {/* heading Context */}

                        <View>

                            <Text style={styles.headingText}>Set Your Daily Tasks</Text>

                        </View>

                        {/* heading Context */}

                        {/* text areas and date choosers */}

                        <ScrollView style={{ flex: 1 }}>

                            <View style={styles.DataContainer}>

                                <View>

                                    <View style={styles.inputContainer}>

                                        <TextInput placeholder="Enter Your Task Name" style={styles.inputText} onChangeText={setTaskName} value={getTaskName}></TextInput>

                                    </View>

                                    <View style={styles.descriptionContainer}>

                                        <TextInput multiline numberOfLines={10} textAlignVertical="top" autoCapitalize="none" placeholder="Describe Your Task" style={styles.descriptionText} onChangeText={setDescription} value={getDescription} ></TextInput>

                                    </View>

                                    <View style={styles.inputContainer}>

                                        {/* Date label */}
                                        <TouchableOpacity onPress={showDatePicker}>

                                            <Text style={{ fontSize: 20, fontWeight: "400" }}>

                                                Select Date: {date.toDateString()}

                                            </Text>

                                        </TouchableOpacity>

                                        {/* Date Picker Modal */}
                                        <DateTimePickerModal isVisible={isDatePickerVisible} mode="date" date={date} onConfirm={handleConfirm} onCancel={hideDatePicker} />

                                    </View>

                                </View>

                                <View style={styles.buttonContainer}>

                                    <Pressable style={styles.button} onPress={async () => {

                                        //js object

                                        const formatDate = (date: Date) => {
                                            const year = date.getFullYear();
                                            const month = (date.getMonth() + 1).toString().padStart(2, '0'); // months are 0-based
                                            const day = date.getDate().toString().padStart(2, '0');
                                            return `${year}-${month}-${day}`;
                                        };

                                        const tasks = {

                                            Tasks: getTaskName,
                                            Description: getDescription,
                                            SelectedDate: formatDate(date),
                                            Name:route.params.userName,                                                                    

                                        }

                                        //console.log(formatDate(date))

                                        //convert to the string object
                                        const TaskJson = JSON.stringify(tasks);

                                        const response = await fetch(

                                            PUBLIC_URL + "/WorkMate/AddNewTasks",

                                            {

                                                method: "POST",

                                                headers: {

                                                    "Content-Type": "application/json"

                                                },

                                                body: TaskJson,

                                            }

                                        );

                                        if (response.ok) {

                                            //if the response is ok

                                            const json = await response.json();

                                            if (json.status) {

                                                //if status is true

                                                if (json.message == "1") {

                                                    Toast.show({

                                                        type: ALERT_TYPE.SUCCESS,
                                                        title: 'New Task Added',
                                                        textBody: 'New task has been added to your task list',

                                                    })

                                                    setTaskName("");
                                                    setDescription("");
                                                    setDate(new Date());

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

                                                type: ALERT_TYPE.WARNING,
                                                title: 'Warning',
                                                textBody: 'Something went wrong, Please contact support for more details',

                                            })

                                        }

                                    }}>

                                        <Text style={styles.buttonText}>Schedule</Text>

                                    </Pressable>

                                </View>

                            </View>

                        </ScrollView>

                        {/* text areas and date choosers */}

                    </View>

                    {/* second container */}

                    {/* user daya card */}

                </View>

            </AlertNotificationRoot>


        </KeyboardAvoidingView>

    );

}

const styles = StyleSheet.create(

    {

        mainContainer: {

            flex: 1,
            alignItems: "center",

        },

        dataCardContainer: {

            width: Dimensions.get('screen').width,
            height: '20%',
            padding: 25,
            flexDirection: "column",

        },

        userData: {

            flexDirection: "row",
            marginTop: 15,

        },

        userheadingText: {

            fontSize: 20,
            fontWeight: "700",
            color: "#000000",
            letterSpacing: 2,

        },

        mainHeading: {

            justifyContent: "center",
            alignItems: "center",
            padding: 10,
            marginTop: 20,
            flexDirection: "column"

        },

        mainHeadingText: {

            fontSize: 28,
            fontWeight: "700",
            color: "#FFFFFF",
            letterSpacing: 2,

        },

        secondContainer: {

            flexDirection: "column",
            padding: 10,
            marginTop: 60,
            gap: 10,
            flex: 1,
            justifyContent: "center",
            alignItems: "center",

        },

        headingText: {

            fontSize: 25,
            fontWeight: "700",
            color: "#000000",

        },

        DataContainer: {

            backgroundColor: "#09862A",
            flexDirection: "column",
            marginTop: 30,
            padding: 15,
            width: '100%',
            borderRadius: 6,
            gap: 30,

        },

        inputContainer: {

            width: 340,
            justifyContent: "center",
            padding: 7,
            borderRadius: 3,
            marginTop: 20,
            marginBottom: 10,
            backgroundColor: "#FFFFFF"

        },

        descriptionContainer: {

            width: 340,
            justifyContent: "flex-start",
            padding: 7,
            borderRadius: 3,
            marginTop: 20,
            marginBottom: 10,
            backgroundColor: "#FFFFFF",
            minHeight:150,

        },

        inputText: {

            fontSize: 20,
            fontWeight: "500",
            color: "#000000",

        },

        descriptionText: {

            fontSize: 20,
            fontWeight: "500",
            color: "#000000",
            textAlignVertical:"top",

        },

        buttonContainer: {

            flexDirection: "column",
            padding: 4,
            justifyContent: "center",
            alignItems: "center",

        },

        button: {

            backgroundColor: "#E9A20A",
            padding: 5,
            width: 150,
            height: 50,
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 3,
            marginBottom: 10

        },

        buttonText: {

            fontSize: 20,
            fontWeight: "800",
            color: "#FFFFFF",

        },

    }

);
