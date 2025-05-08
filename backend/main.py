from fastapi import FastAPI
from pydantic import BaseModel

from openai import OpenAI
from dotenv import load_dotenv

import os

load_dotenv()

client = OpenAI(
    api_key=os.getenv("GROQ_API_KEY"),
    base_url="https://api.groq.com/openai/v1"
)

app = FastAPI()


class NotesRequest(BaseModel):
    notes: str


@app.post("/summarize")
def summarize(data: NotesRequest):

    prompt = f"Summarize these study notes in a few sentences:\n\n{data.notes}"

    completion = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    response = completion.choices[0].message.content

    return {
        "response": response
    }
