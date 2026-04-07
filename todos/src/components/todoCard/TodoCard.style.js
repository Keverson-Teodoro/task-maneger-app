
import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
    container: {
        borderBottomWidth: 1,
        borderBottomColor: 'grey',
        flexDirection: 'row',
        gap: 10,
        marginBottom: 5,
        alignItems: 'center',
        paddingVertical: 10
    },
    containerCheckBok: {
        justifyContent: 'center',
        alignSelf: 'center',  
    },
    containerTextTodo: {
        flexDirection: 'column', 
        gap: 4,
        flex: 1,
    },
    containerTopRow: {         
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        flexWrap: 'wrap',
    },
    textCategory: {
        backgroundColor: 'blue',
        color: 'white',
        fontWeight: 'bold',
        borderRadius: 4,
        padding: 3,
        fontSize: 12,
    },
    textTitle: {
        fontSize: 14,
        color: '#333',
        flexShrink: 1,          
    },
    containerData: {
        flexDirection: 'row',
        gap: 8,
        alignItems: 'center',
        marginBottom: 5
    },
    textDate: {
        fontSize: 12,
        color: '#666',
    },
    textPriority: {
        backgroundColor: 'red',
        color: 'white',
        fontWeight: 'bold',
        borderRadius: 4,
        paddingHorizontal: 6,
        paddingVertical: 2,
        fontSize: 12,
    },
})