# HTML to PDF Converter

This project uses Puppeteer to convert a web page to a PDF file.

## Setup

1.  Ensure you have Node.js installed.
2.  Install dependencies:
    ```bash
    npm install
    ```

## Usage

Run the script from your command line, providing the URL to convert and the desired output file name.

```bash
npm start -- --url <your-url> --output <output-filename.pdf>
```

### Options

*   `--url`, `-u`: The URL to convert to PDF. (Required)
*   `--output`, `-o`: The output PDF file name. (Required)

### Example

```bash
npm start -- --url "https://example.com" --output "example.pdf"
```

## Configuration

You can adjust the PDF output settings in `convert_to_pdf.js`, such as:
*   `format`: 'A4', 'Letter', etc.
*   `margin`: Margins for the PDF.
*   `printBackground`: Whether to print background graphics.
