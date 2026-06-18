import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// local mock database fallback
let mockDb = {
  student: {
    email: "mogana@pdd.edu",
    password: "password123",
    name: "Mogana Priya",
    course: "B.Tech Information Technology",
    learning_level: "Advanced Beginner",
    skills: ["Python", "HTML", "SQL", "Machine Learning"],
    goal: "Improve AI and NLP concepts",
    rank: "Top Performer",
    learning_mode: "Adaptive Learning"
  },
  dashboard: {
    learning_score: 87,
    completed_topics: 42,
    weak_areas: ["Tokenization", "Stop Word Removal", "Feature Extraction"],
    ai_status: "Improving",
    attendance_percentage: 92,
    weak_subject_count: 2,
    completed_lessons: 42,
    upcoming_tasks: [
      { id: 1, task: "Submit NLP Assignment", due: "Tomorrow" },
      { id: 2, task: "Practice Vectorization Exercises", due: "In 3 days" },
      { id: 3, task: "Review Transformers Video Lecture", due: "Next week" }
    ]
  },
  progress: {
    learning_accuracy: 85,
    topic_completion: 75,
    quiz_performance: 90,
    study_consistency: 80
  },
  study_plan: [
    { day: "Monday", topic: "NLP Basics", status: "Completed" },
    { day: "Tuesday", topic: "Tokenization", status: "In Progress" },
    { day: "Wednesday", topic: "Stop Word Removal", status: "Pending" },
    { day: "Thursday", topic: "Feature Extraction", status: "Pending" },
    { day: "Friday", topic: "Quiz Practice", status: "Pending" },
    { day: "Saturday", topic: "Revision", status: "Pending" }
  ],
  assessment: {
    question: "Explain how NLP helps in personalized learning.",
    submitted: false,
    answer: "",
    nlp_analysis: null
  },
  recommendations: {
    video: "NLP Basics and Tokenization Tutorial",
    notes: "Text Preprocessing & Stop Words Reference Guide",
    practice: "10 Key Quiz Questions on Text Vectorization",
    focus_topic: "Feature Extraction & Tf-Idf"
  },
  report: {
    strong_area: "Programming",
    weak_area: "Data Analysis",
    improvement_pct: 18,
    final_status: "Excellent"
  },
  charts: {
    performance_over_time: [
      { week: "Week 1", score: 65 },
      { week: "Week 2", score: 70 },
      { week: "Week 3", score: 78 },
      { week: "Week 4", score: 82 },
      { week: "Week 5", score: 87 }
    ],
    subject_marks: [
      { subject: "Mathematics", marks: 72 },
      { subject: "NLP Concepts", marks: 65 },
      { subject: "Machine Learning", marks: 88 },
      { subject: "Python Coding", marks: 92 },
      { subject: "Data Analysis", marks: 78 }
    ],
    learning_trends: [
      { month: "Jan", progress: 20 },
      { month: "Feb", progress: 40 },
      { month: "Mar", progress: 55 },
      { month: "Apr", progress: 70 },
      { month: "May", progress: 75 }
    ],
    strengths_weaknesses: [
      { name: "Python Programming", value: 40 },
      { name: "Machine Learning", value: 30 },
      { name: "NLP Preprocessing", value: 15 },
      { name: "Statistical Analysis", value: 15 }
    ]
  },
  chat_history: [
    { sender: "ai", message: "Hi Mogana Priya! I am your AI learning assistant. How can I help you today?" }
  ]
};

// Flags if we are in mock mode
export let isBackendOffline = false;

function setBackendOffline(status) {
  isBackendOffline = status;
}

// Wrapper to handle API calls with silent fallback
const apiCall = async (method, url, data = null) => {
  if (isBackendOffline) {
    return handleMock(url, method, data);
  }
  try {
    const response = await client({ method, url, data });
    return response.data;
  } catch (error) {
    console.warn(`API error at ${url}, falling back to mock mode:`, error.message);
    if (!error.response) {
      setBackendOffline(true);
      // Raise custom event so components can update if they need to show "Offline mode" banner
      window.dispatchEvent(new Event('backend-status-change'));
      return handleMock(url, method, data);
    }
    throw error;
  }
};

const handleMock = (url, method, data) => {
  // Simple router for mocks
  if (url === '/learning') {
    return { ...mockDb };
  }
  
  if (url === '/auth/login') {
    const { email, password } = data;
    if (email.toLowerCase().trim() === mockDb.student.email.toLowerCase() && password === mockDb.student.password) {
      return {
        success: true,
        message: "Login successful",
        student: {
          name: mockDb.student.name,
          email: mockDb.student.email,
          course: mockDb.student.course
        }
      };
    }
    throw { response: { data: { success: false, message: "Invalid email or password" } } };
  }

  if (url === '/student/profile') {
    if (method === 'POST') {
      if (data.name) mockDb.student.name = data.name;
      if (data.email) mockDb.student.email = data.email;
      if (data.course) mockDb.student.course = data.course;
      if (data.learning_level) mockDb.student.learning_level = data.learning_level;
      if (data.goal) mockDb.student.goal = data.goal;
      if (data.skills) {
        mockDb.student.skills = Array.isArray(data.skills) 
          ? data.skills 
          : data.skills.split(',').map(s => s.trim());
      }
      return { success: true, student: mockDb.student };
    }
    return mockDb.student;
  }

  if (url === '/student/dashboard') {
    return mockDb.dashboard;
  }

  if (url === '/student/assessment') {
    if (method === 'POST') {
      const answer = data.answer || '';
      const answer_lower = answer.toLowerCase();
      
      const keywords_to_check = {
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
      };
      
      let found_keywords = [];
      for (const [kw, label] of Object.entries(keywords_to_check)) {
        if (answer_lower.includes(kw)) {
          found_keywords.append ? found_keywords.append(label) : found_keywords.push(label);
        }
      }
      
      const word_count = answer.split(/\s+/).filter(Boolean).length;
      const base_score = 40;
      const keyword_score = found_keywords.length * 5;
      const length_score = Math.min(word_count, 100) / 4.0;
      const accuracy = Math.min(Math.floor(base_score + keyword_score + length_score), 100);
      const grammar = Math.floor(Math.random() * 12) + 85;
      const concept_score = accuracy >= 90 ? "Excellent" : accuracy >= 78 ? "Good" : accuracy >= 60 ? "Fair" : "Needs Improvement";
      
      const nlp_analysis = {
        keywords: found_keywords.slice(0, 4).length ? found_keywords.slice(0, 4) : ["Learning", "AI", "Education"],
        accuracy,
        concept_score,
        grammar
      };
      
      mockDb.assessment.answer = answer;
      mockDb.assessment.submitted = true;
      mockDb.assessment.nlp_analysis = nlp_analysis;
      
      // Update stats dynamically
      mockDb.dashboard.learning_score = Math.floor((mockDb.dashboard.learning_score + accuracy) / 2);
      mockDb.dashboard.completed_topics += 1;
      mockDb.dashboard.ai_status = accuracy >= 85 ? "Accelerated" : "Steadily Improving";
      
      mockDb.progress.learning_accuracy = Math.floor((mockDb.progress.learning_accuracy + accuracy) / 2);
      mockDb.progress.topic_completion = Math.min(mockDb.progress.topic_completion + 3, 100);
      mockDb.progress.quiz_performance = Math.floor((mockDb.progress.quiz_performance + grammar) / 2);
      mockDb.progress.study_consistency = Math.min(mockDb.progress.study_consistency + 5, 100);
      
      // Remove weak areas
      if (answer_lower.includes("nlp") && mockDb.dashboard.weak_areas.includes("Feature Extraction")) {
        mockDb.dashboard.weak_areas = mockDb.dashboard.weak_areas.filter(a => a !== "Feature Extraction");
      }
      if (answer_lower.includes("personal") && mockDb.dashboard.weak_areas.includes("Tokenization")) {
        mockDb.dashboard.weak_areas = mockDb.dashboard.weak_areas.filter(a => a !== "Tokenization");
      }
      if (mockDb.dashboard.weak_areas.length === 0) {
        mockDb.dashboard.weak_areas.push("Advanced Transformers");
      }
      
      // Update charts weekly values
      mockDb.charts.performance_over_time.push({
        week: `Week ${mockDb.charts.performance_over_time.length + 1}`,
        score: mockDb.dashboard.learning_score
      });
      mockDb.charts.learning_trends.push({
        month: "Next",
        progress: mockDb.progress.topic_completion
      });

      // Update recommendations
      if (accuracy >= 88) {
        mockDb.recommendations = {
          video: "Transformers & Attention Mechanism Deep Dive",
          notes: "Advanced Sequence-to-Sequence Modeling Notes",
          practice: "NLP Sentiment Classifier Lab",
          focus_topic: "Attention Mechanism"
        };
      } else if (accuracy >= 75) {
        mockDb.recommendations = {
          video: "NLP Basics and Tokenization Tutorial",
          notes: "Text Preprocessing & Stop Words Reference Guide",
          practice: "10 Key Quiz Questions on Text Vectorization",
          focus_topic: "Feature Extraction & Tf-Idf"
        };
      } else {
        mockDb.recommendations = {
          video: "Introduction to Natural Language Processing",
          notes: "Basic Linguistics & Python Strings Guide",
          practice: "Linguistic Grammar Rules & POS Tagging Exercise",
          focus_topic: "Basic Tokenization"
        };
      }

      return {
        success: true,
        nlp_analysis,
        dashboard_updates: mockDb.dashboard
      };
    }
    return mockDb.assessment;
  }

  if (url === '/student/recommendations') {
    return mockDb.recommendations;
  }

  if (url === '/student/study-plan') {
    return mockDb.study_plan;
  }

  if (url === '/student/chat') {
    const { message } = data;
    const msg_lower = message.toLowerCase();
    let reply = "";
    
    if (msg_lower.includes("token")) {
      reply = "Tokenization is the process of breaking a stream of text into smaller meaningful units called tokens (like words or subwords). It is the vital starting point for text preprocessing.";
    } else if (msg_lower.includes("stop word")) {
      reply = "Stop words are high-frequency words (e.g., 'and', 'the', 'is') that carry very little semantic weight. We filter them out during NLP preprocessing to focus on the essential terms.";
    } else if (msg_lower.includes("feature extraction") || msg_lower.includes("vector") || msg_lower.includes("tf-idf")) {
      reply = "Feature extraction converts unstructured text into numerical vectors that machine learning models can understand. Techniques include TF-IDF (which measures keyword importance relative to a document collection) and word embeddings.";
    } else if (msg_lower.includes("nlp") || msg_lower.includes("natural language")) {
      reply = "NLP (Natural Language Processing) is a subfield of AI focused on enabling computers to read, decipher, and make sense of human languages. Applications include translation, chatbots, and sentiment analysis.";
    } else if (msg_lower.includes("python") || msg_lower.includes("code") || msg_lower.includes("library")) {
      reply = "Python is the primary language for AI/NLP. You can use standard libraries like NLTK, spaCy, and Hugging Face Transformers to implement advanced text analysis with very few lines of code.";
    } else if (msg_lower.includes("recommend") || msg_lower.includes("study")) {
      reply = "I recommend checking out the recommendations screen to see curated notes/videos, and following the weekly AI Study Plan to improve steadily.";
    } else if (msg_lower === "hi" || msg_lower.includes("hello") || msg_lower.includes("hey")) {
      reply = `Hello ${mockDb.student.name}! I'm your AI learning tutor. Ask me any question about NLP, tokenization, study tips, or features, and I'll explain them to you.`;
    } else {
      reply = "That's a great question! In personalized learning, understanding these concepts helps tailor curriculum pathways. Try asking about 'tokenization', 'stop words', 'feature extraction', or 'NLP basics' for specific deep dives!";
    }

    mockDb.chat_history.push({ sender: "user", message });
    mockDb.chat_history.push({ sender: "ai", message: reply });
    
    return {
      reply,
      chat_history: mockDb.chat_history
    };
  }

  if (url === '/student/report') {
    return mockDb.report;
  }

  return {};
};

// API Services
export const getLearningData = () => apiCall('GET', '/learning');
export const loginUser = (email, password) => apiCall('POST', '/auth/login', { email, password });
export const updateProfile = (profileData) => apiCall('POST', '/student/profile', profileData);
export const submitAssessment = (answer) => apiCall('POST', '/student/assessment', { answer });
export const getRecommendations = () => apiCall('GET', '/student/recommendations');
export const sendChatMessage = (message) => apiCall('POST', '/student/chat', { message });

export const checkBackendStatus = async () => {
  try {
    await axios.get(`${API_BASE_URL}/student/profile`, { timeout: 2000 });
    setBackendOffline(false);
    window.dispatchEvent(new Event('backend-status-change'));
    return true;
  } catch (err) {
    setBackendOffline(true);
    window.dispatchEvent(new Event('backend-status-change'));
    return false;
  }
};
