import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import InputField from './components/InputField';
import TodoList from './components/TodoList';
import useTasks from './hooks/useTasks';

export default function App() {

  // custom hookista saadaan tilamuuttujat ja funktiot
  const { tasks, input, setInput, addTask, taskDone, deleteTask } = useTasks()

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo list</Text>
      <InputField input={input} setInput={setInput} addTask={addTask}/>
      <TodoList tasks={tasks} taskDone={taskDone} deleteTask={deleteTask}/>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    
  },
  title: {
    marginTop: 50,
    marginBottom: 30,
    width: '100%',
    textAlign: 'center',
    fontSize: 26,
    fontWeight: 'bold'
  },
});
