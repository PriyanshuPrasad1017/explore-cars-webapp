from playwright.sync_api import sync_playwright, expect
import os

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        print("Navigating to Home Page...")
        page.goto("http://localhost:5173/")
        expect(page.get_by_text("Find Your Dream Car")).to_be_visible()
        page.screenshot(path="verification/1_home_page.png")
        print("Home page verified.")

        print("Searching for 'Tata'...")
        page.fill("input[placeholder*='Search by brand']", "Tata")
        page.click("button:has-text('Find Cars')")

        print("Verifying Listing Page...")
        expect(page.get_by_text("Find the Right Car")).to_be_visible()
        # Wait for search results
        page.wait_for_timeout(1000)
        expect(page.get_by_text("Tata Nexon")).to_be_visible()
        page.screenshot(path="verification/2_listing_page.png")
        print("Listing page verified.")

        print("Navigating to Detail Page...")
        # Find the View Details link for Tata Nexon
        # Assuming only one Tata Nexon card is present or clicking the first one
        page.click("text=View Details")

        print("Verifying Detail Page...")
        expect(page.get_by_text("Key Specifications")).to_be_visible()
        expect(page.get_by_text("Get On-Road Price")).to_be_visible()
        page.screenshot(path="verification/3_detail_page.png")
        print("Detail page verified.")

        print("Filling Lead Form...")
        page.fill("input[name='name']", "Test User")
        page.fill("input[name='phone']", "9876543210")
        page.fill("input[name='city']", "Mumbai")
        page.click("button:has-text('Check On-Road Price')")

        print("Verifying Success...")
        expect(page.get_by_text("Success!")).to_be_visible()
        page.screenshot(path="verification/4_form_success.png")
        print("Form submission verified.")

        browser.close()

if __name__ == "__main__":
    run()
