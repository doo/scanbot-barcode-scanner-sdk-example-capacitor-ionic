// @Tag("Change the shape of the viewfinder")
import {
  AspectRatio,
  BarcodeCustomUIComponent,
  EdgeInsets,
} from 'capacitor-plugin-scanbot-barcode-scanner-sdk';

async function useWideViewfinder(barcodeCustomUIComponent: BarcodeCustomUIComponent): Promise<void> {
  await barcodeCustomUIComponent.configuration.setFinderConfiguration({
    viewFinderEnabled: true,
    // Makes the viewfinder three times as wide as it's high.
    finderAspectRatio: new AspectRatio({ width: 3, height: 1 }),
    // Keeps at least 32 between the viewfinder and each edge of the camera view (dp on Android, points on iOS).
    finderInset: new EdgeInsets({ top: 32, left: 32, bottom: 32, right: 32 }),
  });
}
// @EndTag("Change the shape of the viewfinder")
