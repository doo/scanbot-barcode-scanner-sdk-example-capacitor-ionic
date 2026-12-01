import { BarcodeCustomUIComponent } from 'capacitor-plugin-scanbot-barcode-scanner-sdk';

async function setViewfinderVisible(
  barcodeCustomUIComponent: BarcodeCustomUIComponent,
  visible: boolean,
) {
  await barcodeCustomUIComponent.configuration.setFinderConfiguration({
    viewFinderEnabled: visible,
  });
}
