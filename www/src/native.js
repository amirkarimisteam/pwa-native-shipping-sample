// Real Capacitor plugin calls. Each one is a no-op-with-a-message on plain web,
// since this same code runs both as the installed PWA/TWA and inside the Capacitor shell.
import { Capacitor } from "@capacitor/core";
import { Camera, CameraResultType } from "@capacitor/camera";
import { Haptics, ImpactStyle } from "@capacitor/haptics";
import { NativeBiometric } from "capacitor-native-biometric";
import { PushNotifications } from "@capacitor/push-notifications";

const isNative = () => Capacitor.isNativePlatform();

export async function takeHabitPhoto() {
  if (!isNative()) return { skipped: "camera plugin only runs inside the Capacitor shell" };
  const photo = await Camera.getPhoto({ resultType: CameraResultType.Uri, quality: 80 });
  return { webPath: photo.webPath };
}

export async function hapticOnComplete() {
  if (!isNative()) return;
  await Haptics.impact({ style: ImpactStyle.Medium });
}

export async function biometricGate(reason = "ورود امن به Habit Tracker") {
  if (!isNative()) return { available: false, reason: "web build has no biometric sensor" };
  const result = await NativeBiometric.isAvailable();
  if (!result.isAvailable) return { available: false };
  await NativeBiometric.verifyIdentity({ reason });
  return { available: true, verified: true };
}

export async function registerNativePush(onToken) {
  if (!isNative()) return { skipped: "native push only runs inside the Capacitor shell" };
  const perm = await PushNotifications.requestPermissions();
  if (perm.receive !== "granted") return { granted: false };
  await PushNotifications.register();
  PushNotifications.addListener("registration", (token) => onToken(token.value));
  return { granted: true };
}
