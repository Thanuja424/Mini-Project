import { test, expect,BrowserContext,Page } from '@playwright/test';

test.describe('Alert Handling', () => {
  let context: BrowserContext;
  let page: Page;
  test.beforeAll(async ({browser}) => {
    context = await browser.newContext(
      {
        recordVideo:{
          dir:'videos/',
          size:{width:1920,height:1080}
        }
      }
    );
    page = await context.newPage();
  });
 
  test.afterAll(async () => {
    await context.close();
  });
 
test('Page Loading', async ({})=>{
    //const context=await browser.newContext();
   // const page=await context.newPage();
    // Create date folder for screenshots
    const currentDate = new Date().toISOString().split('T')[0];
    const screenshotDir = `screenshots/${currentDate}`;
    await page.goto("https://rediff.com");
    await page.screenshot({ path: `${screenshotDir}/home-${Date.now()}.png` });
    //Click on “Sign in” link.
    await page.locator(".signin").click();
    // Keep all the fields empty 
    await page.locator("#login1").fill("");
    await page.locator("//input[@id='password']").fill("");
    //Click on Sign In button 
    await page.locator("//input[@id='login1']").click();
     await page.screenshot({ path: `${screenshotDir}/login-${Date.now()}.png` });
    
   //Fetch the text of Alert and Verify whether correct alert is displayed.
    page.once('dialog',async dialog=>{     
        expect(dialog.type()).toBe('alert');
        expect(dialog.message()).toContain('Please enter a valid user name');
        await dialog.accept();
    })
 
 //Click on Next button 
    await page.locator('.signin-btn').click();
    //Click on Forgot password link
    await page.locator(".forgot-link a").click();
    //without filling details 
    await page.locator(".email-input").fill("");

   
    //Fetch the text of Alert and Verify whether correct alert is displayed 
    page.once('dialog',async dialog=>{
        expect(dialog.type()).toBe('alert');
        expect(dialog.message()).toContain('Please enter your email ID');
        await dialog.accept();
    })
    await page.goBack();
    const newPagePromise= context.waitForEvent('page');
    // Click on “Privacy Policy” link 
    await page.getByText("Privacy Policy").click();
 
  // Now await the new page that was triggered by the click
  const newPage = await newPagePromise;
 
  // Wait until the new page is fully loaded
  await newPage.waitForLoadState();
  await page.screenshot({ path: `${screenshotDir}/policy-${Date.now()}.png` });
 
  // Verify whether respective page is displayed in new tab
  expect(newPage.url()).toContain("policy");
    //await page.close();
    //await browser.close();
})
});
 
