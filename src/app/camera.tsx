import { CameraView, useCameraPermissions, type FlashMode } from "expo-camera";
import { Image } from "expo-image";
import { useRef, useState } from "react";
import { Button, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function FlashTorchScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [flash, setFlash] = useState<FlashMode>("off");
  const [torch, setTorch] = useState(false);
  const [ready, setReady] = useState(false);
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const cameraRef = useRef<CameraView>(null);
  const insets = useSafeAreaInsets();

  if (!permission) return null;
  if (!permission.granted) {
    return (
      <View style={{ flex: 1, justifyContent: "center", padding: 24 }}>
        <Button title="Grant camera access" onPress={requestPermission} />
      </View>
    );
  }

  const cycleFlash = () => {
    setFlash((f) => (f === "off" ? "on" : f === "on" ? "auto" : "off"));
  };

  // flash only fires during a capture, so it needs a shutter button
  const takePhoto = async () => {
    const photo = await cameraRef.current?.takePictureAsync();
    if (photo?.uri) setPhotoUri(photo.uri);
  };

  return (
    <View style={{ flex: 1 }}>
      <CameraView
        ref={cameraRef}
        style={{ flex: 1 }}
        facing="back"
        flash={flash}
        enableTorch={torch}
        onCameraReady={() => setReady(true)}
      />
      {/* top overlay: the native tab bar covers the bottom of the screen */}
      <View style={{ position: "absolute", top: insets.top + 8, left: 12, right: 12, gap: 8 }}>
        <Button title={`Flash: ${flash}`} onPress={cycleFlash} />
        <Button
          title={`Torch: ${torch ? "On" : "Off"}`}
          onPress={() => setTorch((t) => !t)}
        />
        <Button title="Take Photo" onPress={takePhoto} disabled={!ready} />
        {photoUri && <Image source={{ uri: photoUri }} style={{ height: 150 }} contentFit="cover" />}
      </View>
    </View>
  );
}
