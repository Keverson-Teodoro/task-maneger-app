import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: '#cecece',
        padding: 2, 
        borderRadius: 13,
        
    },
    button: {
        alignItems: 'center',
        flex: 1,
        borderRadius: 10,
        paddingVertical: 5,
    },
    midleButton: {
        borderRightWidth: 1,
        borderLeftWidth: 1,
        borderColor: '#979797',
        borderRadius: 0
    },
    rightButton: {
        paddingHorizontal: 10,
        flex: 1,

        // borderTopRightRadius: 10,
        // borderBottomEndRadius: 10,
    },
    leftButton: {
        paddingHorizontal: 10,
        flex: 1
        // borderTopLeftRadius: 10,
        // borderBottomLeftRadius: 10
    },
    lowPriority: {
        backgroundColor: '#10d853'
    },
    mediumPriority: {
        backgroundColor: 'orange',
        borderRadius: 10
    },
    highPriority: {
        backgroundColor: 'red' 
    }
})