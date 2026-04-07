import { TouchableOpacity } from 'react-native'
import { Ionicons } from '@react-native-vector-icons/ionicons';
import {Styles} from './ButtonNewTodo.style'

export const ButtonNewTodo = ({onPress, style}) => {
    return (
        <TouchableOpacity onPress={() => onPress()} style={[Styles.container, style]} >
            <Ionicons name='add' color='#fff' size={40}></Ionicons>
        </TouchableOpacity>
    )
}