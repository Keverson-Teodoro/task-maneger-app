import { StyleSheet } from "react-native";
import { colors } from "../../styles/colors";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 30,
        gap: 20
    },
    titulo: {
        textAlign: 'center',
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 30
    },
    datePicker: {
        height: 120,

    },
    datePickerButtonsIosContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        gap: 10
    },
    cancelButton: {
        borderRadius: 5,
        borderColor: colors.primary,
        borderWidth: 1,
        padding: 10,
        paddingHorizontal: 45
    },
    confirmButton: {
        borderRadius: 5,
        borderWidth: 1,
        padding: 10,
        paddingHorizontal: 45,
        backgroundColor: colors.primary,
    },
    hourInput: {
        borderWidth: 1,
        borderRadius: 10,
        padding: 8,
        width: 165,
        borderColor: '#757575'
    },
    containerHourInput: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    buttonCategory: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        backgroundColor: '#c7c7c7',
        borderRadius: 8,
        borderWidth: 1,
        alignSelf: 'flex-start'
    },
    titleFields: {
        fontWeight: 'bold',
        fontSize: 18,
        marginBottom: -10
    }
})