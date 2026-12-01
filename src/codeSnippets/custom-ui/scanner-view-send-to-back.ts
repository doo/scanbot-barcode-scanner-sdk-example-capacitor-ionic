import { BarcodeCustomUIComponent } from 'capacitor-plugin-scanbot-barcode-scanner-sdk';

async function attachScannerBehindWebView(element: HTMLElement) {
  const barcodeCustomUIComponent = new BarcodeCustomUIComponent();

  // true places the camera view behind the WebView, so HTML elements appear on top of it.
  await barcodeCustomUIComponent.attachScannerOnElement(element, true, {
    onBarcodeScannerResult: (barcodes) => {
      //Handle scanned barcodes
    },
  });

  return barcodeCustomUIComponent;
}
