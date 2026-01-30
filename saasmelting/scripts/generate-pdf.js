import { chromium } from 'playwright';

const PORT = process.env.PORT || 5173;
const URL = `http://localhost:${PORT}/`;
const OUTPUT = process.env.OUTPUT || 'ReportAId_PLTV_Whitepaper.pdf';

async function generatePDF() {
  console.log(`Connecting to ${URL}...`);

  const browser = await chromium.launch();
  const page = await browser.newPage();

  try {
    await page.goto(URL, { waitUntil: 'networkidle' });
    console.log('Page loaded, generating PDF...');

    await page.pdf({
      path: OUTPUT,
      format: 'A4',
      printBackground: true,
      margin: {
        top: '2cm',
        bottom: '2cm',
        left: '2.5cm',
        right: '2.5cm'
      }
    });

    console.log(`PDF saved to: ${OUTPUT}`);
  } catch (error) {
    console.error('Error generating PDF:', error.message);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

generatePDF();
