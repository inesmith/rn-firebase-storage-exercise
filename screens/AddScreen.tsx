import { Button, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import * as ImagePicker from 'expo-image-picker'
import { uploadImageToBucket } from '../services/BucketService'
import { saveMemoryToFirestore } from '../services/MemoryService';

const AddScreen = () => {

  const [title, setTitle] = useState('')
  const [image, setImage] = useState<string | null>(null)

  // function to pick an image
  const pickImage = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    console.log(result);

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSave = async () => {
    try {
      // Upload Image to Bucket and then save the memory to firestore
      if (!image) {
          console.log("No image selected");
          return;
      }
      const imageUrl = await uploadImageToBucket(image, `memory-${title}-${Date.now()}.jpg`);
      console.log("Image uploaded to bucket:", imageUrl);
      // TODO: 1. Save this imageUrl in Firestore with the title of the memory
      await saveMemoryToFirestore(title, imageUrl);
      console.log("Memory saved to Firestore:", title, imageUrl);
      // Reset the form
      setTitle('');
      setImage(null);
    } catch (error) {
      console.error("Failed to save memory:", error);
      console.log("Error", "Could not save memory. Please try again.");
    }
  };


  return (
    <View style={styles.container}>
        <TextInput
            style={styles.inputField}
            placeholder="Memory Title"
            onChangeText={newText => setTitle(newText)}
            defaultValue={title}
        />

        {/*  Upload Image */}
        <Button title="Pick an image" onPress={pickImage} />

        {image && (
          <Image
            source={{ uri: image }}
            style={{ width: 200, height: 200, marginTop: 20 }}
            />
        )}

        <TouchableOpacity style={styles.button} onPress={handleSave}>
            <Text style={styles.buttonText}>Add Memory</Text>
        </TouchableOpacity> 
    </View>
  )
}

export default AddScreen

const styles = StyleSheet.create({
    container: {
        padding: 20
    },
    inputField: {
        borderWidth: 2,
        borderColor: 'black',
        marginTop: 15,
        padding: 10
    },
    button: {
        backgroundColor: "green",
        textAlign: 'center',
        padding: 15,
        marginTop: 30
    },
    buttonText: {
        textAlign: 'center',
        color: 'white'
    },
})