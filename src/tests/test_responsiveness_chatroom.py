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

DEVICES = {
    "desktop": {"width": 1280, "height": 800},
    "tablet": {"width": 768, "height": 1024},
    "mobile": {"width": 375, "height": 667}
}

def test_chatroom_responsive_layout(device_name):
    device = DEVICES[device_name]

    mobile_emulation = {
        "deviceMetrics": {
            "width": device["width"],
            "height": device["height"],
            "pixelRatio": 2.0
        },
        "userAgent": "Mozilla/5.0 (Linux; Android 9; Mobile)"
    }

    options = webdriver.ChromeOptions()
    options.add_experimental_option("mobileEmulation", mobile_emulation)

    driver = webdriver.Chrome(service=ChromeService(ChromeDriverManager().install()), options=options)

    try:
        # Step 1: Login
        driver.get("http://54.206.156.195/frontend/login")
        WebDriverWait(driver, 10).until(
            EC.presence_of_element_located((By.CSS_SELECTOR, "input[placeholder='Username']"))
        )
        driver.find_element(By.CSS_SELECTOR, "input[placeholder='Username']").send_keys("sithu")
        driver.find_element(By.CSS_SELECTOR, "input[placeholder='Password']").send_keys("111111")
        driver.find_element(By.CSS_SELECTOR, "button[type='submit']").click()

        # Step 2: Wait for redirection to /chat
        WebDriverWait(driver, 10).until(EC.url_contains("/chat"))

        # Step 3: Navigate to a specific chatroom
        driver.get("http://54.206.156.195/frontend/chat/cc26f2f9-f0e3-41e5-b853-d341067a4112")
        WebDriverWait(driver, 10).until(
            EC.presence_of_element_located((By.CSS_SELECTOR, "input[placeholder='Type your message']"))
        )
        print(f"✅ Chatroom loaded and responsive on {device_name} view")
        time.sleep(2)  # Allow visual confirmation if watching

    except Exception as e:
        print(f"❌ Chatroom layout failed on {device_name}: {e}")
        driver.save_screenshot(f"chatroom_{device_name}_fail.png")
    finally:
        driver.quit()

if __name__ == "__main__":
    for device in ["desktop", "tablet", "mobile"]:
        test_chatroom_responsive_layout(device)
