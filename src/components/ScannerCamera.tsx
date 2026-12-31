import {StyleSheet} from "react-native";
import {CameraView, type BarcodeScanningResult} from "expo-camera";

type ScannerCameraProps = {
    torchOn: boolean;
    // Pass undefined to pause scanning.
    onScan?: (code: string) => void;
    onError: () => void;
}

export function ScannerCamera({torchOn, onScan, onError}: ScannerCameraProps) {
    return (
        <CameraView
            style={StyleSheet.absoluteFill}
            facing="back"
            enableTorch={torchOn}
            onMountError={onError}
            barcodeScannerSettings={{barcodeTypes: ["qr"]}}
            onBarcodeScanned={onScan !== undefined ? (result: BarcodeScanningResult) => onScan(result.data) : undefined}
        />
    );
}
