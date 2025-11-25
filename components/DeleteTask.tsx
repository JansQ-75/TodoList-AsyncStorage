import { View, StyleSheet, Button } from 'react-native'
import React from 'react'

type DeleteTaskProps = {
    title: string
    color: string
    onPress: () => void
}

const DeleteTask = ({title, color, onPress}: DeleteTaskProps) => {
  return (
    <View style={styles.rowBack}>
        <Button
         title={title}
         color={color}
         onPress={onPress}
        />
    </View>
  )
}

const styles = StyleSheet.create({
  
  rowBack: {
    alignItems: 'center',
    backgroundColor: '#ddd',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingRight: 15,
  }
});


export default DeleteTask