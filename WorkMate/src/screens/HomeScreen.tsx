import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { LinearGradient } from "expo-linear-gradient";
import { Dimensions, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from "react-native";
import { RootParamList } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { useCallback, useEffect, useState } from "react";
import { ALERT_TYPE, AlertNotificationRoot, Toast } from "react-native-alert-notification";
import { parse } from "@babel/core";

type HomeScreenNavigationProp = NativeStackNavigationProp<RootParamList, "Home">;

const PUBLIC_URL = "https://6656d077fbc1.ngrok-free.app";

type HomeScreenProp = {

    route: { params: { userName: string } };

}

// interface for task

interface Task {

    id: number;
    name: string;
    description: string;
    date: string;

}

export default function HomeScreen({ route }: HomeScreenProp) {

    //set the user name from async

    const navigator = useNavigation<HomeScreenNavigationProp>();

    const [tasks, setTasks] = useState<Task[]>([]);

    //load the tasks to the home screen task loading section

    const loadTasks = async () => {

        //send the user name to the load tasks servlet using get
        const response = await fetch(

            //if the user name has space or special characters we use this method
            `${PUBLIC_URL}/WorkMate/LoadTasks?userName=${encodeURIComponent(route.params.userName)}&t=${Date.now}`,
            {cache:"no-store"}

        );

        if (response.ok) {

            //if the response is ok

            const json = await response.json();

            if (json.status) {

                //if the status is true

                if (json.status == null) {

                    Toast.show({
                        type: ALERT_TYPE.DANGER,
                        title: 'Alert',
                        textBody: "Can't find data, Pelase try again later or contact support",
                    })

                } else {

                    if (json.message == "2") {

                        Toast.show({
                            type: ALERT_TYPE.WARNING,
                            title: "You haven't add data yet",
                            textBody: "Please add data for view here",
                        })

                    } else {

                        setTasks(json.tasksList);
                        console.log(json);

                    }


                }

            } else {

                Toast.show({
                    type: ALERT_TYPE.WARNING,
                    title: 'Warning',
                    textBody: "Please add task beore view tasks",
                })


            }

        } else {

            if (response.status === 401) {

                //send user to sign in

                Toast.show({
                    type: ALERT_TYPE.WARNING,
                    title: "Unauthorized login",
                    textBody: "Please signh in before view data",
                    onHide: () => {

                        navigator.navigate("SignIn");

                    }
                })

            } else {

                Toast.show({
                    type: ALERT_TYPE.DANGER,
                    title: 'Alert',
                    textBody: "Something went wrong. Please try again later or contact support for more details",
                })

            }

        }

    }

    useEffect(() => {

        loadTasks();

    }, []);

    //for refresh control

    const [refreshing, setRefreshing] = useState(false);

    const onRefresh = useCallback(() => {

        setRefreshing(true);
        loadTasks();

        setTimeout(() => {

            setRefreshing(false);

        }, 3000);

    }, []);

    return (

        // main view


        <AlertNotificationRoot>

            <View style={styles.mainContainer}>

                {/* header card */}

                {/* linear gradient */}

                <LinearGradient colors={['#2660F4', '#21E455']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.LinearDetailCard}>

                    {/* user data */}

                    <View style={styles.headingCard}>

                        <Text style={styles.userData}>Welcome Back</Text>
                        <Text style={styles.userData}>&nbsp;{route.params.userName}</Text>


                    </View>

                    {/* user data */}

                    {/* theme */}

                    <View style={styles.MainTitleCard}>

                        <Text style={styles.MainTitle}>Your Daily Task</Text>

                    </View>

                    {/* theme */}

                </LinearGradient>

                {/* Details Card Section */}

                <View style={styles.secodSection}>

                    {/* add new task */}

                    <View style={styles.addNewTaskbtn}>

                        <Text style={styles.addNewTaskbtntext} onPress={() => { navigator.navigate("AddnewTasks", { userName: route.params.userName }) }}>Add new Tasks &rarr;</Text>

                    </View>

                    {/* add new task */}

                    <ScrollView style={{ flex: 1, }} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>

                        <View>

                            {tasks.map((task: Task) => {

                                const taskDate = new Date(task.date);

                                if (isNaN(taskDate.getTime())) {

                                    const parts = task.date.split(" ");

                                    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

                                    const month = monthNames.indexOf(parts[0]);

                                    const day = parseInt(parts[1].replace(",", ""));

                                    const year = parseInt(parts[2]);

                                    const hours = parseInt(parts[3].split(":")[0]);

                                    const minutes = parseInt(parts[3].split(":")[1]);

                                    const ampm = parts[4];

                                    let finalHours = ampm === "PM" && hours < 12 ? hours + 12 : hours;

                                    finalHours = ampm === "AM" && hours === 12 ? 0 : finalHours;

                                    const parsedDate = new Date(year, month, day, finalHours, minutes);

                                    taskDate.setTime(parsedDate.getTime());

                                }

                                taskDate.setHours(0, 0, 0, 0);

                                const today = new Date();

                                today.setHours(0, 0, 0, 0);

                                const isTaskExpired = taskDate <= today;

                                const cardColor = isTaskExpired ? ['#EDC31A', '#EB3235'] as const : ['#6BED1A', '#3241EB'] as const;

                                const expireStatusColor = isTaskExpired ? '#E60303' : '#6BED1A';

                                const displayTaskDate = taskDate.toLocaleDateString('en-GB');

                                const expireButtonColor = isTaskExpired ? '#E60303' : '#6BED1A';

                                return (

                                    <LinearGradient key={task.id} colors={cardColor} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.DetailsCard}>

                                        {/* card main section */}

                                        <View style={styles.mainhead}>

                                            <View>

                                                <Text style={styles.titleText}>{task.name}</Text>

                                            </View>

                                            <View style={{ backgroundColor: expireStatusColor, padding: 8, borderRadius: 4 }}>

                                                <Text style={styles.statusText}>{isTaskExpired ? "Expire Today" : "Pending"}</Text>

                                            </View>

                                        </View>

                                        {/* card main section */}

                                        {/* card details section */}

                                        <View>

                                            <Text style={styles.descriptionText}>{task.description}</Text>

                                        </View>

                                        {/* Date and btn section */}

                                        <View style={styles.buttonDateSection}>

                                            <Text style={styles.taskDate}>on or before&nbsp;{displayTaskDate}</Text>

                                            {/* for complete task */}

                                            <Pressable style={[styles.comletebtnContainer, { backgroundColor: expireButtonColor }]} onPress={async () => {

                                                //js object

                                                const completeData = {

                                                    taskId: task.id,
                                                    userName: route.params.userName,

                                                }

                                                const taskJson = JSON.stringify(completeData);

                                                const response = await fetch(

                                                    PUBLIC_URL + "/WorkMate/CompleteTask",

                                                    {
                                                        method: "POST",
                                                        headers: {
                                                            "Content-Type": "application/json"
                                                        },
                                                        body: taskJson
                                                    }

                                                );

                                                if (response.ok) {

                                                    //if the response is ok

                                                    const json = await response.json();

                                                    if (json.status) {

                                                        //if the status is true

                                                        if (json.message == "1") {

                                                            Toast.show({

                                                                type: ALERT_TYPE.SUCCESS,
                                                                title: 'Task Completed Successfully',
                                                                textBody: 'Task is removed successfully, Please refresh before use',                                                                                                                          

                                                            });

                                                            //reload the ui after delete quickly
                                                            setTasks(prevTasks => prevTasks.filter(t => t.id !== task.id));


                                                        } else {

                                                            Toast.show({

                                                                type: ALERT_TYPE.WARNING,
                                                                title: 'Waning',
                                                                textBody: json.message,

                                                            })

                                                        }

                                                    } else {
                                                        Toast.show({

                                                            type: ALERT_TYPE.WARNING,
                                                            title: 'Waning',
                                                            textBody: json.message,

                                                        })

                                                    }

                                                } else {

                                                    Toast.show({

                                                        type: ALERT_TYPE.WARNING,
                                                        title: 'Waning',
                                                        textBody: 'Something went wrong, Please try again later or contact support for more details',

                                                    })

                                                }

                                            }}>

                                                <Text style={styles.completebtnText}>Complete</Text>

                                            </Pressable>

                                        </View>

                                        {/* Date and btn section */}

                                        {/* card details section */}

                                    </LinearGradient>

                                )


                            })}

                            {/* linear details card 1 */}


                            {/* linear details card 1 */}

                        </View>

                    </ScrollView>

                </View>

                {/* Details Card Section */}


                {/* linear gradient */}

                {/* header card */}

            </View>

        </AlertNotificationRoot>


    );

}

const styles = StyleSheet.create(

    {
        mainContainer: {

            flex: 1,
            alignItems: "center",

        },

        LinearDetailCard: {

            width: Dimensions.get('screen').width,
            justifyContent: "flex-start",
            padding: 25,
            gap: 20,
            height: "20%",
            flexDirection: "column"

        },

        headingCard: {

            justifyContent: "flex-start",
            flexDirection: "row",
            marginTop: 15,

        },

        MainTitleCard: {

            justifyContent: "center",
            alignItems: "center",

        },

        MainTitle: {

            fontSize: 28,
            fontWeight: "bold",
            color: "white",
            padding: 8,
            letterSpacing: 2,

        },

        addNewTaskbtn: {

            padding: 8,
            marginTop: 20,
            flexDirection: "row",
            justifyContent: "flex-start",
            alignItems: "center"

        },

        addNewTaskbtntext: {

            fontSize: 20,
            fontWeight: "bold",
            letterSpacing: 2,

        },

        userData: {

            fontSize: 20,
            fontWeight: "800",
            letterSpacing: 2,

        },

        secodSection: {

            flex: 1,
            padding: 9

        },

        DetailsCard: {

            width: 'auto',
            padding: 15,
            marginBottom: 12,
            gap: 15,
            marginTop: 30,
            flexDirection: "column",
            borderRadius: 8

        },

        mainhead: {

            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "20"

        },

        titleText: {

            fontSize: 20,
            fontWeight: "600",
            color: "#000000",

        },

        statusText: {

            fontSize: 10,
            letterSpacing: 1,
            fontWeight: "600",
            color: "#000000",

        },

        descriptionText: {

            fontSize: 16,
            textAlign: "justify",
            fontWeight: "500",
            color: "#000000",

        },

        buttonDateSection: {

            flexDirection: "row",
            justifyContent: "space-between",
            padding: 2,
            alignItems: "center"

        },

        taskDate: {

            fontSize: 13,
            fontWeight: "600",
            color: "#000000",
            letterSpacing: 1,

        },

        comletebtnContainer: {

            padding: 5,
            borderRadius: 3,
            justifyContent: "center",
            alignItems: "center",
        },

        completebtnText: {

            fontSize: 13,
            fontWeight: "600",
            color: "000000",
            letterSpacing: 1,

        },

    }

);
