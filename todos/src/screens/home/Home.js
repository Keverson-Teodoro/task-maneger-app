import {View, Text, ScrollView, KeyboardAvoidingView} from 'react-native'
import { ButtonNewTodo } from '../../components/buttonNewTodo/ButtomNewTodo'
import {Modalize} from 'react-native-modalize'
import { useRef } from 'react'
import { styles } from './Home.style'
import { TodoCard } from '../../components/todoCard/TodoCard'
import { FormNewTodo } from '../../components/form/FormNewTodo'
import { useNavigation } from '@react-navigation/native'

export const Home = () => {

    const modalizeRef = useRef(null);

    const openModal = () => {
        modalizeRef.current.open();
    }

    const modalNewTodoContent = () => {
        return (
            <FormNewTodo></FormNewTodo>
        )
    }

    const navigation = useNavigation();

    return (
        <KeyboardAvoidingView style={styles.container} >
            <ScrollView style={{backgroundColor: 'white', borderTopLeftRadius: 30, borderTopRightRadius: 30}} >
                
                    <View style={styles.content} >
                        <Text style={styles.titulo} >Minhas tarefas do dia </Text>

                        <TodoCard title="Implementar enpoint crud" textPriority="Urgente" date="19/05" category="Trabalho"></TodoCard>
                        <TodoCard title="Implementar enpoint crud" textPriority="Urgente" date="19/05" category="Trabalho"></TodoCard>
                        <TodoCard title="Implementar enpoint crud" textPriority="Urgente" date="19/05" category="Trabalho"></TodoCard>
                        <TodoCard title="Implementar enpoint crud" textPriority="Urgente" date="19/05" category="Trabalho"></TodoCard>
                        <TodoCard title="Implementar enpoint crud" textPriority="Urgente" date="19/05" category="Trabalho"></TodoCard>
                        <TodoCard title="Implementar enpoint crud" textPriority="Urgente" date="19/05" category="Trabalho"></TodoCard>
                        <TodoCard title="Implementar enpoint crud" textPriority="Urgente" date="19/05" category="Trabalho"></TodoCard>
                        <TodoCard title="Implementar enpoint crud" textPriority="Urgente" date="19/05" category="Trabalho"></TodoCard>
                        <TodoCard title="Implementar enpoint crud" textPriority="Urgente" date="19/05" category="Trabalho"></TodoCard>
                        <TodoCard title="Implementar enpoint crud" textPriority="Urgente" date="19/05" category="Trabalho"></TodoCard>
                        <TodoCard title="Implementar enpoint crud" textPriority="Urgente" date="19/05" category="Trabalho"></TodoCard>
                        
                    </View>
               
            </ScrollView>
            
            <ButtonNewTodo style={styles.floatingButton}  onPress={() => navigation.navigate('NewTodo')} ></ButtonNewTodo>
            <Modalize ref={modalizeRef}>{modalNewTodoContent()}</Modalize>
        </KeyboardAvoidingView> 
    )
}