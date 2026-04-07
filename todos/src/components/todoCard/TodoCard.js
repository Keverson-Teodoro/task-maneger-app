import { View, Text, TouchableOpacity } from "react-native"
import { styles } from './TodoCard.style'
import { CheckBox } from "../checkbok/CheckBox"
import { useState } from "react"
import Ionicons from '@react-native-vector-icons/ionicons';


export const TodoCard = ({title, textPriority, category, date}) => {
    const [finishCheckBox, setFinishCheckBox] = useState(false);

    return (
        <View style={styles.container}>

            <View style={styles.containerCheckBok}>
                <CheckBox
                    onPress={() => setFinishCheckBox(!finishCheckBox)}
                    finished={finishCheckBox}
                />
            </View>

            <View style={styles.containerTextTodo}>

                <View style={styles.containerTopRow}>
                    <Text style={styles.textCategory}> {category} </Text>
                    <Text style={styles.textTitle}> {title} </Text>
                </View>

                <View style={styles.containerData}>
                    <Text style={styles.textDate}> {date} </Text>
                    <Text style={styles.textPriority}> <Ionicons name="ellipse" color="#ffffff" size={7} /> ({textPriority}) </Text>
                </View>

            </View>

            <TouchableOpacity>
                <Ionicons name="ellipsis-vertical" color="#000" size={24} />
            </TouchableOpacity>
            
        </View>
    )
}