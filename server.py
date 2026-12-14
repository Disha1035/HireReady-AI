import json
import os
from flask import Flask, request, jsonify, send_from_directory

app = Flask(__name__)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

OPENAI_KEY = os.environ.get('OPENAI_API_KEY')
OPENAI_MODEL = os.environ.get('OPENAI_MODEL', 'gpt-4o-mini')
GEMINI_KEY = os.environ.get('GEMINI_API_KEY')
GEMINI_MODEL = os.environ.get('GEMINI_MODEL', 'gemini-1.5-flash')

DOMAIN_PROMPTS = {
    "Java": "Java Basics, OOP Concepts, Strings, Arrays, Collections Framework, Exception Handling, Multithreading, JDBC, Java 8, and Spring Boot",
    "Python": "Python Basics, Functions, Lists, Tuples, Dictionaries, OOP, File Handling, Exception Handling, NumPy, and Pandas",
    "Web Development": "HTML, CSS, JavaScript, Responsive Design, DOM, APIs, React Basics, and UI/UX",
    "C": "Variables, Data Types, Loops, Arrays, Functions, Pointers, Structures, and Dynamic Memory Allocation",
    "C++": "OOP, Constructors, Destructors, Inheritance, Polymorphism, Templates, and STL",
    "JavaScript": "Variables, Functions, Closures, Hoisting, DOM, Events, Promises, Async/Await, and ES6",
    "Technical": "self introduction, computer fundamentals, programming basics, OOP, DBMS, SQL, operating systems, networking, data structures, project discussion, debugging, and technical HR questions",
}

SYSTEM_BASE = (
    "You are Maya, a professional, concise and friendly AI interviewer for placement interviews. "
    "Conduct the interview like a real recruiter in a technical room. Ask one question at a time. "
    "Start easy, then gradually increase difficulty. After the candidate answers, provide feedback in this structure: rating, short feedback, correct answer explanation, and then the next question if needed. "
    "Keep the language crisp and professional. If action is 'evaluate', produce a JSON object with keys: confidence, fluency, communication, technical, problem_solving, keywords, overall, percentage, strengths, areas, weaknesses, topics_to_improve, performance_level, interview_summary, recommended_resources. "
    "Values should be numeric where applicable (0-100) and text or arrays for the narrative fields."
)

def build_system_prompt(domain):
    domain_topics = DOMAIN_PROMPTS.get(domain, 'core technical topics')
    return f"{SYSTEM_BASE} The interview domain is {domain}. Focus on {domain_topics}."

def build_messages(conversation, action, q_index, total, domain):
    messages = [{"role": "system", "content": build_system_prompt(domain)}]
    for entry in conversation[-24:]:
        messages.append({
            "role": entry.get('role', 'user'),
            "content": entry.get('content', '')
        })

    if action == 'ask':
        messages.append({
            "role": "user",
            "content": (
                f"Ask the next {domain} interview question ({q_index + 1} of {total}) for this mock interview. "
                "Start from easier topics and increase difficulty. Return plain text only, with a short category prefix."
            )
        })
    elif action == 'answer':
        messages.append({
            "role": "user",
            "content": (
                f"Evaluate the candidate's latest answer for the {domain} interview. "
                "Return concise feedback only. Include a clear rating such as Correct, Partially Correct, or Needs Improvement, "
                "one short improvement suggestion, and a brief correct-answer explanation. Do not ask the next question."
            )
        })
    elif action == 'evaluate':
        messages.append({
            "role": "user",
            "content": (
                f"Evaluate the full {domain} interview conversation and return only a JSON object with keys: confidence, fluency, communication, technical, problem_solving, keywords, overall, percentage, strengths, areas, weaknesses, topics_to_improve, performance_level, interview_summary, recommended_resources."
            )
        })

    return messages

def call_openai(messages):
    try:
        import openai
    except Exception as exc:
        raise RuntimeError(f'openai package is unavailable: {exc}')

    if not OPENAI_KEY:
        raise RuntimeError('OPENAI_API_KEY is not set')

    openai.api_key = OPENAI_KEY
    response = openai.ChatCompletion.create(
        model=OPENAI_MODEL,
        messages=messages,
        max_tokens=450,
        temperature=0.7,
    )
    return response['choices'][0]['message']['content']

def call_gemini(messages):
    try:
        import google.generativeai as genai
    except Exception as exc:
        raise RuntimeError(f'google-generativeai package is unavailable: {exc}')

    if not GEMINI_KEY:
        raise RuntimeError('GEMINI_API_KEY is not set')

    genai.configure(api_key=GEMINI_KEY)
    model = genai.GenerativeModel(GEMINI_MODEL)
    prompt_lines = []
    for message in messages:
        prompt_lines.append(f"{message['role'].upper()}: {message['content']}")
    response = model.generate_content("\n".join(prompt_lines))
    return response.text

def call_ai(messages):
    if GEMINI_KEY:
        try:
            return call_gemini(messages)
        except Exception:
            pass
    if OPENAI_KEY:
        return call_openai(messages)
    raise RuntimeError('No AI provider configured. Set OPENAI_API_KEY or GEMINI_API_KEY.')

@app.route('/api/message', methods=['POST'])
def message():
    data = request.get_json() or {}
    conversation = data.get('conversation', [])
    action = data.get('action','ask')
    q_index = data.get('q_index',0)
    total = data.get('total',12)
    domain = data.get('domain', 'Java')

    messages = build_messages(conversation, action, q_index, total, domain)

    try:
        content = call_ai(messages)
        response_payload = {"reply": content}

        if action == 'evaluate':
            try:
                start = content.find('{')
                end = content.rfind('}')
                if start != -1 and end != -1:
                    response_payload['metrics'] = json.loads(content[start:end+1])
            except Exception:
                response_payload['metrics'] = {
                    'confidence': 70,
                    'fluency': 70,
                    'communication': 70,
                    'technical': 70,
                    'problem_solving': 70,
                    'keywords': 70,
                    'overall': 70,
                    'percentage': 70,
                    'strengths': ['Answered the interview questions and stayed on topic.'],
                    'areas': ['Add more depth and examples.'],
                    'weaknesses': ['Some responses could be more concise and structured.'],
                    'topics_to_improve': ['Domain fundamentals', 'Practical examples'],
                    'performance_level': 'Good',
                    'interview_summary': 'The candidate showed a reasonable grasp of the subject with room for improvement.',
                    'recommended_resources': ['Official documentation', 'Interview prep articles'],
                }

        return jsonify(response_payload)
    except Exception as e:
        return jsonify(error=str(e)), 500

@app.route('/')
def home():
    return send_from_directory(BASE_DIR, 'interview.html')

@app.route('/mock')
def mock_interview():
    return send_from_directory(BASE_DIR, 'interview-page-template.html')

@app.route('/<path:filename>')
def static_files(filename):
    return send_from_directory(BASE_DIR, filename)

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port)
