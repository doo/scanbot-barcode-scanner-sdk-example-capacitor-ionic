import { BarcodeCustomUIComponent } from 'capacitor-plugin-scanbot-barcode-scanner-sdk';

function attachScannerThatPausesAfterEachResult(
  element: HTMLElement,
  showResult: (text: string) => Promise<void>,
) {
  const barcodeCustomUIComponent = new BarcodeCustomUIComponent();
  let isShowingResult = false;

  barcodeCustomUIComponent.attachScannerOnElement(element, false, {
    onBarcodeScannerResult: async (barcodes) => {
      // The next result can arrive before this handler finishes.
      if (isShowingResult || barcodes.length === 0) {
        return;
      }
      isShowingResult = true;
      // Copy the text, because the component releases the barcode items after this handler.
      const text = barcodes[0].text;

      await barcodeCustomUIComponent.configuration.setGeneralConfiguration({
        scanningEnabled: false,
      });
      await showResult(text);
      await barcodeCustomUIComponent.configuration.setGeneralConfiguration({
        scanningEnabled: true,
      });
      isShowingResult = false;
    },
  });

  return barcodeCustomUIComponent;
}
