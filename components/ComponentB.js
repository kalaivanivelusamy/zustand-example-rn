import { Text, TouchableOpacity, View } from "react-native";


const ComponentB = ({increment, decrement}) => {
    return (
        <View>
           <TouchableOpacity onPress={increment} style={{marginBottom: 10,marginTop:10}}>
             <Text> Increase Count </Text>
           </TouchableOpacity>
           <TouchableOpacity onPress={decrement}>
             <Text> Decrease Count </Text>
           </TouchableOpacity>
        </View>
    );
 }

export default ComponentB;