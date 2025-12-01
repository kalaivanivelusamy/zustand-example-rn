import { useCounterStore } from "@/store/counterStore";
import { Text, TouchableOpacity, View } from "react-native";

{/*  using props and useState hooks, if not using zustand */}

// const ComponentB = ({increment, decrement}) => {
//     return (
//         <View>
//            <TouchableOpacity onPress={increment} style={{marginBottom: 10,marginTop:10}}>
//              <Text> Increase Count </Text>
//            </TouchableOpacity>
//            <TouchableOpacity onPress={decrement}>
//              <Text> Decrease Count </Text>
//            </TouchableOpacity>
//         </View>
//     );
//  }

 const ComponentB = () => {
    const storeIncrement = useCounterStore((state) => state.increment);
    const storeDecrement = useCounterStore((state) => state.decrement);
    
    return (
        <View>
           <TouchableOpacity onPress={storeIncrement} style={{marginBottom: 10,marginTop:10}}>
             <Text> Increase Count </Text>
           </TouchableOpacity>
           <TouchableOpacity onPress={storeDecrement}>
             <Text> Decrease Count </Text>
           </TouchableOpacity>
        </View>
    );
 }

export default ComponentB;