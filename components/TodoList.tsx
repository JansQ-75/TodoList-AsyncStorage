import { SwipeListView } from 'react-native-swipe-list-view';
import AddedTask from './AddedTask';
import DeleteTask from './DeleteTask';
import React from 'react'
import Task from '../types/taskType';

type TodoListProps = {
    tasks: Task[]
    taskDone: (task: Task) => void
    deleteTask: (task: Task) => void
}


const TodoList = ({tasks, taskDone, deleteTask}: TodoListProps) => {
  return (
    <SwipeListView
        data={tasks}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <AddedTask onPress={() => taskDone(item)} item={item}/>
        )}
        renderHiddenItem={({item}) => (
          <DeleteTask title='Delete' color='#c91616ff' onPress={() => deleteTask(item)}/>
        )}
        rightOpenValue={-100}
        disableRightSwipe
      />
  )
}

export default TodoList