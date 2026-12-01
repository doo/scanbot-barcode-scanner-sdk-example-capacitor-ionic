import { BarcodeCustomUIComponent } from 'capacitor-plugin-scanbot-barcode-scanner-sdk';

async function styleViewfinder(barcodeCustomUIComponent: BarcodeCustomUIComponent) {
  await barcodeCustomUIComponent.configuration.setFinderConfiguration({
    viewFinderEnabled: true,
    finderOverlayColor: '#0D1A4DB3',
    finderLineColor: '#FF9500FF',
    finderLineWidth: 4,
  });
}
