# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
# Zustand State Management Example - React Native

A simple React Native example project demonstrating state management with **Zustand** using Expo Router. This project showcases how Zustand simplifies global state management compared to traditional React patterns like prop drilling and useState.

## 📋 What is Zustand?

Zustand is a small, fast, and scalable state management solution for React applications. It provides a simple API with minimal boilerplate, making it an excellent alternative to Redux or Context API for managing global state.

**Key Benefits:**
- 🪶 Lightweight (~1kb minified)
- 🎯 Simple and intuitive API
- ⚡ No providers needed
- 🔄 Automatic re-rendering optimization
- 📦 Works outside React components

## 🎯 Project Overview

This example demonstrates a simple counter application with two components:
- **ComponentA**: Displays the counter value
- **ComponentB**: Provides increment/decrement buttons

The project shows both the traditional approach (commented out) and the Zustand approach side-by-side for comparison.

## 📁 Project Structure

```
zustand-example-rn/
├── app/
│   ├── _layout.js          # Root layout
│   └── index.js            # Main screen
├── components/
│   ├── ComponentA.js       # Counter display component
│   └── ComponentB.js       # Counter control component
├── store/
│   └── counterStore.js     # Zustand store definition
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator (optional)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd zustand-example-rn
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run on your preferred platform:
```bash
npm run ios      # Run on iOS
npm run android  # Run on Android
npm run web      # Run on web
```

## 💡 How It Works

### 1. Creating the Store (`store/counterStore.js`)

```javascript
import { create } from "zustand";

export const useCounterStore = create((set) => ({
    count: 0,
    increment: () => set((state) => ({count: state.count + 1})),
    decrement: () => set((state) => ({count: state.count - 1}))
}));
```

The store contains:
- **State**: `count` initialized to 0
- **Actions**: `increment` and `decrement` functions

### 2. Consuming State (`ComponentA.js`)

```javascript
const ComponentA = () => {
   const storeCount = useCounterStore((state) => state.count);
   return (
       <View>
          <Text>Component A: {storeCount}</Text>
       </View>
   );
}
```

**Two ways to access state:**
- Selector function: `useCounterStore((state) => state.count)` (optimized)
- Destructuring: `const {count} = useCounterStore()` (re-renders on any state change)

### 3. Updating State (`ComponentB.js`)

```javascript
const ComponentB = () => {
    const storeIncrement = useCounterStore((state) => state.increment);
    const storeDecrement = useCounterStore((state) => state.decrement);
    
    return (
        <View>
           <TouchableOpacity onPress={storeIncrement}>
             <Text>Increase Count</Text>
           </TouchableOpacity>
           <TouchableOpacity onPress={storeDecrement}>
             <Text>Decrease Count</Text>
           </TouchableOpacity>
        </View>
    );
}
```

### 4. Accessing Store Outside Components (`app/index.js`)

```javascript
const checkCount = () => {
  const counter = useCounterStore.getState().count;
  console.log("Current Count Value from Store:", counter);
}
```

Zustand allows accessing state outside React components using `getState()`.

## 🔄 Traditional Approach vs Zustand

### Traditional Approach (Prop Drilling)

**Problems:**
- Props must be passed through multiple component levels
- Parent component needs to manage state and pass handlers
- Difficult to maintain as the app grows
- Creates unnecessary re-renders

```javascript
// Parent
const [count, setCount] = useState(0);
<ComponentA count={count} />
<ComponentB increment={handleIncrement} decrement={handleDecrement} />

// Child components need props
const ComponentA = ({count}) => { ... }
const ComponentB = ({increment, decrement}) => { ... }
```

### Zustand Approach

**Benefits:**
- ✅ No prop drilling
- ✅ Direct access to state from any component
- ✅ Optimized re-renders with selectors
- ✅ Cleaner, more maintainable code

```javascript
// Components directly access the store
const storeCount = useCounterStore((state) => state.count);
const storeIncrement = useCounterStore((state) => state.increment);
```

## 🎓 Key Concepts

### 1. **Selectors**
Use selector functions to subscribe only to specific state slices:
```javascript
const count = useCounterStore((state) => state.count);
```
This component only re-renders when `count` changes.

### 2. **Actions**
Functions that update state using the `set` function:
```javascript
increment: () => set((state) => ({count: state.count + 1}))
```

### 3. **getState()**
Access state outside React components:
```javascript
const counter = useCounterStore.getState().count;
```

### 4. **setState()**
Update state outside React components:
```javascript
useCounterStore.setState({ count: 10 });
```

## 📚 Learn More

- [Zustand Documentation](https://docs.pmnd.rs/zustand/getting-started/introduction)
- [Expo Router Documentation](https://docs.expo.dev/router/introduction/)
- [React Native Documentation](https://reactnative.dev/docs/getting-started)

## 🛠️ Built With

- **React Native** (0.81.5) - Mobile app framework
- **Expo** (~54.0.25) - Development platform
- **Zustand** (^5.0.9) - State management
- **Expo Router** (~6.0.15) - File-based routing

## 📝 License

This project is open source and available for learning purposes.

## 🤝 Contributing

Feel free to fork this project and experiment with more advanced Zustand features like:
- Middleware (persist, devtools, immer)
- Async actions
- Multiple stores
- Computed values
