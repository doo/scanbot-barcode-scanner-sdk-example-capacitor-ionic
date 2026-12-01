import {
  AspectRatio,
  BarcodeCustomUIComponent,
  EdgeInsets,
} from 'capacitor-plugin-scanbot-barcode-scanner-sdk';

async function useWideViewfinder(barcodeCustomUIComponent: BarcodeCustomUIComponent) {
  await barcodeCustomUIComponent.configuration.setFinderConfiguration({
    viewFinderEnabled: true,
    finderAspectRatio: new AspectRatio({ width: 3, height: 1 }),
    finderInset: new EdgeInsets({ top: 32, left: 32, bottom: 32, right: 32 }),
  });
}
