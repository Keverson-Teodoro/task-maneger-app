import {Text, View, Pressable, TextInput, Platform, Touchable, TouchableOpacity, ScrollView, KeyboardAvoidingView} from 'react-native'
import {Input} from './input/Input'
import {Button} from './button/Button'
import { styles } from './FormNewTodo.style'
import { useState } from 'react'
import DateTimePicker  from '@react-native-community/datetimepicker';
import { PriorityBar } from './priorityBar/PriorityBar'

export const FormNewTodo = ({handleSubmit, titulo}) => {

    const [date, setDate] = useState(new Date());
    const [showPicker, setShowPicker] = useState(false);
    const [todoDate, setTodoDate] = useState("");
    const [startHour, setStartHour] = useState('');
    const [endtHour, setEndHour] = useState('');

    const toggleShowPicker = () => {
        setShowPicker(!showPicker);
    }

    const onChangeDate = ({ type }, selectedDate) => {
        if (type == "set") {
            const currentDate = selectedDate;
            setDate(currentDate);

            if (Platform.OS === "android") {
                toggleShowPicker();
                setTodoDate(currentDate.toDateString());
            }

        } else {
            toggleShowPicker();
        }
    }

    const confirmDateIos = () => {
        setTodoDate(date.toDateString());
        toggleShowPicker();
    }

    const changeHourStart = (text) => {

        const hourNoformat = text.replace(/\D/g, '');

        if (hourNoformat.length <=2) {
            setStartHour(hourNoformat)
        } else {
            const hour = `${hourNoformat.slice(0, 2)}:${hourNoformat.slice(2, 4)}`;
            setStartHour(hour);
        }

    }

    const changeHourEnd = (text) => {

        const hourNoformat = text.replace(/\D/g, '');

        if (hourNoformat.length <=2) {
            setEndHour(hourNoformat)
        } else {
            const hour = `${hourNoformat.slice(0, 2)}:${hourNoformat.slice(2, 4)}`;
            setEndHour(hour); 
        }

    }
    
    return (
        <View style={styles.container} >
            <Text style={styles.titulo} >{titulo}</Text>
            
            <Text style={styles.titleFields} >Titulo da Tarefa</Text>
            <Input placeHolder="Titulo" ></Input>

            <Text style={styles.titleFields} >Data e Hora</Text>
            

            {showPicker && (
                <DateTimePicker 
                    mode="date"
                    display="spinner"
                    value={date}
                    onChange={onChangeDate}
                    style={styles.datePicker} 
                >
                </DateTimePicker> 
            )}

            {showPicker && Platform.OS === "ios" && (
                <View style={styles.datePickerButtonsIosContainer} >

                    <TouchableOpacity style={styles.cancelButton} onPress={toggleShowPicker} >
                        <Text>Cancelar</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={confirmDateIos} style={styles.confirmButton} >
                        <Text style={{color: 'white'}} >Confimar</Text>
                    </TouchableOpacity>

                </View>
            )}

            
            {!showPicker && (
                <Pressable onPress={toggleShowPicker} >
                    <Input 
                        value={todoDate} 
                        onChangeText={(e) => setTodoDate(e.target.value)} 
                        placeHolder= "dd/mm/yyyy" 
                        editable={false}
                        onPressIn={toggleShowPicker}
                        >

                    </Input>
                </Pressable>
            )}

           

            <View style={styles.containerHourInput} >

                <View>
                     <Text style={{marginBottom: 5}} >Hora de inicio</Text>
                    <TextInput 
                        style={styles.hourInput} 
                        placeholder='00:00'
                        keyboardType='numeric'
                        onChangeText={changeHourStart}
                        maxLength={5}
                        value={startHour}
                    >
                    </TextInput>
                </View>
               

                <View>
                    <Text style={{marginBottom: 5}} >Hora de Termino</Text>
                    <TextInput 
                    style={styles.hourInput} 
                    placeholder='00:00'
                    keyboardType='numeric'
                    value={endtHour}
                    onChangeText={changeHourEnd}
                    >
                    </TextInput>
                </View>
                
            </View>

            <Text style={styles.titleFields} > Categoria </Text>
           

            <ScrollView 
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle = {{gap: 8, paddingHorizontal: 4}}
                style={{flexShrink: 1}}
                
            >
                <TouchableOpacity style={styles.buttonCategory} >
                    <Text>FITNESS</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.buttonCategory} >
                    <Text>TRABALHO</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.buttonCategory} >
                    <Text>PESSOAL</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.buttonCategory} >
                    <Text>CASA</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.buttonCategory} >
                    <Text>ESTUDO</Text>
                </TouchableOpacity>

            </ScrollView>


            <Text style={styles.titleFields} >Prioridade e Descrição</Text>
            <PriorityBar></PriorityBar> 

            <Input type="descricao" placeHolder="Descrição (opcional)" ></Input>
         

            <Button text="Salvar" ></Button>
        </View>
    )
}