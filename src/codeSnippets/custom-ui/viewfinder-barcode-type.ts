import {
  AspectRatio,
  BarcodeCustomUIComponent,
  BarcodeFormatCommonConfiguration,
  BarcodeFormats,
  BarcodeScannerConfiguration,
} from 'capacitor-plugin-scanbot-barcode-scanner-sdk';

async function scanBarcodeType(barcodeCustomUIComponent: BarcodeCustomUIComponent, oneD: boolean) {
  await barcodeCustomUIComponent.configuration.setFinderConfiguration({
    viewFinderEnabled: true,
    finderAspectRatio: oneD
      ? new AspectRatio({ width: 3, height: 1 })
      : new AspectRatio({ width: 1, height: 1 }),
  });

  await barcodeCustomUIComponent.configuration.setScannerConfiguration(
    new BarcodeScannerConfiguration({
      barcodeFormatConfigurations: [
        new BarcodeFormatCommonConfiguration({
          formats: oneD ? BarcodeFormats.oned : BarcodeFormats.twod,
        }),
      ],
    }),
  );
}
