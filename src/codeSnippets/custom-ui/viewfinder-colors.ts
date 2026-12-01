import { BarcodeCustomUIComponent } from 'capacitor-plugin-scanbot-barcode-scanner-sdk';

// @Tag("Change the colors of the viewfinder")
async function styleViewfinder(barcodeCustomUIComponent: BarcodeCustomUIComponent): Promise<void> {
  await barcodeCustomUIComponent.configuration.setFinderConfiguration({
    viewFinderEnabled: true,
    // Colors the area around the viewfinder dark blue. The last two digits set the opacity, here 70 %.
    finderOverlayColor: '#0D1A4DB3',
    // Draws an orange outline, 4 wide (dp on Android, points on iOS).
    finderLineColor: '#FF9500FF',
    finderLineWidth: 4,
  });
}
// @EndTag("Change the colors of the viewfinder")
