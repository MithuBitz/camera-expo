import React, { useRef, useState } from "react";
import { Alert, Button, Linking, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import {
  type BarcodeScanningResult,
  type BarcodeType,
  CameraView,
  useCameraPermissions,
  useMicrophonePermissions,
} from "expo-camera";

const BARCODE_TYPES: BarcodeType[] = [
  "qr",
  "aztec",
  "datamatrix",
  "pdf417",
  "ean13",
  "ean8",
  "upc_a",
  "upc_e",
  "code39",
  "code93",
  "code128",
  "codabar",
  "itf14",
];

const Camera = () => {
  const [permission, requestPermission] = useCameraPermissions();
  const [micPermission, requestMicPermission] = useMicrophonePermissions();
  const [ready, setReady] = useState(false);
  const cameraRef = useRef<CameraView>(null);
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [videoUri, setVideoUri] = useState<string | null>(null);
  const [recording, setRecording] = useState(false);
  const [result, setResult] = useState<BarcodeScanningResult | null>(null);
  const [scanning, setScanning] = useState(false);
  const insets = useSafeAreaInsets();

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

  const startScan = () => {
    setResult(null);
    setScanning(true);
  };

  const onScan = (scan: BarcodeScanningResult) => {
    setScanning(false);
    setResult(scan);
  };

  return (
    <ThemedView style={{ flex: 1 }}>
      <CameraView
        ref={cameraRef}
        style={{ flex: 1 }}
        facing="back"
        // mode="video"
        barcodeScannerSettings={{ barcodeTypes: BARCODE_TYPES }}
        // undefined turns scanning off until Scan is pressed
        onBarcodeScanned={scanning ? onScan : undefined}
        onCameraReady={() => setReady(true)}
        onMountError={({ message }) => console.warn(message)}
      />

      {/* <Button
        title={recording ? "stop" : "record"}
        disabled={!ready}
        onPress={recording ? stopRecording : startRecording}
      /> */}

      {videoUri && <ThemedText selectable>{videoUri}</ThemedText>}

      {/* Overlay at the top: the native tab bar covers the bottom of the screen */}
      <ThemedView style={[styles.overlay, { top: insets.top + 8 }]}>
        {result ? (
          <>
            <ThemedText selectable>
              {result.type}: {result.data}
            </ThemedText>
            {/^https?:\/\//i.test(result.data) && (
              <Button
                title="Open link"
                onPress={() =>
                  Linking.openURL(result.data).catch(() =>
                    Alert.alert("Can't open this link"),
                  )
                }
              />
            )}
            <Button title="Scan again" onPress={startScan} />
          </>
        ) : (
          <Button
            title={
              !ready
                ? "Starting camera..."
                : scanning
                  ? "Scanning... tap to stop"
                  : "Scan"
            }
            disabled={!ready}
            onPress={scanning ? () => setScanning(false) : startScan}
          />
        )}
      </ThemedView>

      {/* <Button title="Take Photo" onPress={takePhoto} disabled={!ready} />
      {photoUri && (
        <Image
          source={{ uri: photoUri }}
          style={{ height: 200 }}
          contentFit="cover"
        />
      )} */}
    </ThemedView>
  );
};

export default Camera;

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    left: 12,
    right: 12,
    padding: 12,
    gap: 8,
    borderRadius: 12,
  },
});
