import React, { useRef, useState } from "react";
import { Button, StyleSheet } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import {
  type BarcodeScanningResult,
  CameraView,
  useCameraPermissions,
  useMicrophonePermissions,
} from "expo-camera";

const Camera = () => {
  const [permission, requestPermission] = useCameraPermissions();
  const [micPermission, requestMicPermission] = useMicrophonePermissions();
  const [ready, setReady] = useState(false);
  const cameraRef = useRef<CameraView>(null);
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [videoUri, setVideoUri] = useState<string | null>(null);
  const [recording, setRecording] = useState(false);

  if (!permission) {
    return <ThemedText>Loading Permission...</ThemedText>;
  }

  if (!permission.granted) {
    return (
      <ThemedView style={{ flex: 1, justifyContent: "center", padding: 24 }}>
        <ThemedText style={{ marginBottom: 16 }}>
          We need camera access to take photos.
        </ThemedText>
        <Button title="Grant camera access" onPress={requestPermission} />
      </ThemedView>
    );
  }

  const takePhoto = async () => {
    const photo = await cameraRef.current?.takePictureAsync({ quality: 1 });
    if (photo?.uri) setPhotoUri(photo.uri);
  };

  const startRecording = async () => {
    if (!micPermission?.granted) {
      const result = await requestMicPermission();
      if (!result?.granted) return;
    }
    setRecording(true);
    const video = await cameraRef.current?.recordAsync({ maxDuration: 15 });
    setVideoUri(video?.uri ?? null);
    setRecording(false);
  };

  const stopRecording = () => {
    cameraRef.current?.stopRecording();
  };

  const onBarCodeScanned = (scan: BarcodeScanningResult) => {
    
  }

  return (
    <ThemedView style={{ flex: 1 }}>
      <CameraView
        ref={cameraRef}
        style={{ flex: 1 }}
        facing="back"
        mode="video"
        onCameraReady={() => setReady(true)}
        onMountError={({ message }) => console.warn(message)}
      />

      <Button
        title={recording ? "stop" : "record"}
        disabled={!ready}
        onPress={recording ? stopRecording : startRecording}
      />

      {videoUri && <ThemedText selectable>{videoUri}</ThemedText>}

      {/* <Button title="Take Photo" onPress={takePhoto} disabled={!ready} />
      {photoUri && (
        <Image
          source={{ uri: photoUri }}
          style={{ height: 200 }}
          contentFit="cover"
        />
      )} */}
      <ThemedText style={{ padding: 12 }}>
        {ready ? "Camera ready" : "Starting Camera.."}
      </ThemedText>
    </ThemedView>
  );
};

export default Camera;

const styles = StyleSheet.create({});
