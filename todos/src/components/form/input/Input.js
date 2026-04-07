import { TextInput, View, Text } from "react-native"
import { styles } from "./Input.style"

export const Input = ({placeHolder, value, onChangeText, type, editable, onPressIn}) => {
    return (
    
        <TextInput
        onChangeText={onChangeText}
        value={value}
        placeholder={placeHolder}
        style={[styles.inputField, type === 'descricao' ? styles.descricao : ""]}
        editable={editable}
        onPressIn={onPressIn}
        >
  
        </TextInput>
    )
}