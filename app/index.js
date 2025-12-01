import ComponentA from "@/components/ComponentA";
import ComponentB from "@/components/ComponentB";
import { useCounterStore } from "@/store/counterStore";
import { Text, TouchableOpacity, View } from "react-native";

// zustand way - can access store directly outside components

const checkCount = () => {
  const counter = useCounterStore.getState().count;
  console.log("Current Count Value from Store:", counter);
}

export default function Index() {

  {/*  using props and useState hooks, if not using zustand */ }

  // const [count, setCount] = useState(0);

  // const handleIncrement = () => {
  //     setCount(count + 1);
  // };

  // const handleDecrement = () => {
  //     setCount(count - 1);
  // };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >


      {/*  using props and useState hooks, if not using zustand */}

      {/* <ComponentA count={count} />
     <ComponentB increment={handleIncrement} decrement={handleDecrement} /> */}

      <ComponentA />
      <ComponentB />
      <TouchableOpacity onPress={checkCount} style={{ marginTop: 20, padding: 10, backgroundColor: 'lightgray' }}>
        <Text> Check Count in Console </Text>
      </TouchableOpacity>
    </View>
  );
}
