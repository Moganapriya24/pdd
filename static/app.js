// GLOBAL STATE
let isLoggedIn = false;
let studentName = "";

// INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
    // Check if session exists (simplified local storage check for SPA persistence)
    const storedUser = localStorage.getItem("studentUser");
    if (storedUser) {
        const user = JSON.parse(storedUser);
        isLoggedIn = true;
        studentName = user.name;
        document.getElementById("user-pill").style.display = "flex";
        document.getElementById("header-user-name").textContent = studentName;
        document.getElementById("topnav").style.display = "flex";
        showScreen(2); // Redirect to dashboard
    } else {
        showScreen(1); // Show login
    }
});

// ROUTING / SCREEN MANAGEMENT
function showScreen(screenNum) {
    // Hide all screens
    const screens = document.querySelectorAll(".screen");
    screens.forEach(screen => {
        screen.classList.remove("active");
    });
    
    // Show target screen
    const targetScreen = document.getElementById("screen" + screenNum);
    if (targetScreen) {
        targetScreen.classList.add("active");
    }
    
    // Manage active tab in navigation
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
        link.classList.remove("active-tab");
    });
    
    const activeNavLink = document.getElementById("nav-btn-" + screenNum);
    if (activeNavLink) {
        activeNavLink.classList.add("active-tab");
    }
    
    // Fetch data relevant to the active screen
    if (isLoggedIn) {
        triggerDataFetch(screenNum);
    }
}

// ROUTE SPECIFIC FETCH LOGIC
function triggerDataFetch(screenNum) {
    switch (screenNum) {
        case 2:
            fetchDashboard();
            break;
        case 3:
            fetchProfile();
            break;
        case 5:
            fetchNLPAnalysis();
            break;
        case 6:
            fetchRecommendations();
            break;
        case 7:
            fetchStudyPlan();
            break;
        case 8:
            fetchProgress();
            break;
        case 9:
            fetchChatHistory();
            break;
        case 10:
            fetchReport();
            break;
    }
}

// API REQUESTS

// Auth: Login
async function login() {
    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value.trim();
    const errorDiv = document.getElementById("login-error");
    
    errorDiv.style.display = "none";
    
    try {
        const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (response.ok && data.success) {
            isLoggedIn = true;
            studentName = data.student.name;
            
            // Save state
            localStorage.setItem("studentUser", JSON.stringify(data.student));
            
            // UI Toggle
            document.getElementById("user-pill").style.display = "flex";
            document.getElementById("header-user-name").textContent = studentName;
            document.getElementById("topnav").style.display = "flex";
            
            showScreen(2); // Go to Dashboard
        } else {
            errorDiv.textContent = data.message || "Invalid credentials";
            errorDiv.style.display = "block";
        }
    } catch (err) {
        console.error("Login Error:", err);
        errorDiv.textContent = "Server Connection Error";
        errorDiv.style.display = "block";
    }
}

// Auth: Logout
function logout() {
    isLoggedIn = false;
    studentName = "";
    localStorage.removeItem("studentUser");
    
    // Hide top bar features
    document.getElementById("user-pill").style.display = "none";
    document.getElementById("topnav").style.display = "none";
    
    // Clean fields
    document.getElementById("login-password").value = "";
    document.getElementById("assessment-answer").value = "";
    
    showScreen(1);
}

// Data Fetch: Dashboard
async function fetchDashboard() {
    try {
        const response = await fetch("/api/student/dashboard");
        if (response.ok) {
            const data = await response.json();
            document.getElementById("db-learning-score").textContent = data.learning_score + "%";
            document.getElementById("db-completed-topics").textContent = data.completed_topics + " Topics";
            document.getElementById("db-ai-status").textContent = data.ai_status;
            
            // Load tags
            const tagsContainer = document.getElementById("db-weak-areas");
            tagsContainer.innerHTML = "";
            data.weak_areas.forEach(area => {
                const tag = document.createElement("span");
                tag.className = "tag-badge";
                tag.textContent = area;
                tagsContainer.appendChild(tag);
            });
        }
    } catch (err) {
        console.error("Dashboard Fetch Error:", err);
    }
}

// Data Fetch: Profile
async function fetchProfile() {
    try {
        const response = await fetch("/api/student/profile");
        if (response.ok) {
            const data = await response.json();
            document.getElementById("prof-name").textContent = data.name;
            document.getElementById("prof-course").textContent = data.course;
            document.getElementById("prof-level").textContent = data.learning_level;
            document.getElementById("prof-rank").textContent = data.rank;
            document.getElementById("prof-mode").textContent = data.learning_mode;
            
            // Set inputs
            document.getElementById("prof-goal-input").value = data.goal;
            document.getElementById("prof-skills-input").value = data.skills.join(", ");
        }
    } catch (err) {
        console.error("Profile Fetch Error:", err);
    }
}

// Profile update
async function updateProfile() {
    const goal = document.getElementById("prof-goal-input").value.trim();
    const skills = document.getElementById("prof-skills-input").value.trim();
    
    try {
        const response = await fetch("/api/student/profile", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ goal, skills })
        });
        if (response.ok) {
            alert("Goals and skills successfully updated!");
            fetchProfile();
        }
    } catch (err) {
        console.error("Profile Save Error:", err);
    }
}

// Submission: Assessment
async function submitAssessment() {
    const answer = document.getElementById("assessment-answer").value.trim();
    const statusMsg = document.getElementById("assessment-status");
    
    statusMsg.style.display = "none";
    statusMsg.className = "status-msg";
    
    if (!answer) {
        statusMsg.textContent = "Please type your assessment response.";
        statusMsg.className = "status-msg error";
        statusMsg.style.display = "block";
        return;
    }
    
    try {
        statusMsg.textContent = "Analyzing response using NLP...";
        statusMsg.className = "status-msg success";
        statusMsg.style.display = "block";
        
        const response = await fetch("/api/student/assessment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ answer })
        });
        
        const data = await response.json();
        
        if (response.ok && data.success) {
            statusMsg.textContent = "NLP grading completed! Loading report card...";
            setTimeout(() => {
                showScreen(5); // Transition to NLP results page
            }, 1000);
        } else {
            statusMsg.textContent = data.message || "Assessment grading failed.";
            statusMsg.className = "status-msg error";
        }
    } catch (err) {
        console.error("Assessment Error:", err);
        statusMsg.textContent = "Error communicating with NLP engine.";
        statusMsg.className = "status-msg error";
    }
}

// Data Fetch: NLP Analysis Screen
async function fetchNLPAnalysis() {
    try {
        const response = await fetch("/api/student/assessment");
        if (response.ok) {
            let data = await response.json();
            
            // If not submitted yet, run a default grade calculation to populate it
            if (!data.submitted || !data.nlp_analysis) {
                const postResponse = await fetch("/api/student/assessment", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ answer: "Explain how NLP helps in personalized learning. It uses language modeling to personalize curriculum, adapt questions to student skills, and give real-time tutor chatbot feedback." })
                });
                if (postResponse.ok) {
                    const postData = await postResponse.json();
                    data.nlp_analysis = postData.nlp_analysis;
                }
            }
            
            const analysis = data.nlp_analysis;
            if (analysis) {
                document.getElementById("nlp-accuracy").textContent = analysis.accuracy + "%";
                document.getElementById("nlp-concept-score").textContent = analysis.concept_score;
                document.getElementById("nlp-grammar").textContent = analysis.grammar + "%";
                
                const keywordsContainer = document.getElementById("nlp-keywords");
                keywordsContainer.innerHTML = "";
                analysis.keywords.forEach(kw => {
                    const badge = document.createElement("span");
                    badge.className = "tag-badge";
                    badge.textContent = kw;
                    keywordsContainer.appendChild(badge);
                });
            }
        }
    } catch (err) {
        console.error("NLP Analysis Fetch Error:", err);
    }
}

// Data Fetch: Recommendations
async function fetchRecommendations() {
    try {
        const response = await fetch("/api/student/recommendations");
        if (response.ok) {
            const data = await response.json();
            document.getElementById("rec-video").textContent = data.video;
            document.getElementById("rec-notes").textContent = data.notes;
            document.getElementById("rec-practice").textContent = data.practice;
            document.getElementById("rec-focus").textContent = data.focus_topic;
        }
    } catch (err) {
        console.error("Recommendations Fetch Error:", err);
    }
}

// Data Fetch: Study Plan
async function fetchStudyPlan() {
    try {
        const response = await fetch("/api/student/study-plan");
        if (response.ok) {
            const data = await response.json();
            const container = document.getElementById("study-plan-container");
            container.innerHTML = "";
            
            data.forEach(dayPlan => {
                const statusClass = dayPlan.status.toLowerCase().replace(" ", "");
                const statusIndicatorClass = `stat-${statusClass}`;
                
                const card = document.createElement("div");
                card.className = `study-day-card status-${statusClass}`;
                card.innerHTML = `
                    <div>
                        <h4>${dayPlan.day}</h4>
                        <p>${dayPlan.topic}</p>
                    </div>
                    <span class="status-indicator ${statusIndicatorClass}">${dayPlan.status}</span>
                `;
                container.appendChild(card);
            });
        }
    } catch (err) {
        console.error("Study Plan Fetch Error:", err);
    }
}

// Data Fetch: Progress Tracking (with bar width animations)
async function fetchProgress() {
    try {
        const response = await fetch("/api/student/progress");
        if (response.ok) {
            const data = await response.json();
            
            // Animate bar indicators
            animateBar("prog-accuracy", data.learning_accuracy);
            animateBar("prog-completion", data.topic_completion);
            animateBar("prog-quiz", data.quiz_performance);
            animateBar("prog-consistency", data.study_consistency);
        }
    } catch (err) {
        console.error("Progress Fetch Error:", err);
    }
}

function animateBar(prefix, targetVal) {
    document.getElementById(`${prefix}-val`).textContent = targetVal + "%";
    
    // Trigger CSS width transition
    const bar = document.getElementById(`${prefix}-bar`);
    bar.style.width = "0%";
    setTimeout(() => {
        bar.style.width = targetVal + "%";
    }, 100);
}

// Data Fetch: AI Chat History
async function fetchChatHistory() {
    try {
        // For simple setup, we use a default chat prompt.
        // History is stored in DB. We fetch list of historical queries.
        // However, we only need to query the chat API when user inputs messages.
        // We will seed the chat history locally on screen enter.
        const container = document.getElementById("chat-history-container");
        if (container.children.length === 0) {
            container.innerHTML = `
                <div class="chat-bubble ai">Hi Mogana Priya! I'm your AI learning tutor. Ask me any question about NLP, tokenization, study tips, or features, and I'll explain them to you.</div>
            `;
        }
        scrollChatToBottom();
    } catch (err) {
        console.error("Chat Fetch Error:", err);
    }
}

// Send Message to Chat API
async function sendChatMessage() {
    const inputField = document.getElementById("chat-input-msg");
    const message = inputField.value.trim();
    if (!message) return;
    
    const container = document.getElementById("chat-history-container");
    
    // 1. Add user bubble
    const userBubble = document.createElement("div");
    userBubble.className = "chat-bubble user";
    userBubble.textContent = message;
    container.appendChild(userBubble);
    
    inputField.value = "";
    scrollChatToBottom();
    
    // 2. Add typing indicator
    const typingBubble = document.createElement("div");
    typingBubble.className = "chat-bubble ai";
    typingBubble.innerHTML = "<em>AI is thinking...</em>";
    container.appendChild(typingBubble);
    scrollChatToBottom();
    
    try {
        const response = await fetch("/api/student/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message })
        });
        
        const data = await response.json();
        
        // Remove typing indicator
        container.removeChild(typingBubble);
        
        // 3. Add AI reply bubble
        if (response.ok) {
            const aiBubble = document.createElement("div");
            aiBubble.className = "chat-bubble ai";
            aiBubble.textContent = data.reply;
            container.appendChild(aiBubble);
        } else {
            const errorBubble = document.createElement("div");
            errorBubble.className = "chat-bubble ai";
            errorBubble.textContent = "Sorry, I am facing an issue understanding you right now.";
            container.appendChild(errorBubble);
        }
        scrollChatToBottom();
    } catch (err) {
        console.error("Chat Error:", err);
        container.removeChild(typingBubble);
        const errorBubble = document.createElement("div");
        errorBubble.className = "chat-bubble ai";
        errorBubble.textContent = "Could not connect to AI server.";
        container.appendChild(errorBubble);
        scrollChatToBottom();
    }
}

function scrollChatToBottom() {
    const container = document.getElementById("chat-history-container");
    container.scrollTop = container.scrollHeight;
}

// Data Fetch: Final Report Card
async function fetchReport() {
    try {
        const response = await fetch("/api/student/report");
        if (response.ok) {
            const data = await response.json();
            document.getElementById("rep-strong").textContent = data.strong_area;
            document.getElementById("rep-weak").textContent = data.weak_area;
            document.getElementById("rep-improvement").textContent = data.improvement_pct + "%";
            document.getElementById("rep-status").textContent = data.final_status;
        }
    } catch (err) {
        console.error("Report Fetch Error:", err);
    }
}
