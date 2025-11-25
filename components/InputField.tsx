import { View, TextInput, Button, StyleSheet } from 'react-native'
import React from 'react'

type InputFieldProps = {
    input: string
    setInput: (text: string) => void
    addTask: () => void
}

const InputField = ({input, setInput, addTask}: InputFieldProps) => {
  return (
    <View style={styles.inputRow}>
      <TextInput
        style={styles.input}
        value={input}
        onChangeText={setInput}
        placeholder='Add task'
      />
      <Button
        title="Add"
        onPress={addTask}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  
  inputRow: {
    flexDirection: 'row',
    marginBottom: 20,
    marginRight: 16,
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    padding: 8,
    marginRight: 16,
    marginLeft: 16,
    fontSize: 16,
  },
});

export default InputField