import { TouchableOpacity, View, Text } from "react-native"
import {styles} from './PriorityBar.style'
import { useState } from "react"

export const PriorityBar = () => {

    const[selectedPriority, setSelectedPriority] = useState("");
    

    return (
        <View style={styles.container} >
            <TouchableOpacity onPress={() => setSelectedPriority("low")} style={[styles.button, styles.leftButton, selectedPriority === "low" ? styles.lowPriority : ""]}> <Text> Baixa </Text> </TouchableOpacity>
            <TouchableOpacity onPress={() => setSelectedPriority("medium")} style={[styles.button, styles.midleButton, selectedPriority === "medium" ? styles.mediumPriority : ""]}  > <Text> Média </Text> </TouchableOpacity>
            <TouchableOpacity onPress={() => setSelectedPriority("high")} style={[styles.button, styles.rightButton, selectedPriority === "high" ? styles.highPriority : ""]}> <Text >Alta </Text> </TouchableOpacity>
        </View>
    )
}