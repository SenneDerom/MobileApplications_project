export type WebCameraResult = "granted" | "dismissed" | "blocked" | "failed";

// Asks for the camera in the browser. Do not use requestPermission of expo-camera there: it opens a
// camera to trigger the question and never closes it. Many Android phones cannot open a second
// camera, so the scanner then stays black until the page is opened again.
export async function requestWebCamera(): Promise<WebCameraResult> {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({video: {facingMode: "environment"}});
        stream.getTracks().forEach((track) => track.stop());
        return "granted";
    } catch (err: unknown) {
        console.error("Could not open the camera.", err);
        if (!(err instanceof DOMException) || err.name !== "NotAllowedError") return "failed";
        return err.message === "Permission dismissed" ? "dismissed" : "blocked";
    }
}
