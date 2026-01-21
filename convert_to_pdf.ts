import puppeteer from 'puppeteer';
import path from 'path';
import yargs from 'yargs/yargs';
import { hideBin } from 'yargs/helpers';

interface Arguments {
  url: string;
  output: string;
}

(async () => {
  const argv = yargs(hideBin(process.argv))
    .option('url', {
      alias: 'u',
      description: 'The URL to convert to PDF',
      type: 'string',
      demandOption: true
    })
    .option('output', {
      alias: 'o',
      description: 'The output PDF file name',
      type: 'string',
      demandOption: true
    })
    .help()
    .alias('help', 'h')
    .argv as Arguments;

  // --- Configuration ---
  const targetURL: string = argv.url;
  const outputFilename: string = argv.output;
  const outputPath: string = path.resolve(__dirname, outputFilename);

  try {
    console.log(`Launching browser to capture: ${targetURL}...`);
    
    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    // 1. Navigate to the URL
    // 'networkidle0' waits until there are no more than 0 network connections for 500ms
    await page.goto(targetURL, { 
      waitUntil: 'networkidle0',
      timeout: 30000 // 30 seconds timeout
    });

    // 2. Ensure web fonts (Font Awesome) are fully loaded before printing
    await page.evaluateHandle('document.fonts.ready');

    // 3. Generate PDF
    await page.pdf({
      path: outputPath,
      format: 'A4',
      printBackground: true, 
      margin: {
        top: '10mm',
        right: '10mm',
        bottom: '10mm',
        left: '10mm'
      }
    });

    console.log(`PDF created successfully at: ${outputPath}`);

    await browser.close();
  } catch (error) {
    console.error('An error occurred during PDF generation:', error);
    process.exit(1);
  }
})();
