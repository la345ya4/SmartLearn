// PAGE NAVIGATION
function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    if (pageId === "dashboard") {
        loadDashboard();
    }

    if (pageId === "profile") {
        loadProfile();
    }
}

// STUDENT REGISTRATION
async function registerStudent(event) {
    event.preventDefault();

    const name = document.getElementById("regName").value;
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPassword").value;

    const student = { name, email, password };

    const res = await fetch("http://localhost:3000/api/register", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(student)
});
const data = await res.json();
if (!res.ok) {
  alert(data.message);
  return;
}

    alert("Registration successful!");

    event.target.reset();
    showPage("login");
}

// STUDENT LOGIN
async function loginStudent(event) {
  event.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  const res = await fetch("http://localhost:3000/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: email, password: password })
  });
  const data = await res.json();
  if (!res.ok) {
    alert(data.message || "Invalid email or password!");
    return;
  }
  alert("Login successful!");
  localStorage.setItem("student", JSON.stringify({ name: data.name, email: data.email, studentId: data.studentId }));
  loadDashboard();
  showPage("dashboard");
}

// DASHBOARD
function loadDashboard() {
    const student = JSON.parse(localStorage.getItem("student"));
    const displayName = student.name || student.full_name || student.fullName || "Student";

    if (student) {
        document.getElementById("welcome").innerText =
            "Welcome " + displayName + "!";

        document.getElementById("profileName").innerText =
            "Name: " + displayName;

        document.getElementById("profileEmail").innerText =
            "Email: " + student.email;
    }

    const score = localStorage.getItem("score") || 0;

    document.getElementById("score").innerText = score;

    const progress = localStorage.getItem("progress") || 0;

    document.getElementById("progress").innerText =
        progress + "%";
}

// LOGOUT
function logout() {
    localStorage.removeItem("student");

    localStorage.removeItem("loggedIn");

    showPage("login");
}

// COURSE ENROLLMENT
function enroll(course) {
    let courses = JSON.parse(
        localStorage.getItem("courses") || "[]"
    );

    if (courses.includes(course)) {
        alert("You are already enrolled!");
        return;
    }

    courses.push(course);

    localStorage.setItem("courses", JSON.stringify(courses));

    displayCourses();

    alert("Successfully enrolled in " + course);
}

// DISPLAY COURSES
function displayCourses() {
    const courses = JSON.parse(
        localStorage.getItem("courses") || "[]"
    );

    const list = document.getElementById("courseList");

    list.innerHTML = "";

    courses.forEach(course => {
        const item = document.createElement("li");
        item.textContent = course;
        list.appendChild(item);
    });
}

displayCourses();

// STUDY MATERIALS
function readMaterial(subject) {
    const notes = {
        html: "HTML is used to create the structure of web pages. It uses tags like h1, p, img and a.",

        css: "CSS is used to style web pages. It controls colours, fonts, layouts and spacing.",

        javascript: "JavaScript is used to make websites interactive. It supports functions, events and dynamic content.",

        python: "Python is a simple programming language used in web development, AI and data science."
    };

    document.getElementById("notesContent").innerHTML =
        "<h3>" + subject.toUpperCase() +
        " Notes</h3><p>" + notes[subject] + "</p>";
}

// QUIZ QUESTIONS
const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which language is used for styling websites?",
        options: ["Python", "CSS", "Java"],
        answer: 1
    },
    {
        question: "Which language makes websites interactive?",
        options: ["HTML", "CSS", "JavaScript"],
        answer: 2
    },
    {
        question: "Which language is popular for AI development?",
        options: ["Python", "HTML", "CSS"],
        answer: 0
    }
];

let currentQuestion = 0;
let quizScore = 0;
let answered = false;

function nextQuestion() {
    if (currentQuestion === 0 && !answered) {
        quizScore = 0;
    }

    if (answered) {
        currentQuestion++;
    }

    if (currentQuestion >= questions.length) {
        finishQuiz();
        return;
    }

    answered = false;

    const q = questions[currentQuestion];

    document.getElementById("question").innerText =
        q.question;

    document.getElementById("options").innerHTML = "";

    document.getElementById("feedback").innerText = "";

    q.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.innerText = option;

        button.onclick = () => checkAnswer(index);

        document.getElementById("options").appendChild(button);
    });

    document.getElementById("nextButton").innerText = "Next";
    document.getElementById("nextButton").disabled = true;
}

function checkAnswer(selected) {
    if (answered) return;

    answered = true;

    const correct = questions[currentQuestion].answer;

    if (selected === correct) {
        quizScore++;
        document.getElementById("feedback").innerText =
            "Correct Answer!";
    } else {
        document.getElementById("feedback").innerText =
            "Wrong! Correct answer: " +
            questions[currentQuestion].options[correct];
    }

    document.getElementById("nextButton").disabled = false;
}

function finishQuiz() {
    document.getElementById("question").innerText =
        "Quiz Completed!";

    document.getElementById("options").innerHTML = "";

    document.getElementById("feedback").innerText = "";

    document.getElementById("quizResult").innerText =
        "Your Score: " + quizScore + "/" + questions.length;

    const percentage = Math.round(
        (quizScore / questions.length) * 100
    );

    localStorage.setItem("score", quizScore);
    localStorage.setItem("progress", percentage);

    document.getElementById("nextButton").innerText =
        "Try Again";

    currentQuestion = 0;
    answered = false;

    document.getElementById("nextButton").onclick = function() {
        document.getElementById("quizResult").innerText = "";
        this.onclick = nextQuestion;
        nextQuestion();
    };
}

// AI CHATBOT DEMO
function sendMessage() {
    const input = document.getElementById("userMessage");

    const message = input.value.trim();

    if (message === "") {
        alert("Please enter a question!");
        return;
    }

    const chat = document.getElementById("chatMessages");

    const userMessage = document.createElement("p");
    userMessage.className = "user-message";
    userMessage.innerText = message;

    chat.appendChild(userMessage);

    const botMessage = document.createElement("p");
    botMessage.className = "bot-message";

    const text = message.toLowerCase();

    if (text.includes("html")) {
        botMessage.innerText =
            "HTML is used to create the structure of websites.";

    } else if (text.includes("css")) {
        botMessage.innerText =
            "CSS is used to design and style websites.";

    } else if (text.includes("javascript")) {
        botMessage.innerText =
            "JavaScript makes websites interactive.";

    } else if (text.includes("python")) {
        botMessage.innerText =
            "Python is a popular programming language used in AI and web development.";

    } else {
        botMessage.innerText =
            "I am currently a demo learning assistant. Please ask about HTML, CSS, JavaScript or Python.";
    }

    chat.appendChild(botMessage);

    input.value = "";

    chat.scrollTop = chat.scrollHeight;
}

// PROFILE
function loadProfile() {
    const student = JSON.parse(localStorage.getItem("student"));

    if (student) {
        document.getElementById("profileDetails").innerText =
            "Name: " + student.name +
            "\nEmail: " + student.email;
    }
}