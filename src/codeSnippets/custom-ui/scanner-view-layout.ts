import { BarcodeCustomUIComponent } from 'capacitor-plugin-scanbot-barcode-scanner-sdk';

// @Tag("Keep the camera view on its element")
async function attachScannerToElement(element: HTMLElement): Promise<() => Promise<void>> {
  const barcodeCustomUIComponent = new BarcodeCustomUIComponent();

  // Reads the position and size of the element once and places the camera view there.
  await barcodeCustomUIComponent.attachScannerOnElement(element, false, {
    onBarcodeScannerResult: (barcodes) => {
      // Handle the scanned barcodes
    },
  });

  // The camera view doesn't follow the element by itself. Moves it each time the element changes its size.
  const resizeObserver = new ResizeObserver(() => {
    barcodeCustomUIComponent.updateScannerViewFrameFromElement(element, false);
  });
  resizeObserver.observe(element);

  // Call the returned function to remove the camera view.
  return async () => {
    resizeObserver.disconnect();
    await barcodeCustomUIComponent.detachScannerView();
  };
}
// @EndTag("Keep the camera view on its element")
