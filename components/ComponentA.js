import { Text, View } from "react-native";

const ComponentA = ({count}) => {
    return (
        <View>
           <Text style={{fontSize: 20,marginBottom: 10}}> Component A: {count}</Text>
        </View>
    );
 }

export default ComponentA;