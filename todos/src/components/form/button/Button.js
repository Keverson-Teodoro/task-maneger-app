import {View, Text, TouchableOpacity } from 'react-native'
import { styles } from './Button.style'

export const Button = ({text, onPress, enable}) => {
    return (
        <TouchableOpacity style={styles.button} onPress={() => onPress()} >
            <Text style={styles.textButton} >{text}</Text>
        </TouchableOpacity>
    )
}