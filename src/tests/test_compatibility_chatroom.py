# Author 
# Name: Jayasinghege Don Madhusha Sithumini Jayasinghe 
# Student ID: 22466972

from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.chrome.service import Service as ChromeService
from selenium.webdriver.firefox.service import Service as FirefoxService
from webdriver_manager.chrome import ChromeDriverManager
from webdriver_manager.firefox import GeckoDriverManager
import platform

def get_driver(browser):
    if browser == "chrome":
        return webdriver.Chrome(service=ChromeService(ChromeDriverManager().install()))
    elif browser == "firefox":
        return webdriver.Firefox(service=FirefoxService(GeckoDriverManager().install()))
    elif browser == "safari":
        if platform.system() != "Darwin":
            raise EnvironmentError("Safari testing is only supported on macOS.")
        return webdriver.Safari()
    else:
        raise ValueError("Unsupported browser")

def test_homepage_compatibility(browser):
    try:
        driver = get_driver(browser)
        driver.get("http://54.206.156.195/frontend/home")

        WebDriverWait(driver, 10).until(
            EC.presence_of_element_located((By.XPATH, "//h1[contains(text(), 'Welcome')]"))
        )
        print(f"✅ Home page loaded successfully on {browser}")
    except Exception as e:
        print(f"❌ Home page failed on {browser}: {e}")
    finally:
        driver.quit()

if __name__ == "__main__":
    for browser in ["chrome", "firefox", "safari"]:
        test_homepage_compatibility(browser)

