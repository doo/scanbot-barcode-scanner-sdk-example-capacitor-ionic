import { BarcodeCustomUIComponent } from 'capacitor-plugin-scanbot-barcode-scanner-sdk';

// @Tag("Choose the camera and the focus behavior")
async function configureCamera(barcodeCustomUIComponent: BarcodeCustomUIComponent): Promise<void> {
  await barcodeCustomUIComponent.configuration.setCameraConfiguration({
    // 'BACK' (default), 'FRONT', or 'BACK_WIDEST'. Android uses the back camera for 'BACK_WIDEST'.
    cameraModule: 'BACK',
    // 'FILL_IN' (default) crops the camera image to fill the camera view. 'FIT_IN' displays the whole image.
    cameraPreviewMode: 'FIT_IN',
    // Lets the user tap the camera view to focus. Off by default on Android, on by default on iOS.
    // Taps reach the camera view only when it lies in front of the WebView.
    touchToFocusEnabled: true,
  });
}
// @EndTag("Choose the camera and the focus behavior")
