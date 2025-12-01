import ComponentA from "@/components/ComponentA";
import ComponentB from "@/components/ComponentB";
import { useState } from "react";
import { View } from "react-native";

export default function Index() {
    const [count, setCount] = useState(0);

    const handleIncrement = () => {
        setCount(count + 1);
    };
    
    const handleDecrement = () => {
        setCount(count - 1);
    };


  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
     <ComponentA count={count} />
     <ComponentB increment={handleIncrement} decrement={handleDecrement} />
     
    </View>
  );
}
