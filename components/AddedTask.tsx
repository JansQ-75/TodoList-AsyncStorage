import { View, Text, StyleSheet, Pressable } from 'react-native'
import React from 'react'
import Task from '../types/taskType'


type AddedTaskProps = {
    onPress: () => void
    item: Task
}

const AddedTask = ({onPress, item}: AddedTaskProps) => {
  return (
    <View style={styles.rowFront}>
    <Text style={[{
        textDecorationLine: item.done ? 'line-through' : 'none',
        color: item.done ? 'gray' : 'black'
        }, styles.taskText]}
    >
        {item.task}
    </Text>
    <Pressable
                  style={[{backgroundColor: item.done ? '#d1a208ff' : '#15a11aff'}, styles.doneButton]}
                  onPress={onPress}
    >
        <Text style={styles.doneText}> {item.done ? "Undo" : "Done"}</Text>
    </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  rowFront: {
    backgroundColor: '#fff',
    borderBottomColor: '#ccc',
    borderBottomWidth: 1,
    padding: 15,
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center'
  },
  taskText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '500'
  },
  doneText: {
    fontWeight: 'bold',
    color: '#fff'
  },
  doneButton: {
    borderRadius: 2,
    padding: 10,
    alignItems: 'center',
    minWidth: 60,
    marginLeft: 20,
  }
});

export default AddedTask