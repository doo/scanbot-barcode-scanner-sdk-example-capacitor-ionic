import { BarcodeCustomUIComponent } from 'capacitor-plugin-scanbot-barcode-scanner-sdk';

// @Tag("Attach the scanner behind the WebView")
async function attachScannerBehindWebView(element: HTMLElement): Promise<BarcodeCustomUIComponent> {
  const barcodeCustomUIComponent = new BarcodeCustomUIComponent();

  // true places the camera view behind the WebView. The HTML elements inside `element`
  // appear on top of the camera image and receive all taps.
  await barcodeCustomUIComponent.attachScannerOnElement(element, true, {
    onBarcodeScannerResult: (barcodes) => {
      // Handle the scanned barcodes
    },
  });

  return barcodeCustomUIComponent;
}

async function updateScannerBehindWebView(
  barcodeCustomUIComponent: BarcodeCustomUIComponent,
  element: HTMLElement,
): Promise<void> {
  // Passes true again. On iOS, a frame update without it makes the WebView opaque again.
  await barcodeCustomUIComponent.updateScannerViewFrameFromElement(element, true);
}
// @EndTag("Attach the scanner behind the WebView")
