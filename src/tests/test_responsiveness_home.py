# Author 
# Name: Jayasinghege Don Madhusha Sithumini Jayasinghe 
# Student ID: 22466972


from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service as ChromeService
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from webdriver_manager.chrome import ChromeDriverManager
import time

# Define device emulation presets
DEVICES = {
    "desktop": {"width": 1280, "height": 800},
    "tablet": {"width": 768, "height": 1024},
    "mobile": {"width": 375, "height": 667}  # iPhone 8 size
}

def test_responsive_layout(device_name):
    device = DEVICES[device_name]

    mobile_emulation = {
        "deviceMetrics": {
            "width": device["width"],
            "height": device["height"],
            "pixelRatio": 2.0
        },
        "userAgent": "Mozilla/5.0 (Linux; Android 9; Mobile)"
    }

    chrome_options = webdriver.ChromeOptions()
    chrome_options.add_experimental_option("mobileEmulation", mobile_emulation)

    driver = webdriver.Chrome(service=ChromeService(ChromeDriverManager().install()), options=chrome_options)
    try:
        driver.get("http://54.206.156.195/frontend/home")
        WebDriverWait(driver, 10).until(
            EC.presence_of_element_located((By.TAG_NAME, "h1"))
        )
        time.sleep(2)  # allow rendering
        print(f"✅ Layout loaded properly on {device_name} view")
    except Exception as e:
        print(f"❌ Layout test failed on {device_name} view: {e}")
    finally:
        driver.quit()

if __name__ == "__main__":
    for device in ["desktop", "tablet", "mobile"]:
        test_responsive_layout(device)
