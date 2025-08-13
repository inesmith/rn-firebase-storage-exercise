import { getDownloadURL, ref, uploadBytes } from "@firebase/storage";
import { storage } from "../firebase";
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry";

/**
 * Upload a local image to Firebase Storage and return its download URL.
 * @param imageUri file:// URI from ImagePicker
 * @param imageName filename to write under images/
 */

// Upload Image to Buckets
export const uploadImageToBucket = async (imageUri: string, imageName: string) => {
 
    // create our storage reference
    // this is where we will upload our image
    const storageRef = ref(storage, `images/${imageName}`) 

    // convert the image to a blob
    const blob = await new Promise<Blob>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.onload = () => {
            resolve(xhr.response);
        };
        xhr.onerror = () => {
            reject(new Error('Failed to convert image to blob'));
        };
        xhr.responseType = 'blob';
        xhr.open('GET', imageUri, true);
        xhr.send(null);
    })

  const contentType =
    (blob as any)?.type ||
    (imageName.toLowerCase().endsWith(".png") ? "image/png" : "image/jpeg");

    // trying upload the blob image to our storage reference
    const uploadResult = await uploadBytes(storageRef, blob);

    // return the download URL of the uploaded image
    return await getDownloadURL(storageRef);
} 