import { resolve } from "path";
import puppeteer from "puppeteer";
const fs = require("fs");

export default async function createPdf(req, res) {
  // const token = req.query.token;

  const { objectString } = req.query;

  const browser = await puppeteer.launch({
devtools:true
  });

  const page = await browser.newPage();

  // await page.setExtraHTTPHeaders({
  //   Authorization: token,
  // });

  console.log("pdf is loading");
  // const html = fs.readFileSync('public/Pdf.html', 'utf8');

  // await page.setContent(html);

  // const element = await page.$('#Pdf');

  try {
    // await page.goto(
    //   `${
    //     process.env.NEXT_PUBLIC_LOCAL_URL_WITH_AUTH
    //   }/PreliminaryquotePdf?token=${encodeURIComponent(token)}`
    // );

    await page.goto(
      `${process.env.NEXT_PUBLIC_LOCAL_URL_WITH_AUTH}/novated-lease-calculator/preliminary-quote-pdf?objectString=${objectString}`
    );

    // await page.waitForFunction(
    //   'document.querySelector("#fetch").getAttribute("data-fetch-complete") === "true"'
    // );

    await new Promise((resolve) => setTimeout(resolve, 50));

    const pdf = await page.pdf({ format: "A4", printBackground: true });

    res.setHeader("Content-Type", "application/pdf");

    res.setHeader("Content-Disposition", "attachment; filename=file.pdf");

    res.send(pdf);

    console.log("PDF successful");
  } catch (e) {
    console.log("PDF failed");
  } finally {
    await page.close();
    await browser.close();
  }
}

// if (element) {
//   const screenshot = await element.screenshot({ format: 'png' });
//   const pdf = await element.pdf({format:'A4' , printBackground: true})

//   res.setHeader('Content-Type', 'image/png');
//   res.setHeader('Content-Length', screenshot.length);
//   res.send(screenshot);
// } else {
//   res.status(404).send('Component not found');
// }
