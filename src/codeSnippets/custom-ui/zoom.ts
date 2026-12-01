import { BarcodeCustomUIComponent } from 'capacitor-plugin-scanbot-barcode-scanner-sdk';

async function zoomIn(barcodeCustomUIComponent: BarcodeCustomUIComponent) {
  await barcodeCustomUIComponent.configuration.setCameraConfiguration({
    cameraZoomRange: { minZoom: 1, maxZoom: 3 },
    cameraZoomFactor: 0.5,
  });
}
