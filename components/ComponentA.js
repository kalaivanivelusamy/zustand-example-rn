import { useCounterStore } from "@/store/counterStore";
import { Text, View } from "react-native";

{/*  using props and useState hooks, if not using zustand */}

// const ComponentA = ({count}) => {
//     return (
//         <View>
//            <Text style={{fontSize: 20,marginBottom: 10}}> Component A: {count}</Text>
//         </View>
//     );
//  }

const ComponentA = () => {
   // const {count} = useCounterStore();
   const storeCount = useCounterStore((state) => state.count);
    return (
        <View>
           <Text style={{fontSize: 20,marginBottom: 10}}> Component A: {storeCount}</Text>
        </View>
    );
 }

export default ComponentA;