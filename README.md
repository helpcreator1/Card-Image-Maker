# Card Image Maker

A simple web tool to customize and download modern glassmorphism product cards.

## 🚀 How to Setup and Run

You only need to do this once to get the app running on your computer.

1. **Install Node.js:** Download and install it from [nodejs.org](https://nodejs.org/). *(This is required to run the code).*
2. **Open Terminal:** Open your Command Prompt or Terminal and go inside the downloaded project folder.
3. **Install Files:** Type this command and press Enter:
   ```bash
   npm install
   ```
   *(If you get any errors here, type `npm audit fix --force` instead).*
4. **Start the App:** Type this command and press Enter:
   ```bash
   npm run dev:client
   ```
5. **Open Browser:** Go to `http://localhost:5000` in your web browser to use the app! *(Keep the terminal window open while you use it).*

## 💡 How it Works

1. The app uses your pre-rendered image as a background.
2. It places a "frosted glass" box over the original text to hide it.
3. You type your new text into the boxes, which appears on top of the frosted glass.
4. When you click download, it takes a high-quality snapshot of the new text and background together and saves it as a PNG image to your computer.
