// @Tag("Match the viewfinder to the barcode type")
import {
  AspectRatio,
  BarcodeCustomUIComponent,
  BarcodeFormatCommonConfiguration,
  BarcodeFormats,
  BarcodeScannerConfiguration,
} from 'capacitor-plugin-scanbot-barcode-scanner-sdk';

async function scanBarcodeType(
  barcodeCustomUIComponent: BarcodeCustomUIComponent,
  oneD: boolean,
): Promise<void> {
  // Wide and flat for 1D barcodes, square for 2D barcodes.
  await barcodeCustomUIComponent.configuration.setFinderConfiguration({
    viewFinderEnabled: true,
    finderAspectRatio: oneD
      ? new AspectRatio({ width: 3, height: 1 })
      : new AspectRatio({ width: 1, height: 1 }),
  });

  // Accepts only the matching formats. The new scanner configuration replaces the previous one.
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
// @EndTag("Match the viewfinder to the barcode type")
