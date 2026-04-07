import { StyleSheet } from "react-native";
import { colors } from "../../styles/colors";

export const Styles = StyleSheet.create({
    container: {
        backgroundColor: colors.primary,
        borderRadius: 15,
        width: 60,
        height: 60,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.32,
        shadowRadius: 5.46,

        elevation: 9,
    }, 
});