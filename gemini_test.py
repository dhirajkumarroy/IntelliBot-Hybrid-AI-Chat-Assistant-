import google.generativeai as genai

# 🔥 Paste your exact MakerSuite API key here:
api_key = "AIzaSyCkaqWuryNYtlg-gnYYeqSUDy415k4mXQ0"  # ⛔ Don't put it in quotes if you're copying from .env, type it directly

# Configure Gemini
genai.configure(api_key=api_key)

# Test call
try:
    model = genai.GenerativeModel("models/gemini-pro")
    response = model.generate_content("Tell me a fun fact about technology.")
    print("✅ Success:\n", response.text)
except Exception as e:
    print("❌ Gemini Error:", e)
