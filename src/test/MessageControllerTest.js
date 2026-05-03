import puppeteer from 'puppeteer';
import assert from 'node:assert';

const port = 8080;

// abrir el navegador
// headless: false -> para que se pueda ver el navegador
// slowMo: 50ms -> para que se pueda ver lo que hace el navegador
const browser = await puppeteer.launch({ headless: false, slowMo: 50 });
const page = await browser.newPage();

// acceder a la página
page.goto("http://localhost:" + port + "/");

const newTitle = "MessageTitle";
const newBody = "MessageBody";

// rellenar el formulario
await page.locator("#title-input").fill(newTitle);
await page.locator("#body-input").fill(newBody);

// hacer click en el botón submit
await page.locator("#submit").click();

// obtener el título y el cuerpo del mensaje
const titleElement = await page.locator("#title").waitHandle()
const title = await titleElement.evaluate(e => e.textContent);
const bodyElement = await page.locator("#body").waitHandle()
const body = await bodyElement.evaluate(e => e.textContent);

// verificar que el título y el cuerpo son correctos
assert.strictEqual(title, newTitle);
assert.strictEqual(body, newBody);

console.log("Test passed");

// cerrar el navegador
await browser.close();
