import { BarcodeCustomUIComponent } from 'capacitor-plugin-scanbot-barcode-scanner-sdk';

let flashEnabled = false;

async function toggleFlashlight(barcodeCustomUIComponent: BarcodeCustomUIComponent) {
  // The component can't report the flashlight state, so the app keeps it.
  flashEnabled = !flashEnabled;
  await barcodeCustomUIComponent.configuration.setCameraConfiguration({ flashEnabled });
}
