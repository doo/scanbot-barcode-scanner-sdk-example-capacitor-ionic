import { BarcodeCustomUIComponent } from 'capacitor-plugin-scanbot-barcode-scanner-sdk';

// @Tag("Turn the viewfinder on and off")
async function setViewfinderVisible(
  barcodeCustomUIComponent: BarcodeCustomUIComponent,
  visible: boolean,
): Promise<void> {
  // true displays the viewfinder, false hides it. The other viewfinder settings stay as they are.
  await barcodeCustomUIComponent.configuration.setFinderConfiguration({
    viewFinderEnabled: visible,
  });
}
// @EndTag("Turn the viewfinder on and off")
