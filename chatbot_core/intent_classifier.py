import joblib

# Load model and vectorizer
model = joblib.load("model/intent_model.pkl")
vectorizer = joblib.load("model/vectorizer.pkl")

def predict_intent(user_input):
    X = vectorizer.transform([user_input])
    return model.predict(X)[0]
