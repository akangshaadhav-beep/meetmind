import puppeteer from 'puppeteer-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';
import dotenv from 'dotenv';

dotenv.config();
puppeteer.use(StealthPlugin());

class GoogleMeetBot {
  constructor() {
    this.browser = null;
    this.page = null;
    this.isRecording = false;
    this.isLoggedIn = false;
  }

  async initialize() {
    console.log('[MEET BOT] Initializing browser...');
    this.browser = await puppeteer.launch({
      headless: false,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--use-fake-ui-for-media-stream',
        '--use-fake-device-for-media-stream',
      ],
    });

    this.page = await this.browser.newPage();
    await this.page.setViewport({ width: 1280, height: 720 });
    
    console.log('[MEET BOT] Browser initialized');
  }

  async loginToGoogle() {
    const email = process.env.GOOGLE_EMAIL;
    const password = process.env.GOOGLE_PASSWORD;

    if (!email || !password) {
      throw new Error('GOOGLE_EMAIL and GOOGLE_PASSWORD must be set in .env file');
    }

    console.log('[MEET BOT] Logging into Google...');

    try {
      // Go to Google login
      await this.page.goto('https://accounts.google.com/signin', { waitUntil: 'networkidle2' });
      await this.page.waitForTimeout(2000);

      // Enter email
      const emailInput = await this.page.waitForSelector('input[type="email"]', { timeout: 10000 });
      await emailInput.type(email, { delay: 100 });
      await this.page.waitForTimeout(1000);

      // Click Next
      const nextButton = await this.page.$('button:has-text("Next"), div[role="button"]:has-text("Next")');
      if (nextButton) {
        await nextButton.click();
      } else {
        await this.page.keyboard.press('Enter');
      }

      await this.page.waitForTimeout(3000);

      // Enter password
      const passwordInput = await this.page.waitForSelector('input[type="password"]', { timeout: 10000 });
      await passwordInput.type(password, { delay: 100 });
      await this.page.waitForTimeout(1000);

      // Click Next
      const nextButton2 = await this.page.$('button:has-text("Next"), div[role="button"]:has-text("Next")');
      if (nextButton2) {
        await nextButton2.click();
      } else {
        await this.page.keyboard.press('Enter');
      }

      // Wait for login to complete
      await this.page.waitForTimeout(5000);

      this.isLoggedIn = true;
      console.log('[MEET BOT] Successfully logged into Google');

      return true;
    } catch (error) {
      console.error('[MEET BOT] Login failed:', error.message);
      throw new Error('Failed to login to Google. Check your credentials.');
    }
  }

  async joinMeeting(meetingUrl, options = {}) {
    try {
      if (!this.browser) {
        await this.initialize();
      }

      // Login to Google first if not already logged in
      if (!this.isLoggedIn) {
        await this.loginToGoogle();
      }

      console.log(`[MEET BOT] Joining meeting: ${meetingUrl}`);
      
      await this.page.goto(meetingUrl, { 
        waitUntil: 'networkidle2',
        timeout: 60000 
      });
      
      await this.page.waitForTimeout(5000);

      // Turn off camera and mic BEFORE joining
      try {
        console.log('[MEET BOT] Looking for camera/mic controls...');
        
        // Wait for controls to appear
        await this.page.waitForTimeout(3000);
        
        const buttons = await this.page.$$('button, div[role="button"]');
        
        for (const button of buttons) {
          try {
            const ariaLabel = await button.evaluate(el => el.getAttribute('aria-label'));
            if (ariaLabel) {
              const label = ariaLabel.toLowerCase();
              
              // Turn off camera if it's on
              if (label.includes('camera') && label.includes('turn off')) {
                await button.click();
                console.log('[MEET BOT] Camera turned off');
                await this.page.waitForTimeout(500);
              }
              
              // Mute microphone if it's on
              if (label.includes('microphone') && label.includes('turn off')) {
                await button.click();
                console.log('[MEET BOT] Microphone muted');
                await this.page.waitForTimeout(500);
              }
            }
          } catch (err) {
            continue;
          }
        }
      } catch (error) {
        console.log('[MEET BOT] Could not control camera/mic before joining');
      }

      await this.page.waitForTimeout(2000);
      
      // Click "Ask to join" or "Join now" button
      console.log('[MEET BOT] Looking for join button...');
      let joined = false;
      
      const buttons = await this.page.$$('button, div[role="button"]');
      
      for (const button of buttons) {
        try {
          const text = await button.evaluate(el => el.textContent?.toLowerCase() || '');
          if (text.includes('ask to join') || text.includes('join now') || text === 'join') {
            await button.click();
            console.log(`[MEET BOT] Clicked join button: "${text}"`);
            joined = true;
            break;
          }
        } catch (err) {
          continue;
        }
      }

      if (!joined) {
        throw new Error('Could not find join button. Meeting may require approval.');
      }

      // Wait for meeting to load
      await this.page.waitForTimeout(8000);

      this.isRecording = true;
      console.log('[MEET BOT] Successfully joined meeting!');

      // Start capturing captions
      this.startCaptionCapture();

      return { success: true, message: 'Joined meeting successfully' };
    } catch (error) {
      console.error('[MEET BOT] Error joining meeting:', error);
      throw new Error(`Failed to join: ${error.message}`);
    }
  }

  async startCaptionCapture() {
    console.log('[MEET BOT] Starting caption capture...');
    
    // Try to enable captions
    try {
      await this.page.waitForTimeout(2000);
      const buttons = await this.page.$$('button');
      
      for (const button of buttons) {
        const ariaLabel = await button.evaluate(el => el.getAttribute('aria-label'));
        if (ariaLabel && ariaLabel.toLowerCase().includes('caption')) {
          await button.click();
          console.log('[MEET BOT] Captions enabled');
          await this.page.waitForTimeout(1000);
          break;
        }
      }
    } catch (error) {
      console.log('[MEET BOT] Could not auto-enable captions. Please enable manually.');
    }

    // Monitor for caption elements
    this.captionInterval = setInterval(async () => {
      try {
        const captions = await this.page.$$eval(
          '[jsname*="caption"], .iOzk7, .a4cQT, [class*="caption"], [class*="subtitle"]',
          elements => elements.map(el => ({
            text: el.textContent?.trim(),
            timestamp: new Date().toISOString()
          })).filter(c => c.text && c.text.length > 0)
        );

        if (captions.length > 0) {
          console.log('[MEET BOT] Captured captions:', captions);
          this.onCaption?.(captions);
        }
      } catch (error) {
        // Ignore errors during caption capture
      }
    }, 2000);
  }

  async leaveMeeting() {
    console.log('[MEET BOT] Leaving meeting...');
    
    if (this.captionInterval) {
      clearInterval(this.captionInterval);
    }

    try {
      const buttons = await this.page.$$('button');
      for (const button of buttons) {
        const ariaLabel = await button.evaluate(el => el.getAttribute('aria-label'));
        if (ariaLabel && (ariaLabel.toLowerCase().includes('leave') || ariaLabel.toLowerCase().includes('hang up'))) {
          await button.click();
          console.log('[MEET BOT] Left meeting');
          break;
        }
      }
    } catch (error) {
      console.log('[MEET BOT] Error clicking leave button');
    }

    this.isRecording = false;
    
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
      this.page = null;
      this.isLoggedIn = false;
    }

    console.log('[MEET BOT] Browser closed');
    return { success: true };
  }

  onCaption(callback) {
    this.onCaption = callback;
  }
}

export default GoogleMeetBot;
