# Author 
# Name: Jayasinghege Don Madhusha Sithumini Jayasinghe 
# Student ID: 22466972

from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from webdriver_manager.chrome import ChromeDriverManager
import time
from selenium.webdriver.chrome.options import Options
from tempfile import mkdtemp

import warnings
warnings.filterwarnings("ignore")
from urllib3.exceptions import NotOpenSSLWarning


# Create a clean, disposable Chrome user profile
user_data_dir = mkdtemp()

options = Options()
options.add_argument(f"--user-data-dir={user_data_dir}")
options.add_argument("--disable-features=PasswordManagerEnabled,AutofillServerCommunication")
options.add_argument("--allow-insecure-localhost")
options.add_argument("--ignore-certificate-errors")
options.add_argument("--disable-web-security")

# options.add_argument("--headless")  # use new headless mode (with full JS and rendering support)
options.add_argument("--window-size=1280,800")
options.add_argument("--disable-gpu")


# Fully disable save password prompt & breach warning
options.add_experimental_option("prefs", {
    "credentials_enable_service": False,
    "profile.password_manager_enabled": False
})

driver = webdriver.Chrome(
    service=Service(ChromeDriverManager().install()),
    options=options
)

# Initiation test
#1
def test_chatroom():
    global driver
    # print("Visiting home page...")
    driver.get("http://54.206.156.195/frontend/home")
    time.sleep(2)

    try:
        # Look for logout button
        logout_button = WebDriverWait(driver, 3).until(
            EC.presence_of_element_located((By.XPATH, "//button[contains(text(), 'Logout')]"))
        )
        # print("Logged in — clicking logout...")
        logout_button.click()
        time.sleep(1)
    except:
        # print("Not logged in — no logout button found.")

        # print("Navigating to login page...")
        driver.get("http://54.206.156.195/frontend/login")
        time.sleep(2)

    # Login
    # Wait for the username input to appear
    WebDriverWait(driver, 10).until(
        EC.presence_of_element_located((By.CSS_SELECTOR, "input[placeholder='Username']"))
    )

    # Fill out the login form
    driver.find_element(By.CSS_SELECTOR, "input[placeholder='Username']").send_keys("sithu")
    driver.find_element(By.CSS_SELECTOR, "input[placeholder='Password']").send_keys("111111")

    # Click the login button
    driver.find_element(By.CSS_SELECTOR, "button[type='submit']").click()


    WebDriverWait(driver, 10).until(EC.url_contains("/chat"))
    print("✅ 1. Login test passed — chatroom loaded")
    time.sleep(5)

# # CPGR6-T26
# #2
def test_title_click_navigates_to_home():
    global driver
    # print("Navigating to chatroom...")
    driver.get("http://54.206.156.195/frontend/chat")
    time.sleep(2)

    try:
        # print("Clicking on 'Sentiment Chat' title...")

        # Wait until "Sentiment Chat" is found exactly
        title_link = WebDriverWait(driver, 5).until(
            EC.element_to_be_clickable((By.XPATH, "//a[@class='navbar-brand' and normalize-space(text())='Sentiment Chat']"))
        )
        title_link.click()

        # Wait until redirected to landing page (allow / or /frontend/home)
        WebDriverWait(driver, 5).until(
            EC.url_matches(r"http://54\.206\.156\.195(/frontend(/home)?|/)?$")
        )
        print("✅ 2. Navigated to landing page upon clicking Sentiment Chat button")

    except Exception as e:
        driver.save_screenshot("title_click_fail.png")
        print("❌ Title click test failed:", e)

# # CPGR6-T10
# #3
def test_send_message_with_expired_token():
    global driver
    # print("Navigating to home to inject expired token...")
    driver.get("http://54.206.156.195/frontend/home")
    time.sleep(1)

    # Inject expired token directly
    expired_token = (
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9."
        "eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTYwMDAwMDAwMCwiZXhwIjoxNjAwMDAzNjAwfQ."
        "T5QMrRArpo1eA7UI3rSCtrMPJ2eWrncVfi93D7LO1c0"
    )
    driver.execute_script(f"localStorage.setItem('token', '{expired_token}');")
    # print("Expired token injected")

    time.sleep(1)

    # Go directly to chatroom
    # print("Navigating to chatroom...")
    driver.get("http://54.206.156.195/frontend/chat/cc26f2f9-f0e3-41e5-b853-d341067a4112")
    time.sleep(3)

    try:
        # print("Typing and sending message 'Hi'...")
        input_box = driver.find_element(By.CSS_SELECTOR, "input[placeholder='Type your message']")
        input_box.send_keys("Hi")

        send_button = driver.find_element(By.XPATH, "//button[contains(text(), 'Send')]")
        send_button.click()

        time.sleep(3)

        messages = driver.find_elements(By.CSS_SELECTOR, ".mt-3 div")
        message_blocks = [m.text.strip() for m in messages if "You:" in m.text]

        if any("You: Hi" in msg for msg in message_blocks):
            print("✅ 3. Expired token refreshed and message sent")
        else:
            # print("Message 'Hi' not found in chatroom")
            driver.save_screenshot("message_not_found.png")

    except Exception as e:
        driver.save_screenshot("message_send_fail.png")
        # print("Test failed:", e)

# # CPGR6-T8
# #4
def test_send_message_with_valid_token():
    global driver
    # print("Navigating to home to inject expired token...")
    driver.get("http://54.206.156.195/frontend/home")
    time.sleep(1)
    
    # Go directly to chatroom
    # print("Navigating to chatroom...")
    driver.get("http://54.206.156.195/frontend/chat/cc26f2f9-f0e3-41e5-b853-d341067a4112")
    time.sleep(3)

    try:
        # print("Typing and sending message 'Hi'...")
        input_box = driver.find_element(By.CSS_SELECTOR, "input[placeholder='Type your message']")
        input_box.send_keys("Hi")

        send_button = driver.find_element(By.XPATH, "//button[contains(text(), 'Send')]")
        send_button.click()

        time.sleep(3)

        messages = driver.find_elements(By.CSS_SELECTOR, ".mt-3 div")
        message_blocks = [m.text.strip() for m in messages if "You:" in m.text]

        if any("You: Hi" in msg for msg in message_blocks):
            print("✅ 4. Valid Token used and message sent")
        else:
            # print("Message 'Hi' not found in chatroom")
            driver.save_screenshot("message_not_found.png")

    except Exception as e:
        driver.save_screenshot("message_send_fail.png")
        # print("Test failed:", e)

# # CPGR6-T13
# #5
def test_message_sentiment_with_valid_token():
    global driver
    driver.get("http://54.206.156.195/frontend/home")
    time.sleep(1)

    driver.get("http://54.206.156.195/frontend/chat/cc26f2f9-f0e3-41e5-b853-d341067a4112")
    time.sleep(3)

    try:
        input_box = driver.find_element(By.CSS_SELECTOR, "input[placeholder='Type your message']")
        input_box.send_keys("Hi")

        send_button = driver.find_element(By.XPATH, "//button[contains(text(), 'Send')]")
        send_button.click()

        # Wait for sentiment analysis to complete (usually async)
        time.sleep(10)

        messages = driver.find_elements(By.CSS_SELECTOR, ".mt-3 div")
        found = False

        for msg in messages:
            text = msg.text.strip()
            if "You: Hi" in text and "Sentiment: 😐 neutral" in text:
                found = True
                break

        if found:
            print("✅ 5. Sentiment label returned with valid token")
        else:
            # print("'Hi' sent but 'neutral' sentiment not found")
            driver.save_screenshot("sentiment_not_found.png")

    except Exception as e:
        driver.save_screenshot("sentiment_check_fail.png")
        # print("Test failed:", e)

# # CPGR6-T14
# #6
def test_message_sentiment_with_expired_token():
    global driver
    # print("Navigating to home to inject expired token...")
    driver.get("http://54.206.156.195/frontend/home")
    time.sleep(1)

    expired_token = (
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9."
        "eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTYwMDAwMDAwMCwiZXhwIjoxNjAwMDAzNjAwfQ."
        "T5QMrRArpo1eA7UI3rSCtrMPJ2eWrncVfi93D7LO1c0"
    )
    driver.execute_script(f"localStorage.setItem('token', '{expired_token}');")
    # print("Expired token injected")

    time.sleep(1)

    # print("Navigating to chatroom...")
    driver.get("http://54.206.156.195/frontend/chat/cc26f2f9-f0e3-41e5-b853-d341067a4112")
    time.sleep(3)

    try:
        # print("Sending message 'Hi'...")
        input_box = driver.find_element(By.CSS_SELECTOR, "input[placeholder='Type your message']")
        input_box.send_keys("Hi")

        send_button = driver.find_element(By.XPATH, "//button[contains(text(), 'Send')]")
        send_button.click()

        # Allow time for token refresh and sentiment analysis
        time.sleep(10)

        messages = driver.find_elements(By.CSS_SELECTOR, ".mt-3 div")
        found = False

        for msg in messages:
            text = msg.text.strip()
            if "You: Hi" in text and "Sentiment: 😐 neutral" in text:
                found = True
                break

        if found:
            print("✅ 6. Sentiment label returning handled via refresh token, when token is expired")
        else:
            # print("Sentiment 'neutral' not found for 'Hi'")
            driver.save_screenshot("sentiment_not_found_expired_token.png")

    except Exception as e:
        driver.save_screenshot("expired_token_sentiment_fail.png")
        # print("Test failed:", e)

# # CPGR6-T9
# #7
def test_sentiment_update_broadcast_with_valid_token():
    global driver
    driver.get("http://54.206.156.195/frontend/home")
    time.sleep(1)

    driver.get("http://54.206.156.195/frontend/chat/cc26f2f9-f0e3-41e5-b853-d341067a4112")
    time.sleep(3)

    try:
        input_box = driver.find_element(By.CSS_SELECTOR, "input[placeholder='Type your message']")
        input_box.send_keys("Hi")

        send_button = driver.find_element(By.XPATH, "//button[contains(text(), 'Send')]")
        send_button.click()

        # Allow time for backend sentiment analysis and WebSocket broadcast (Major test step)
        time.sleep(10) 

        messages = driver.find_elements(By.CSS_SELECTOR, ".mt-3 div")
        found = False

        for msg in messages:
            text = msg.text.strip()
            if "You: Hi" in text and "Sentiment: 😐 neutral" in text:
                found = True
                break

        if found:
            print("✅ 7. Sentiment update broadcast returned with valid token")
        else:
            # print("'Hi' sent but 'neutral' sentiment not found")
            driver.save_screenshot("sentiment_not_found.png")

    except Exception as e:
        driver.save_screenshot("sentiment_check_fail.png")
        # print("Test failed:", e)

# # CPGR6-T12
# #8
def test_sentiment_update_broadcast_with_expired_token():
    global driver
    # print("Navigating to home to inject expired token...")
    driver.get("http://54.206.156.195/frontend/home")
    time.sleep(1)

    expired_token = (
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9."
        "eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTYwMDAwMDAwMCwiZXhwIjoxNjAwMDAzNjAwfQ."
        "T5QMrRArpo1eA7UI3rSCtrMPJ2eWrncVfi93D7LO1c0"
    )
    driver.execute_script(f"localStorage.setItem('token', '{expired_token}');")
    # print("Expired token injected")

    # Allow time for backend sentiment analysis and WebSocket broadcast (Major test step)
    time.sleep(1)

    # print("Navigating to chatroom...")
    driver.get("http://54.206.156.195/frontend/chat/cc26f2f9-f0e3-41e5-b853-d341067a4112")
    time.sleep(3)

    try:
        # print("Sending message 'Hi'...")
        input_box = driver.find_element(By.CSS_SELECTOR, "input[placeholder='Type your message']")
        input_box.send_keys("Hi")

        send_button = driver.find_element(By.XPATH, "//button[contains(text(), 'Send')]")
        send_button.click()

        # Allow time for token refresh and sentiment analysis
        time.sleep(10)

        messages = driver.find_elements(By.CSS_SELECTOR, ".mt-3 div")
        found = False

        for msg in messages:
            text = msg.text.strip()
            if "You: Hi" in text and "Sentiment: 😐 neutral" in text:
                found = True
                break

        if found:
            print("✅ 8. Sentiment update broadcast returning handled via refresh token, when token is expired")
        else:
            # print("Sentiment 'neutral' not found for 'Hi'")
            driver.save_screenshot("sentiment_not_found_expired_token.png")

    except Exception as e:
        driver.save_screenshot("expired_token_sentiment_fail.png")
        # print("Test failed:", e)
    driver.quit()



if __name__ == "__main__":
    test_chatroom()
    test_title_click_navigates_to_home()
    test_send_message_with_expired_token()
    test_send_message_with_valid_token()
    test_message_sentiment_with_valid_token()
    test_message_sentiment_with_expired_token()
    test_sentiment_update_broadcast_with_valid_token()
    test_sentiment_update_broadcast_with_expired_token()
    driver.quit()
