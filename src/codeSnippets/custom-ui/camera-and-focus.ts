import { BarcodeCustomUIComponent } from 'capacitor-plugin-scanbot-barcode-scanner-sdk';

async function configureCamera(barcodeCustomUIComponent: BarcodeCustomUIComponent) {
  await barcodeCustomUIComponent.configuration.setCameraConfiguration({
    cameraModule: 'BACK',
    cameraPreviewMode: 'FIT_IN',
    touchToFocusEnabled: true,
  });
}
