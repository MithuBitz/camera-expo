import { CameraType, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';

export function useCamera() {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraType>('back');

  const toggleFacing = () => setFacing((f) => (f === 'back' ? 'front' : 'back'));

  return { permission, requestPermission, facing, toggleFacing };
}
