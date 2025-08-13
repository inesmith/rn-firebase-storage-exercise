import { Pressable, ScrollView, StyleSheet, Text, View, Image } from 'react-native'
import React, { useEffect, useState } from 'react';
import { subscribeToMemories } from '../services/MemoryService';
import { useNavigation } from '@react-navigation/native'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const HomeScreen = () => {

  const navigation: any = useNavigation();

      // TODO: 2. Show all of the images that are in your memories (try and do it with real-time)
    const [memories, setMemories] = useState<any[]>([]);

    useEffect(() => {
        const unsubscribe = subscribeToMemories(setMemories);
        return () => unsubscribe();
}, []);
  
  return (
    <ScrollView style={styles.container}>
        <Pressable onPress={() => navigation.navigate("Add")}>
            <MaterialIcons name="add-photo-alternate" size={24} color="green" />
        </Pressable>
        
        {/* Card of your images that you need to loop through */}
        {memories.map((memory) => (
            <View style={styles.card} key={memory.id}>
                <Image
                style={styles.img}
                source={{ uri: memory.imageUrl }}
                resizeMode='cover'
                />
                <Text>{memory.title}</Text>
            </View>
        ))}
    </ScrollView>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
    container: {
        padding: 20,
    },
    card: {
        flex: 1,
        backgroundColor: 'white',
        padding: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginBottom: 20
    },
    img: {
        width: '100%',
        height: 200,
        objectFit: 'cover'
    }
})