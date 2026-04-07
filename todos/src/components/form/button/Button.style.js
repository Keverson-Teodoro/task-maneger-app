import { StyleSheet } from 'react-native'
import { colors } from '../../../styles/colors'

export const styles = StyleSheet.create({
    button: {
        borderRadius: 13,
        height: 54,
        backgroundColor: colors.primary,
        padding: 15,
        fontSize: 18,
        
    },
    textButton: {
        color: '#fff',
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: 15
    }
})