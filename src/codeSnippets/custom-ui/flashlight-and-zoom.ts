import { BarcodeCustomUIComponent } from 'capacitor-plugin-scanbot-barcode-scanner-sdk';

// @Tag("Turn the flashlight on and off")
let flashEnabled = false;

async function toggleFlashlight(barcodeCustomUIComponent: BarcodeCustomUIComponent): Promise<void> {
  // The component can't report the flashlight state, so the app keeps it.
  flashEnabled = !flashEnabled;
  await barcodeCustomUIComponent.configuration.setCameraConfiguration({ flashEnabled });
}
// @EndTag("Turn the flashlight on and off")

// @Tag("Zoom in")
async function zoomIn(barcodeCustomUIComponent: BarcodeCustomUIComponent): Promise<void> {
  await barcodeCustomUIComponent.configuration.setCameraConfiguration({
    // Limits the zoom to the range from 1x to 3x.
    cameraZoomRange: { minZoom: 1, maxZoom: 3 },
    // 0 is the lower end of the range, 1 the upper end.
    cameraZoomFactor: 0.5,
  });
}
// @EndTag("Zoom in")
