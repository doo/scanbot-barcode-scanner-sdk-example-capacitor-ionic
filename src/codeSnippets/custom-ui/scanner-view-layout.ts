import { BarcodeCustomUIComponent } from 'capacitor-plugin-scanbot-barcode-scanner-sdk';

async function attachScannerToElement(element: HTMLElement) {
  const barcodeCustomUIComponent = new BarcodeCustomUIComponent();

  await barcodeCustomUIComponent.attachScannerOnElement(element, false, {
    onBarcodeScannerResult: (barcodes) => {
      //Handle scanned barcodes
    },
  });

  // The camera view doesn't follow the element by itself.
  const resizeObserver = new ResizeObserver(() => {
    barcodeCustomUIComponent.updateScannerViewFrameFromElement(element, false);
  });
  resizeObserver.observe(element);

  return async () => {
    resizeObserver.disconnect();
    await barcodeCustomUIComponent.detachScannerView();
  };
}
