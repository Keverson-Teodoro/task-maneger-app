import { StyleSheet } from "react-native";
import { colors } from "../../styles/colors";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.primary
    },
    content: {
        justifyContent: 'center',
        flex: 1,
        padding: 32
    },
    floatingButton: {
        position: 'absolute',
        bottom: 30,
        right: 24,
    },
    titulo: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 50
    }
})