import { BarcodeCustomUIComponent } from 'capacitor-plugin-scanbot-barcode-scanner-sdk';

// @Tag("Pause scanning after a result")
async function attachScannerThatPausesAfterEachResult(
  element: HTMLElement,
  showResult: (text: string) => Promise<void>,
): Promise<BarcodeCustomUIComponent> {
  const barcodeCustomUIComponent = new BarcodeCustomUIComponent();
  let isShowingResult = false;

  await barcodeCustomUIComponent.attachScannerOnElement(element, false, {
    onBarcodeScannerResult: async (barcodes) => {
      // The next result can arrive before this handler finishes. Ignores it while a result is on screen.
      if (isShowingResult || barcodes.length === 0) {
        return;
      }
      isShowingResult = true;
      // Copies the text, because the component releases the barcode items after this handler.
      const text = barcodes[0].text;

      // Stops barcode recognition. The camera preview keeps running.
      await barcodeCustomUIComponent.configuration.setGeneralConfiguration({ scanningEnabled: false });
      // Waits until the user confirms the result, for example in a dialog of your app.
      await showResult(text);
      // Resumes barcode recognition.
      await barcodeCustomUIComponent.configuration.setGeneralConfiguration({ scanningEnabled: true });
      isShowingResult = false;
    },
  });

  return barcodeCustomUIComponent;
}
// @EndTag("Pause scanning after a result")
