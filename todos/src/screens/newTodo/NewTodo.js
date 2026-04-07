import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native"
import { FormNewTodo } from "../../components/form/FormNewTodo"
import {styles} from './NewTodo.style'

export const NewTodo = () => {
    return (
        <KeyboardAvoidingView  style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} >

            <ScrollView style={{backgroundColor: 'white', borderTopLeftRadius: 30, borderTopRightRadius: 30}} >
                <FormNewTodo titulo="Nova Tarefa" ></FormNewTodo>
            </ScrollView>
          
        </KeyboardAvoidingView>
       
    )
}