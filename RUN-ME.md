# How to run (VS Code / any IDE)

Needs Node.js 18 or newer.

1. Open a terminal in this folder and run:
   npm install          (installs root, server and client packages)
2. Open `server/.env` and paste your free Hugging Face token after `HF_TOKEN=`
   (create it at https://huggingface.co/settings/tokens). MongoDB is optional.
3. Start the server (terminal 1):   npm run dev:server
4. Start the website (terminal 2):  npm run dev:client
5. Open http://localhost:5173 and go to Virtual Try-On.

The try-on uses the free IDM-VTON model on Hugging Face. It takes 30-90 seconds
and can say "busy" at peak times; just try again. To use Gemini instead, set
TRYON_PROVIDER=gemini and GEMINI_API_KEY in server/.env (needs paid billing).
