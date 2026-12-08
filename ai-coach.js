/* AI Coach client: sends only a bounded, relevant snapshot of tracker data. */
const AI_CHAT_KEY = "fitnessTrackerAICoachChatV1";
const AI_PROFILE_KEY = "fitnessTrackerAICoachProfileV1";
const DEFAULT_AI_PROFILE = {
  goal: "Build muscle and strength",
  experience: "Intermediate",
  equipment: "Dumbbells, bodyweight",
  daysPerWeek: "4"
};

function loadAICoachProfile() {
  try { return {...DEFAULT_AI_PROFILE, ...JSON.parse(localStorage.getItem(AI_PROFILE_KEY) || "{}")}; }
  catch (_) { return {...DEFAULT_AI_PROFILE}; }
}
function saveAICoachProfile() {
  const profile = {
    goal: document.getElementById("coachGoal").value,
    experience: document.getElementById("coachExperience").value,
    equipment: document.getElementById("coachEquipment").value.trim().slice(0,500),
    daysPerWeek: document.getElementById("coachDays").value
  };
  localStorage.setItem(AI_PROFILE_KEY, JSON.stringify(profile));
  document.getElementById("coachProfileStatus").textContent = "Coaching profile saved on this device.";
  return profile;
}
function hydrateAICoachProfile() {
  const p = loadAICoachProfile();
  document.getElementById("coachGoal").value = p.goal;
  document.getElementById("coachExperience").value = p.experience;
  document.getElementById("coachEquipment").value = p.equipment;
  document.getElementById("coachDays").value = p.daysPerWeek;
}
function saveAICoachProfile() { saveAICoachProfileImpl(); }
function saveAICoachProfileImpl() {
  const p = {
    goal: document.getElementById("coachGoal").value,
    experience: document.getElementById("coachExperience").value,
    equipment: document.getElementById("coachEquipment").value.trim().slice(0,500),
    daysPerWeek: document.getElementById("coachDays").value
  };
  localStorage.setItem(AI_PROFILE_KEY, JSON.stringify(p));
  document.getElementById("coachProfileStatus").textContent = "Coaching profile saved on this device.";
}
function getAIChat() {
  try {
    const x = JSON.parse(localStorage.getItem(AI_CHAT_KEY) || "[]");
    return Array.isArray(x) ? x.slice(-12) : [];
  } catch (_) { return []; }
}
function saveAIChat(messages) {
  localStorage.setItem(AI_CHAT_KEY, JSON.stringify(messages.slice(-12)));
}
function addCoachBubble(role, content) {
  const root = document.getElementById("coachMessages");
  const bubble = document.createElement("div");
  bubble.className = "coach-bubble " + (role === "user" ? "user" : "assistant");
  const who = document.createElement("div");
  who.className = "who";
  who.textContent = role === "user" ? "You" : "AI Coach";
  const body = document.createElement("div");
  body.textContent = content;
  bubble.append(who, body);
  root.appendChild(bubble);
  root.scrollTop = root.scrollHeight;
}
function renderAICoach() {
  hydrateAICoachProfile();
  const root = document.getElementById("coachMessages");
  root.replaceChildren();
  const messages = getAIChat();
  if (!messages.length) {
    addCoachBubble("assistant", "Hi! I’m your AI fitness coach. I can review your logged workouts, spot training trends, help plan your next session, and suggest practical recovery or nutrition improvements. Ask me anything to get started.");
  } else {
    messages.forEach(m => addCoachBubble(m.role, m.content));
  }
  const configured = Boolean(settings.aiCoachUrl || location.hostname === "localhost" || location.hostname.endsWith(".vercel.app"));
  document.getElementById("coachConnectionStatus").textContent = configured
    ? "Coach endpoint: " + (settings.aiCoachUrl || "/api/coach")
    : "Add your deployed AI Coach API URL in Settings to enable responses.";
}
function buildAIContext() {
  const recent = (arr, n) => [...(Array.isArray(arr) ? arr : [])]
    .sort((a,b) => String(b.date || "").localeCompare(String(a.date || ""))).slice(0,n);
  const profile = loadAICoachProfile();
  const workouts = recent(state.workouts, 120).map(x => ({
    date:x.date, day:x.day, exercise:x.exercise, set:x.set,
    weight:x.weight, reps:x.reps, rir:x.rir, notes:x.notes
  }));
  const habits = recent(state.habits, 21).map(x => ({
    date:x.date, steps:x.steps, sleep:x.sleep, water:x.water,
    cardio:x.cardio, mood:x.mood, energy:x.energy, notes:x.notes
  }));
  const weights = recent(state.weights, 20);
  const measurements = recent(state.measurements, 12);
  const food = recent(state.food, 30);
  return {
    today: today(),
    profile,
    currentPlan: PLAN,
    workouts,
    habits,
    bodyweight: weights,
    measurements,
    food,
    dataNotes: [
      "Only the records included here are available; missing entries must be treated as unknown.",
      "Workout rows are set-level records and can represent multiple sets from the same session.",
      "Recovery score in the dashboard is a simple heuristic, not a validated medical measurement.",
      "Food calories and protein are user-entered estimates, not laboratory measurements."
    ]
  };
}
async function testAICoachConnection() {
  const box = document.getElementById("aiCoachConnectionResult");
  const url = (document.getElementById("aiCoachUrl").value || "").trim() || "/api/coach";
  box.textContent = "Checking…";
  try {
    const r = await fetch(url, {
      method:"POST",
      headers:{"Content-Type":"application/json", ...(aiCoachAccessCode.value.trim() ? {"Authorization":"Bearer "+aiCoachAccessCode.value.trim()} : {})},
      body:JSON.stringify({action:"health"})
    });
    const d = await r.json();
    if (!r.ok || !d.ok) throw new Error(d.error || "Endpoint did not respond successfully");
    box.textContent = "Connected. AI Coach API is responding.";
  } catch (e) {
    box.textContent = "Could not connect: " + e.message + ". Check the deployed API URL, access code and hosting origin.";
  }
}
async function askAICoachQuick(prompt) {
  document.getElementById("coachPrompt").value = prompt;
  await sendAICoachMessage();
}
async function sendAICoachMessage() {
  const input = document.getElementById("coachPrompt");
  const button = document.getElementById("coachSendButton");
  const prompt = input.value.trim();
  if (!prompt) return;
  if (prompt.length > 1500) {
    document.getElementById("coachConnectionStatus").textContent = "Please keep each question under 1,500 characters.";
    return;
  }
  const url = (settings.aiCoachUrl || "").trim() || "/api/coach";
  const accessCode = (settings.aiCoachAccessCode || "").trim();
  const messages = getAIChat();
  messages.push({role:"user",content:prompt});
  saveAIChat(messages);
  addCoachBubble("user", prompt);
  input.value = "";
  button.disabled = true;
  button.textContent = "Thinking…";
  document.getElementById("coachConnectionStatus").textContent = "Reviewing your tracker data…";
  try {
    const response = await fetch(url, {
      method:"POST",
      headers:{"Content-Type":"application/json", ...(accessCode ? {"Authorization":"Bearer "+accessCode} : {})},
      body:JSON.stringify({
        action:"coach",
        prompt,
        context:buildAIContext(),
        history:messages.slice(-9,-1)
      })
    });
    const data = await response.json();
    if (!response.ok || !data.ok || !data.reply) throw new Error(data.error || "The coach could not answer.");
    messages.push({role:"assistant",content:data.reply});
    saveAIChat(messages);
    addCoachBubble("assistant", data.reply);
    document.getElementById("coachConnectionStatus").textContent = "Coach response ready.";
  } catch (e) {
    document.getElementById("coachConnectionStatus").textContent = "Could not get a response: " + e.message;
    addCoachBubble("assistant", "I couldn't reach the AI service. Your question is still in this chat. Check the API URL and connection settings, then try again.");
  } finally {
    button.disabled = false;
    button.textContent = "Ask coach";
  }
}
function clearAICoachChat() {
  if (!confirm("Clear the AI Coach conversation stored on this device?")) return;
  localStorage.removeItem(AI_CHAT_KEY);
  renderAICoach();
}
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("coachMessages")) renderAICoach();
});
