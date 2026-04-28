/*
    AI Productivity Coach JavaScript

    This file contains well-commented code for the final project.
    The AI concepts are simulated with JavaScript logic so the app can run
    on GitHub Pages without needing a paid API key.
*/

let lastTasks = [];
let improvementCount = 0;

// This function uses simple NLP-style processing.
// It reads the user's written goals and separates them into task items.
function processNaturalLanguage(goalText) {
    let cleanedText = goalText.trim();

    if (cleanedText === "") {
        return ["Review priorities", "Complete one important task", "Take a short break"];
    }

    // Split by commas, periods, or the word "and" to create task chunks.
    let tasks = cleanedText
        .replace(/ and /gi, ",")
        .split(/[,.\n]+/)
        .map(task => task.trim())
        .filter(task => task.length > 0);

    return tasks.length > 0 ? tasks : [cleanedText];
}

// This function simulates sentiment analysis.
// It checks the user's mood and keywords to decide if the user needs encouragement.
function analyzeSentiment(goalText, mood) {
    let text = goalText.toLowerCase();
    let negativeWords = ["stressed", "tired", "overwhelmed", "sad", "angry", "busy", "hard"];
    let positiveWords = ["happy", "focused", "ready", "excited", "good", "motivated"];

    let negativeScore = negativeWords.filter(word => text.includes(word)).length;
    let positiveScore = positiveWords.filter(word => text.includes(word)).length;

    if (["tired", "stressed", "overwhelmed"].includes(mood)) {
        negativeScore += 2;
    }

    if (["happy", "focused"].includes(mood)) {
        positiveScore += 2;
    }

    if (negativeScore > positiveScore) {
        return "Needs Support";
    } else if (positiveScore > negativeScore) {
        return "Positive";
    } else {
        return "Neutral";
    }
}

// This function represents the Motivation AI employee.
// It creates a message based on the user's sentiment.
function createMotivation(sentiment, mood) {
    if (sentiment === "Needs Support") {
        return "You do not have to finish everything at once. Start with one small task, take breaks, and keep moving forward.";
    }

    if (sentiment === "Positive") {
        return "You already have good momentum. Use that energy to finish your most important task first.";
    }

    return "Stay steady and keep the plan simple. A clear schedule makes the day easier to manage.";
}

// This function simulates a genetic algorithm.
// The app creates multiple possible plan styles and selects the strongest option.
function chooseBestPlan(tasks, hours, sentiment) {
    let possiblePlans = [
        {
            name: "Balanced Plan",
            score: sentiment === "Needs Support" ? 90 : 75,
            breakStyle: "short breaks after each task"
        },
        {
            name: "Deep Focus Plan",
            score: sentiment === "Positive" ? 92 : 70,
            breakStyle: "longer focus blocks"
        },
        {
            name: "Quick Win Plan",
            score: tasks.length > 3 ? 88 : 72,
            breakStyle: "small tasks first"
        }
    ];

    possiblePlans.sort((a, b) => b.score - a.score);
    return possiblePlans[0];
}

// This function builds the visible schedule.
function buildSchedule(tasks, hours, bestPlan) {
    let totalMinutes = hours * 60;
    let breakMinutes = Math.max(10, tasks.length * 8);
    let workMinutes = Math.max(20, Math.floor((totalMinutes - breakMinutes) / tasks.length));

    let scheduleHTML = "";

    tasks.forEach((task, index) => {
        scheduleHTML += `
            <div class="schedule-item">
                <strong>Step ${index + 1}:</strong> ${capitalizeTask(task)}
                <br>
                <span>Recommended time: ${workMinutes} minutes</span>
            </div>
        `;
    });

    scheduleHTML += `
        <div class="schedule-item">
            <strong>Break Strategy:</strong> Use ${bestPlan.breakStyle}.
        </div>
    `;

    return scheduleHTML;
}

// This helper function makes tasks look cleaner.
function capitalizeTask(task) {
    return task.charAt(0).toUpperCase() + task.slice(1);
}

// Main app function.
// This runs when the user clicks Generate Plan.
function generatePlan() {
    let goalText = document.getElementById("goals").value;
    let mood = document.getElementById("mood").value;
    let hours = parseInt(document.getElementById("time").value);
    let result = document.getElementById("result");

    if (isNaN(hours) || hours < 1) {
        result.innerHTML = "<p>Please enter at least 1 hour.</p>";
        return;
    }

    let tasks = processNaturalLanguage(goalText);
    let sentiment = analyzeSentiment(goalText, mood);
    let motivation = createMotivation(sentiment, mood);
    let bestPlan = chooseBestPlan(tasks, hours, sentiment);

    lastTasks = tasks;
    improvementCount = 0;

    result.innerHTML = `
        <div class="plan-box">
            <h3>${bestPlan.name}</h3>
            <span class="badge">NLP Used</span>
            <span class="badge">Sentiment: ${sentiment}</span>
            <span class="badge">Genetic Algorithm: ${bestPlan.score}% Fit</span>

            <h4>Motivation AI Message</h4>
            <p>${motivation}</p>

            <h4>Planner AI Schedule</h4>
            ${buildSchedule(tasks, hours, bestPlan)}

            <h4>Optimization AI Suggestion</h4>
            <p>Start with the task that feels easiest, then move into the most important task while your focus is higher.</p>
        </div>
    `;
}

// This function simulates reinforcement learning.
// When the user clicks Improve Plan, the system "learns" and adjusts the output.
function improvePlan() {
    let result = document.getElementById("result");

    if (lastTasks.length === 0) {
        result.innerHTML = "<p>Please generate a plan first before improving it.</p>";
        return;
    }

    improvementCount++;

    let improvementMessage = "";

    if (improvementCount === 1) {
        improvementMessage = "Learning AI improved the plan by adding shorter work blocks and more realistic breaks.";
    } else if (improvementCount === 2) {
        improvementMessage = "Learning AI noticed repeated feedback and now recommends starting with the easiest task first.";
    } else {
        improvementMessage = "Learning AI has optimized the plan again by lowering pressure and focusing on consistency.";
    }

    result.innerHTML += `
        <div class="plan-box">
            <h3>Reinforcement Learning Update ${improvementCount}</h3>
            <span class="badge">Feedback Used</span>
            <span class="badge">Plan Improved</span>
            <p>${improvementMessage}</p>
        </div>
    `;
}

// Clears the input and result area.
function clearPlan() {
    document.getElementById("goals").value = "";
    document.getElementById("mood").value = "focused";
    document.getElementById("time").value = 4;
    document.getElementById("result").innerHTML = '<p class="empty-state">Your plan will appear here after you click Generate Plan.</p>';
    lastTasks = [];
    improvementCount = 0;
}
