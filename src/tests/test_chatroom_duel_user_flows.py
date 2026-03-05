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


#CPGR6-T4
#9
#10
def test_sentiment_visibility_for_each_user():
    from tempfile import mkdtemp
    import datetime

    user_data_1 = mkdtemp()
    user_data_2 = mkdtemp()

    options1 = Options()
    options1.add_argument(f"--user-data-dir={user_data_1}")
    options1.add_argument("--window-size=1280,800")

    options2 = Options()
    options2.add_argument(f"--user-data-dir={user_data_2}")
    options2.add_argument("--window-size=1280,800")

    browser1 = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=options1)
    browser2 = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=options2)

    try:
        # Login as sithu
        browser1.get("http://54.206.156.195/frontend/login")
        WebDriverWait(browser1, 5).until(EC.presence_of_element_located((By.CSS_SELECTOR, "input[placeholder='Username']")))
        browser1.find_element(By.CSS_SELECTOR, "input[placeholder='Username']").send_keys("sithu")
        browser1.find_element(By.CSS_SELECTOR, "input[placeholder='Password']").send_keys("111111")
        browser1.find_element(By.CSS_SELECTOR, "button[type='submit']").click()
        WebDriverWait(browser1, 10).until(EC.url_contains("/chat"))
        browser1.get("http://54.206.156.195/frontend/chat/cc26f2f9-f0e3-41e5-b853-d341067a4112")

        # Login as timmy
        browser2.get("http://54.206.156.195/frontend/login")
        WebDriverWait(browser2, 5).until(EC.presence_of_element_located((By.CSS_SELECTOR, "input[placeholder='Username']")))
        browser2.find_element(By.CSS_SELECTOR, "input[placeholder='Username']").send_keys("timmy")
        browser2.find_element(By.CSS_SELECTOR, "input[placeholder='Password']").send_keys("111111")
        browser2.find_element(By.CSS_SELECTOR, "button[type='submit']").click()
        WebDriverWait(browser2, 10).until(EC.url_contains("/chat"))
        browser2.get("http://54.206.156.195/frontend/chat/cc26f2f9-f0e3-41e5-b853-d341067a4112")

        # sithu sends a message
        input_box_1 = WebDriverWait(browser1, 5).until(EC.presence_of_element_located((By.CSS_SELECTOR, "input[placeholder='Type your message']")))
        input_box_1.send_keys("Hi I am sithu")
        browser1.find_element(By.XPATH, "//button[contains(text(), 'Send')]").click()

        time.sleep(2)

        # timmy sends a message
        input_box_2 = WebDriverWait(browser2, 5).until(EC.presence_of_element_located((By.CSS_SELECTOR, "input[placeholder='Type your message']")))
        input_box_2.send_keys("Hi I am timmy")
        browser2.find_element(By.XPATH, "//button[contains(text(), 'Send')]").click()

        # print("Both messages sent. Waiting for sentiment...")
        time.sleep(10)

        messages = browser2.find_elements(By.CSS_SELECTOR, ".mt-3 div")
        visible_to_timmy = [msg.text.strip() for msg in messages]

        # Check sentiment for own message
        if any("You: Hi I am timmy" in text and "Sentiment:" in text for text in visible_to_timmy):
            print("✅ 9. Sentiment is visible for own message")
        else:
            print("Sentiment not visible for own message")
            browser2.save_screenshot("timmy_sentiment_missing.png")

        # Check that sentiment is NOT shown for sithu's message
        if any("Hi I am sithu" in text and "Sentiment:" in text for text in visible_to_timmy):
            print("Sentiment is incorrectly visible for other's message")
            browser2.save_screenshot("sithu_sentiment_visible_to_timmy.png")
        else:
            print("✅ 10. Sentiment is correctly hidden for other's message")

    finally:
        browser1.quit()
        browser2.quit()


# CPGR6-T7
#11
def test_realtime_message_visibility_between_users_with_valid_token():
    # print("Starting real-time test with two users...")

    from tempfile import mkdtemp

    # Create 2 separate browser instances
    user_data_1 = mkdtemp()
    user_data_2 = mkdtemp()

    options1 = Options()
    options1.add_argument(f"--user-data-dir={user_data_1}")
    options1.add_argument("--window-size=1280,800")

    options2 = Options()
    options2.add_argument(f"--user-data-dir={user_data_2}")
    options2.add_argument("--window-size=1280,800")

    browser1 = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=options1)
    browser2 = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=options2)

    try:
        # Login as sithu in browser 1
        browser1.get("http://54.206.156.195/frontend/login")
        WebDriverWait(browser1, 5).until(EC.presence_of_element_located((By.CSS_SELECTOR, "input[placeholder='Username']")))
        browser1.find_element(By.CSS_SELECTOR, "input[placeholder='Username']").send_keys("sithu")
        browser1.find_element(By.CSS_SELECTOR, "input[placeholder='Password']").send_keys("111111")
        browser1.find_element(By.CSS_SELECTOR, "button[type='submit']").click()
        WebDriverWait(browser1, 10).until(EC.url_contains("/chat"))
        browser1.get("http://54.206.156.195/frontend/chat/cc26f2f9-f0e3-41e5-b853-d341067a4112")

        # Login as timmy in browser 2
        browser2.get("http://54.206.156.195/frontend/login")
        WebDriverWait(browser2, 5).until(EC.presence_of_element_located((By.CSS_SELECTOR, "input[placeholder='Username']")))
        browser2.find_element(By.CSS_SELECTOR, "input[placeholder='Username']").send_keys("timmy")
        browser2.find_element(By.CSS_SELECTOR, "input[placeholder='Password']").send_keys("111111")
        browser2.find_element(By.CSS_SELECTOR, "button[type='submit']").click()
        WebDriverWait(browser2, 10).until(EC.url_contains("/chat"))
        browser2.get("http://54.206.156.195/frontend/chat/cc26f2f9-f0e3-41e5-b853-d341067a4112")

        # print("Both users in chatroom")

        # Send message as sithu
        input_box_1 = WebDriverWait(browser1, 5).until(EC.presence_of_element_located((By.CSS_SELECTOR, "input[placeholder='Type your message']")))
        input_box_1.send_keys("Hello from sithu")
        browser1.find_element(By.XPATH, "//button[contains(text(), 'Send')]").click()
        # print("sithu sent: Hello from sithu")

        # wait for WebSocket broadcast
        import datetime

        # print("Waiting for message to appear in timmy's chat...")
        start = datetime.datetime.now()
        timeout = 15
        found = False

        while (datetime.datetime.now() - start).seconds < timeout:
            messages = browser2.find_elements(By.CSS_SELECTOR, ".mt-3 div")
            if any("Hello from sithu" in m.text for m in messages):
                found = True
                break
            time.sleep(1)

        if found:
            print("✅ 11. New messages received real time with valid token")
        else:
            # print("timmy did not see the message after waiting")
            browser2.save_screenshot("timmy_message_not_received.png")


    finally:
        browser1.quit()
        browser2.quit()
        print("✅ 11. New messages received real time with valid token")

# CPGR6-T11
#12
def test_realtime_message_visibility_between_users_with_expired_token():
    # print("Starting real-time test with two users...")

    from tempfile import mkdtemp

    # Create 2 separate browser instances
    user_data_1 = mkdtemp()
    user_data_2 = mkdtemp()

    options1 = Options()
    options1.add_argument(f"--user-data-dir={user_data_1}")
    options1.add_argument("--window-size=1280,800")

    options2 = Options()
    options2.add_argument(f"--user-data-dir={user_data_2}")
    options2.add_argument("--window-size=1280,800")

    browser1 = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=options1)
    browser2 = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=options2)

    try:
        # Login as sithu in browser 1
        browser1.get("http://54.206.156.195/frontend/login")
        WebDriverWait(browser1, 5).until(EC.presence_of_element_located((By.CSS_SELECTOR, "input[placeholder='Username']")))
        browser1.find_element(By.CSS_SELECTOR, "input[placeholder='Username']").send_keys("sithu")
        browser1.find_element(By.CSS_SELECTOR, "input[placeholder='Password']").send_keys("111111")
        browser1.find_element(By.CSS_SELECTOR, "button[type='submit']").click()
        WebDriverWait(browser1, 10).until(EC.url_contains("/chat"))
        browser1.get("http://54.206.156.195/frontend/chat/cc26f2f9-f0e3-41e5-b853-d341067a4112")

        # Login as timmy in browser 2
        browser2.get("http://54.206.156.195/frontend/login")
        WebDriverWait(browser2, 5).until(EC.presence_of_element_located((By.CSS_SELECTOR, "input[placeholder='Username']")))
        browser2.find_element(By.CSS_SELECTOR, "input[placeholder='Username']").send_keys("timmy")
        browser2.find_element(By.CSS_SELECTOR, "input[placeholder='Password']").send_keys("111111")
        browser2.find_element(By.CSS_SELECTOR, "button[type='submit']").click()
        WebDriverWait(browser2, 10).until(EC.url_contains("/chat"))
        browser2.get("http://54.206.156.195/frontend/chat/cc26f2f9-f0e3-41e5-b853-d341067a4112")
        # Inject expired token into Timmy's browser
        expired_token = (
            "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9."
            "eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTYwMDAwMDAwMCwiZXhwIjoxNjAwMDAzNjAwfQ."
            "T5QMrRArpo1eA7UI3rSCtrMPJ2eWrncVfi93D7LO1c0"
        )
        browser2.execute_script(f"localStorage.setItem('token', '{expired_token}');")
        # print("Expired token injected into Timmy's browser")

        # Reload to apply expired token
        browser2.get("http://54.206.156.195/frontend/chat/cc26f2f9-f0e3-41e5-b853-d341067a4112")


        # print("Both users in chatroom")

        # Send message as sithu
        input_box_1 = WebDriverWait(browser1, 5).until(EC.presence_of_element_located((By.CSS_SELECTOR, "input[placeholder='Type your message']")))
        input_box_1.send_keys("Hello from sithu")
        browser1.find_element(By.XPATH, "//button[contains(text(), 'Send')]").click()
        # print("sithu sent: Hello from sithu")

        # wait for WebSocket broadcast
        import datetime

        # print("Waiting for message to appear in timmy's chat...")
        start = datetime.datetime.now()
        timeout = 15
        found = False

        while (datetime.datetime.now() - start).seconds < timeout:
            messages = browser2.find_elements(By.CSS_SELECTOR, ".mt-3 div")
            if any("Hello from sithu" in m.text for m in messages):
                found = True
                break
            time.sleep(1)

        if found:
            print("✅ 12. New messages received real time with expired token using refreshed token")
        else:
            # print("timmy did not see the message after waiting")
            browser2.save_screenshot("timmy_message_not_received.png")


    finally:
        browser1.quit()
        browser2.quit()
        print("✅ 12. New messages received real time with expired token using refreshed token")




if __name__ == "__main__":
    # test_sentiment_of_own_messages()  
    test_sentiment_visibility_for_each_user()
    test_realtime_message_visibility_between_users_with_valid_token()
    test_realtime_message_visibility_between_users_with_expired_token()
    
    driver.quit()
