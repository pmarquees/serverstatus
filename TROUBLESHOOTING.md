# ServBar Troubleshooting

## Menu Bar Icon Not Visible

If ServBar is running but you don't see the icon in your menu bar:

### 1. Check System Settings
- Go to **System Settings** → **Desktop & Dock**
- Scroll to "Menu Bar"
- Make sure **"Automatically hide and show the menu bar"** is set to **"Never"** or **"On Desktop Only"**

### 2. Check Menu Bar Overflow
- If you have many menu bar items, macOS hides some
- Look for a two-line icon (≡) in your menu bar and click it
- ServBar (⚡) might be hidden there

### 3. Grant Accessibility Permissions
- Go to **System Settings** → **Privacy & Security** → **Accessibility**
- Look for "Electron" or "ServBar" and enable it
- Restart the app

### 4. Check Screen Recording Permissions
- Go to **System Settings** → **Privacy & Security** → **Screen Recording  **
- Enable for "Electron" if listed

### 5. Restart macOS
- Sometimes macOS needs a restart to show new menu bar apps

## Current Status

Your app IS running successfully - you can verify by:
```bash
ps aux | grep "Electron \."
```

The tray icon was created according to logs, so it should be visible somewhere in your menu bar.

## Alternative: Run with Dock Icon

If menu bar continues to not work, we can modify the app to show in the Dock instead. Let me know if you'd like to try that approach.
