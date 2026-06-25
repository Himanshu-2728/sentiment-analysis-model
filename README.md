# Sentiment Analysis using Machine Learning

A machine learning web application that classifies user-provided text as **Positive** or **Negative** sentiment. The project consists of a React frontend for user interaction and a Flask backend serving a trained Logistic Regression model.

---

# Sentiment Analysis using Machine Learning

A machine learning web application that predicts whether a sentence expresses **positive** or **negative** sentiment.

🌐 Live Demo:
https://sentiment-frontend-two.vercel.app

---

## Features

- Predicts sentiment for custom user input
- REST API built with Flask
- React-based frontend
- Logistic Regression classifier
- CountVectorizer with unigram and bigram features
- Confidence score for each prediction

---

## Project Pipeline

```
User Input
      ↓
Text Cleaning
      ↓
CountVectorizer (1,2)
      ↓
Logistic Regression
      ↓
Sentiment Prediction
```

---

## Project Structure

```
.
├── api/
│   ├── model.joblib
│   ├── vect.joblib
│   └── app.py
│
├── frontend/
│
└── sentiment_data.csv
```

---

## Model Information

| Property | Value |
|----------|-------|
| Model | Logistic Regression |
| Vectorizer | CountVectorizer |
| N-gram Range | (1, 2) |
| Dataset Size | 240,928 samples |
| Vocabulary Size | 1,627,353 features |
| Accuracy | 82.72% |

---

## Preprocessing

The following preprocessing steps were applied before vectorization:

- Convert text to lowercase
- Remove punctuation
- CountVectorizer feature extraction
- Unigram + Bigram features

---

## Challenges Faced

During development, I encountered several practical machine learning challenges:

- Handling a very large text dataset efficiently.
- Memory issues caused by an extremely large vocabulary.
- Experimented with both CountVectorizer and TF-IDF to compare performance.
- Learned how sparse matrices significantly reduce memory consumption.
- Compared multiple models before selecting Logistic Regression.
- Balanced vocabulary size and model accuracy for deployment.

---

## Core Learnings

This project helped me understand more than simply training a classifier.

Some key takeaways include:

- Feature engineering often has a greater impact than changing the model.
- Bigger vocabularies do not always improve performance.
- Sparse matrix representations are essential when working with high-dimensional text data.
- Building a deployable ML application requires both backend development and model optimization.
- Dataset quality is often more important than endlessly tuning hyperparameters.

---

## Future Improvements

- Experiment with SVM and Random Forest classifiers.
- Compare CountVectorizer against TF-IDF using identical preprocessing.
- Introduce feature selection to reduce vocabulary size.
- Improve preprocessing using lemmatization.
- Add explainability by highlighting important words influencing predictions.
- Containerize the application using Docker.

---

## Tech Stack

- Python
- Scikit-learn
- Pandas
- NumPy
- Flask
- React
- JavaScript

---

## Running the Project

### Backend

```bash
cd api
pip install -r requirements.txt
python app.py
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## What I Learned

This project was my introduction to building an end-to-end NLP application.

Beyond achieving good accuracy, I learned how text preprocessing, feature engineering, vectorization techniques, model selection, and deployment decisions collectively influence the performance of a real-world machine learning system.
