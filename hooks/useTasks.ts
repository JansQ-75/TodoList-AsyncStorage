import AsyncStorage from '@react-native-async-storage/async-storage';
import Task from '../types/taskType';
import { useEffect, useState } from 'react';

const STORAGE_KEY = 'TODO_LIST_TASKS'

export default function useTasks() {

    const [tasks, setTasks] = useState<Task[]>([])
    const [input, setInput] = useState('')

    // sivun latautuessa renderöidään muistista todo-listan tehtävät näkyviin
    useEffect(() => {
        (async () => {
        try {
            const json = await AsyncStorage.getItem(STORAGE_KEY)
            if (json) setTasks(JSON.parse(json))
        } catch (e) {
            console.error(e)
        }
        })()
    }, [])

    // jos todo-listaan tulee muutoksia, renderöidään sivu ja näytetään päivitetty lista
    useEffect(() => {
        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    }, [tasks])

    // funktio, jolla lisätään käyttäjän syöttämä tehtävä listaan
      const addTask = () => {
        if (input.trim()) {
          setTasks(prev => [
            ...prev,
            {id: Date.now().toString(), task: input.trim(), done: false},
          ])
          setInput('')  // tyhjennetään lopuksi input, jotta käyttäjä voi syöttää halutessaan uuden tehtävän
        }
      }
    
      // funktio, jolla merkitään tehtävä tehdyksi tai tekemättömäksi
      const taskDone = ({id}: Task) => {
        setTasks(prev => prev.map(t =>
          t.id === id ? {...t, done: !t.done} : t
        ))
      }
    
      // funktio, jolla voidaan poistaa tehtävä listalta
      const deleteTask = ({id}: Task) => {
        setTasks(prev => prev.filter(i => i.id !== id))
      }

    return ({
        tasks, 
        input, 
        setInput, 
        addTask, 
        taskDone, 
        deleteTask
        })
}