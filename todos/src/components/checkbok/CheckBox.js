import { TouchableOpacity } from "react-native"
import { Ionicons } from '@react-native-vector-icons/ionicons';
import {styles} from './CheckBox.style'

export const CheckBox = ({onPress, finished}) => {
    return (
        <TouchableOpacity onPress={() => onPress()} style={[styles.container, finished === true ? styles.backGroudFinished : ""]} >
            {finished && 
                <Ionicons name="checkmark-sharp" color="#fff" size={20} />
            }
        </TouchableOpacity>
    )
}