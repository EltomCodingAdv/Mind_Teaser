import asyncio
from playwright.async_api import async_playwright
import os

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()

        # Listen for console events and print them
        page.on("console", lambda msg: print(f"Browser Console: {msg.text()}"))

        # Navigate to the home page
        home_page_path = f"file://{os.path.abspath('index.html')}"
        print(f"Navigating to: {home_page_path}")
        await page.goto(home_page_path)
        await page.screenshot(path="jules-scratch/verification/01_home_page.png")

        # Click the button to go to the love page
        await page.click('a.love-button')

        try:
            # Wait for the first floating word to appear and be visible
            print("Waiting for a '.floating-word' to become visible...")
            await page.wait_for_selector('.floating-word', state='visible', timeout=5000)
            print("Floating word found. Taking screenshot.")
        except Exception as e:
            print(f"Error waiting for selector: {e}")
            # Even if it fails, take a screenshot for debugging
            print("Selector not found, taking a screenshot anyway for debugging.")

        await page.screenshot(path="jules-scratch/verification/02_love_page.png")

        # Click to trigger the explosion
        await page.click('body')
        await page.wait_for_timeout(500) # wait for animation
        await page.screenshot(path="jules-scratch/verification/03_explosion.png")

        await browser.close()

asyncio.run(main())