import os
import json
import random
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS

app = Flask(__name__, static_folder='static', static_url_path='')
CORS(app)

DB_FILE = os.path.join(os.path.dirname(__file__), 'data.json')

def load_db():
    if not os.path.exists(DB_FILE):
        # Return fallback default structure if DB file is missing
        return {
            "student": {
                "email": "mogana@pdd.edu",
                "password": "password123",
                "name": "Mogana Priya",
                "course": "B.Tech Information Technology",
                "learning_level": "Advanced Beginner",
                "skills": ["Python", "HTML", "SQL", "Machine Learning"],
                "goal": "Improve AI and NLP concepts",
                "rank": "Top Performer",
                "learning_mode": "Adaptive Learning"
            },
            "dashboard": {
                "learning_score": 87,
                "completed_topics": 42,
                "weak_areas": ["Tokenization", "Stop Word Removal", "Feature Extraction"],
                "ai_status": "Improving"
            },
            "assessment": {
                "question": "Explain how NLP helps in personalized learning.",
                "submitted": False,
                "answer": "",
                "nlp_analysis": None
            },
            "study_plan": [
                {"day": "Monday", "topic": "NLP Basics", "status": "Completed"},
                {"day": "Tuesday", "topic": "Tokenization", "status": "In Progress"},
                {"day": "Wednesday", "topic": "Stop Word Removal", "status": "Pending"},
                {"day": "Thursday", "topic": "Feature Extraction", "status": "Pending"},
                {"day": "Friday", "topic": "Quiz Practice", "status": "Pending"},
                {"day": "Saturday", "topic": "Revision", "status": "Pending"}
            ],
            "progress": {
                "learning_accuracy": 85,
                "topic_completion": 75,
                "quiz_performance": 90,
                "study_consistency": 80
            },
            "chat_history": [
                {"sender": "ai", "message": "Hi Mogana Priya! I am your AI learning assistant. How can I help you today?"}
            ],
            "report": {
                "strong_area": "Programming",
                "weak_area": "Data Analysis",
                "improvement_pct": 18,
                "final_status": "Excellent"
            }
        }
    with open(DB_FILE, 'r', encoding='utf-8') as f:
        return json.load(f)

def save_db(db):
    with open(DB_FILE, 'w', encoding='utf-8') as f:
        json.dump(db, f, indent=2)

@app.route('/')
def serve_index():
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.json or {}
    email = data.get('email', '').strip().lower()
    password = data.get('password', '').strip()
    
    db = load_db()
    student = db.get('student', {})
    
    if email == student.get('email', '').lower() and password == student.get('password'):
        return jsonify({
            "success": True,
            "message": "Login successful",
            "student": {
                "name": student.get("name"),
                "email": student.get("email"),
                "course": student.get("course")
            }
        })
    return jsonify({"success": False, "message": "Invalid email or password"}), 401

@app.route('/api/student/profile', methods=['GET', 'POST'])
def profile():
    db = load_db()
    if request.method == 'POST':
        data = request.json or {}
        if 'goal' in data:
            db['student']['goal'] = data['goal']
        if 'skills' in data:
            if isinstance(data['skills'], list):
                db['student']['skills'] = data['skills']
            elif isinstance(data['skills'], str):
                db['student']['skills'] = [s.strip() for s in data['skills'].split(',') if s.strip()]
        save_db(db)
        return jsonify({"success": True, "student": db['student']})
        
    return jsonify(db['student'])

@app.route('/api/student/dashboard', methods=['GET'])
def dashboard():
    db = load_db()
    return jsonify(db['dashboard'])

@app.route('/api/student/assessment', methods=['GET', 'POST'])
def assessment():
    db = load_db()
    if request.method == 'GET':
        return jsonify(db.get('assessment', {
            "question": "Explain how NLP helps in personalized learning.",
            "submitted": False,
            "answer": "",
            "nlp_analysis": None
        }))

    data = request.json or {}
    answer = data.get('answer', '').strip()
    
    if not answer:
        return jsonify({"success": False, "message": "Answer cannot be empty"}), 400
        
    # NLP Analysis grading algorithm
    keywords_to_check = {
        "nlp": "Natural Language Processing",
        "natural language": "Natural Language",
        "personalize": "Personalization",
        "individual": "Individualization",
        "adapt": "Adaptation / Adaptive Learning",
        "feedback": "Feedback",
        "analyze": "Analysis",
        "chatbot": "Chatbot / AI Assistant",
        "understanding": "Language Understanding",
        "student": "Student Needs",
        "data": "Data Insights",
        "curriculum": "Curriculum Customization"
    }
    
    found_keywords = []
    answer_lower = answer.lower()
    for kw, label in keywords_to_check.items():
        if kw in answer_lower:
            found_keywords.append(label)
            
    word_count = len(answer.split())
    
    # Base score depends on keywords found (up to 48 points) and length (up to 25 points) + base 40 points
    base_score = 40
    keyword_score = len(found_keywords) * 5
    length_score = min(word_count, 100) / 4.0
    
    total_score = min(int(base_score + keyword_score + length_score), 100)
    
    # Generate scores
    accuracy = total_score
    grammar = random.randint(85, 96)
    concept_score = "Excellent" if accuracy >= 90 else "Good" if accuracy >= 78 else "Fair" if accuracy >= 60 else "Needs Improvement"
    
    nlp_analysis = {
        "keywords": found_keywords[:4] if found_keywords else ["Learning", "AI", "Education"],
        "accuracy": accuracy,
        "concept_score": concept_score,
        "grammar": grammar
    }
    
    # Update assessment data
    db['assessment']['answer'] = answer
    db['assessment']['submitted'] = True
    db['assessment']['nlp_analysis'] = nlp_analysis
    
    # Dynamically update dashboard metrics based on this performance!
    db['dashboard']['learning_score'] = int((db['dashboard']['learning_score'] + accuracy) / 2)
    db['dashboard']['completed_topics'] += 1
    db['dashboard']['ai_status'] = "Accelerated" if accuracy >= 85 else "Steadily Improving"
    
    # Dynamically update progress metrics
    db['progress']['learning_accuracy'] = int((db['progress']['learning_accuracy'] + accuracy) / 2)
    db['progress']['topic_completion'] = min(db['progress']['topic_completion'] + 3, 100)
    db['progress']['quiz_performance'] = int((db['progress']['quiz_performance'] + grammar) / 2)
    db['progress']['study_consistency'] = min(db['progress']['study_consistency'] + 5, 100)
    
    # Dynamic weak area updating
    # If student demonstrates understanding of NLP/adaptation, remove corresponding weak areas
    weak_areas = db['dashboard']['weak_areas']
    if "nlp" in answer_lower and "Feature Extraction" in weak_areas:
        weak_areas.remove("Feature Extraction")
    if "personal" in answer_lower and "Tokenization" in weak_areas:
        weak_areas.remove("Tokenization")
    if len(weak_areas) == 0:
        weak_areas.append("Advanced Transformers") # Give them a new challenge
        
    db['dashboard']['weak_areas'] = weak_areas
    
    save_db(db)
    
    return jsonify({
        "success": True,
        "nlp_analysis": nlp_analysis,
        "dashboard_updates": db['dashboard']
    })

@app.route('/api/student/recommendations', methods=['GET'])
def recommendations():
    db = load_db()
    accuracy = db['assessment'].get('nlp_analysis', {}).get('accuracy', 82) if db['assessment'].get('nlp_analysis') else 82
    
    # Recommendations vary based on the assessment score
    if accuracy >= 88:
        recs = {
            "video": "Transformers & Attention Mechanism Deep Dive",
            "notes": "Advanced Sequence-to-Sequence Modeling Notes",
            "practice": "NLP Sentiment Classifier Lab",
            "focus_topic": "Attention Mechanism"
        }
    elif accuracy >= 75:
        recs = {
            "video": "NLP Basics and Tokenization Tutorial",
            "notes": "Text Preprocessing & Stop Words Reference Guide",
            "practice": "10 Key Quiz Questions on Text Vectorization",
            "focus_topic": "Feature Extraction & Tf-Idf"
        }
    else:
        recs = {
            "video": "Introduction to Natural Language Processing",
            "notes": "Basic Linguistics & Python Strings Guide",
            "practice": "Linguistic Grammar Rules & POS Tagging Exercise",
            "focus_topic": "Basic Tokenization"
        }
    return jsonify(recs)

@app.route('/api/student/study-plan', methods=['GET'])
def study_plan():
    db = load_db()
    # Simple dynamic status matching
    # If the user has a high score, they have completed more days
    score = db['dashboard']['learning_score']
    plan = db['study_plan']
    
    if score >= 90:
        plan[0]['status'] = 'Completed'
        plan[1]['status'] = 'Completed'
        plan[2]['status'] = 'Completed'
        plan[3]['status'] = 'In Progress'
    elif score >= 80:
        plan[0]['status'] = 'Completed'
        plan[1]['status'] = 'Completed'
        plan[2]['status'] = 'In Progress'
    
    return jsonify(plan)

@app.route('/api/student/progress', methods=['GET'])
def progress():
    db = load_db()
    return jsonify(db['progress'])

@app.route('/api/student/chat', methods=['POST'])
def chat():
    data = request.json or {}
    message = data.get('message', '').strip()
    
    if not message:
        return jsonify({"success": False, "message": "Message cannot be empty"}), 400
        
    db = load_db()
    
    # Custom rule-based expert AI tutor response generator
    msg_lower = message.lower()
    
    if "token" in msg_lower:
        reply = "Tokenization is the process of breaking a stream of text into smaller meaningful units called tokens (like words or subwords). It is the vital starting point for text preprocessing."
    elif "stop word" in msg_lower:
        reply = "Stop words are high-frequency words (e.g., 'and', 'the', 'is') that carry very little semantic weight. We filter them out during NLP preprocessing to focus on the essential terms."
    elif "feature extraction" in msg_lower or "vector" in msg_lower or "tf-idf" in msg_lower:
        reply = "Feature extraction converts unstructured text into numerical vectors that machine learning models can understand. Techniques include TF-IDF (which measures keyword importance relative to a document collection) and word embeddings."
    elif "nlp" in msg_lower or "natural language" in msg_lower:
        reply = "NLP (Natural Language Processing) is a subfield of AI focused on enabling computers to read, decipher, and make sense of human languages. Applications include translation, chatbots, and sentiment analysis."
    elif "python" in msg_lower or "code" in msg_lower or "library" in msg_lower:
        reply = "Python is the primary language for AI/NLP. You can use standard libraries like NLTK, spaCy, and Hugging Face Transformers to implement advanced text analysis with very few lines of code."
    elif "recommend" in msg_lower or "study" in msg_lower:
        reply = "I recommend checking out the recommendations screen to see curated notes/videos, and following the weekly AI Study Plan to improve steadily."
    elif "hi" == msg_lower or "hello" in msg_lower or "hey" in msg_lower:
        reply = f"Hello {db['student']['name']}! I'm your AI learning tutor. Ask me any question about NLP, tokenization, study tips, or features, and I'll explain them to you."
    else:
        reply = "That's a great question! In personalized learning, understanding these concepts helps tailor curriculum pathways. Try asking about 'tokenization', 'stop words', 'feature extraction', or 'NLP basics' for specific deep dives!"

    # Append to chat history in database
    db['chat_history'].append({"sender": "user", "message": message})
    db['chat_history'].append({"sender": "ai", "message": reply})
    
    # Save database updates
    save_db(db)
    
    return jsonify({
        "reply": reply,
        "chat_history": db['chat_history']
    })

@app.route('/api/student/report', methods=['GET'])
def report():
    db = load_db()
    
    # Calculate dynamic report based on current learning score
    score = db['dashboard']['learning_score']
    report_data = db['report'].copy()
    
    if score >= 90:
        report_data['final_status'] = "Excellent / Outstanding"
        report_data['improvement_pct'] = 24
    elif score >= 80:
        report_data['final_status'] = "Excellent"
        report_data['improvement_pct'] = 18
    else:
        report_data['final_status'] = "Good Progress"
        report_data['improvement_pct'] = 12
        
    return jsonify(report_data)

@app.route('/api/learning', methods=['GET'])
def get_learning_data():
    db = load_db()
    
    # Mock chart datasets
    charts_data = {
        "performance_over_time": [
            {"week": "Week 1", "score": 65},
            {"week": "Week 2", "score": 70},
            {"week": "Week 3", "score": 78},
            {"week": "Week 4", "score": 82},
            {"week": "Week 5", "score": db['dashboard']['learning_score']}
        ],
        "subject_marks": [
            {"subject": "Mathematics", "marks": 72},
            {"subject": "NLP Concepts", "marks": 65},
            {"subject": "Machine Learning", "marks": 88},
            {"subject": "Python Coding", "marks": 92},
            {"subject": "Data Analysis", "marks": 78}
        ],
        "learning_trends": [
            {"month": "Jan", "progress": 20},
            {"month": "Feb", "progress": 40},
            {"month": "Mar", "progress": 55},
            {"month": "Apr", "progress": 70},
            {"month": "May", "progress": db['progress']['topic_completion']}
        ],
        "strengths_weaknesses": [
            {"name": "Python Programming", "value": 40},
            {"name": "Machine Learning", "value": 30},
            {"name": "NLP Preprocessing", "value": 15},
            {"name": "Statistical Analysis", "value": 15}
        ]
    }
    
    # Recommendations vary based on the assessment score
    accuracy = db['assessment'].get('nlp_analysis', {}).get('accuracy', 82) if db['assessment'].get('nlp_analysis') else 82
    if accuracy >= 88:
        recs = {
            "video": "Transformers & Attention Mechanism Deep Dive",
            "notes": "Advanced Sequence-to-Sequence Modeling Notes",
            "practice": "NLP Sentiment Classifier Lab",
            "focus_topic": "Attention Mechanism"
        }
    elif accuracy >= 75:
        recs = {
            "video": "NLP Basics and Tokenization Tutorial",
            "notes": "Text Preprocessing & Stop Words Reference Guide",
            "practice": "10 Key Quiz Questions on Text Vectorization",
            "focus_topic": "Feature Extraction & Tf-Idf"
        }
    else:
        recs = {
            "video": "Introduction to Natural Language Processing",
            "notes": "Basic Linguistics & Python Strings Guide",
            "practice": "Linguistic Grammar Rules & POS Tagging Exercise",
            "focus_topic": "Basic Tokenization"
        }

    # Combined payload
    payload = {
        "student": db['student'],
        "dashboard": {
            "learning_score": db['dashboard']['learning_score'],
            "completed_topics": db['dashboard']['completed_topics'],
            "weak_areas": db['dashboard']['weak_areas'],
            "ai_status": db['dashboard']['ai_status'],
            "attendance_percentage": 92,
            "weak_subject_count": len([s for s in ["Mathematics", "NLP Concepts", "Data Analysis"] if s in db['dashboard']['weak_areas'] or any(wa in s for wa in db['dashboard']['weak_areas'])]),
            "completed_lessons": db['dashboard']['completed_topics'],
            "upcoming_tasks": [
                {"id": 1, "task": "Submit NLP Assignment", "due": "Tomorrow"},
                {"id": 2, "task": "Practice Vectorization Exercises", "due": "In 3 days"},
                {"id": 3, "task": "Review Transformers Video Lecture", "due": "Next week"}
            ]
        },
        "progress": db['progress'],
        "study_plan": db['study_plan'],
        "report": db['report'],
        "assessment": db['assessment'],
        "recommendations": recs,
        "charts": charts_data
    }
    return jsonify(payload)

if __name__ == '__main__':
    # Ensure static directory exists
    os.makedirs(os.path.join(os.path.dirname(__file__), 'static'), exist_ok=True)
    app.run(debug=True, port=5000)
