import requests

OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL_NAME = "deepseek-coder:6.7b"


def generate_response(question: str):

    prompt = f"""
You are an AI Interview Preparation Assistant.

Help students prepare for technical interviews.

Student Question:
{question}

Provide clear explanations and examples when needed.
"""

    payload = {
        "model": MODEL_NAME,
        "prompt": prompt,
        "stream": False
    }

    try:
        response = requests.post(OLLAMA_URL, json=payload)

        if response.status_code != 200:
            return f"Ollama Error: {response.text}"

        data = response.json()

        # Return ONLY the generated text
        return data.get("response", "").strip()

    except Exception as e:
        return f"Connection error: {str(e)}"