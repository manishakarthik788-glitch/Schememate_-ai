const fs = require("fs");
const path = require("path");
const schemes = require("../../data/schemes.json");
exports.handler = async (event) => {
  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers: cors(), body: "" };
  if (event.httpMethod !== "POST") return { statusCode: 405, headers: cors(), body: JSON.stringify({ error: "Method not allowed" }) };
  try {
    const p = JSON.parse(event.body || "{}");
    const matches = schemes.map(s => {
      let score = 0, reasons = [];
      if (p.interest && s.category === p.interest) { score += 5; reasons.push("Selected support category"); }
      if (p.state === "Tamil Nadu" && s.level === "Tamil Nadu") { score += 3; reasons.push("Tamil Nadu scheme"); }
      if (p.occupation === "Student" && s.category === "Education") { score += 4; reasons.push("Student-related category"); }
      if (p.occupation === "Farmer" && s.category === "Agriculture") { score += 4; reasons.push("Agriculture-related category"); }
      if (p.occupation === "Unorganised worker" && s.category === "Employment & Skills") { score += 3; reasons.push("Worker-related category"); }
      if (p.occupation === "Self-employed / Business" && s.category === "Business") { score += 3; reasons.push("Business-related category"); }
      if (p.occupation === "Senior citizen" && s.category === "Senior Citizens") { score += 4; reasons.push("Senior-citizen category"); }
      if (p.gender === "female" && s.category === "Women & Family") { score += 2; reasons.push("Women and family category"); }
      if (Number(p.age) >= 60 && s.category === "Senior Citizens") { score += 3; reasons.push("Age may be relevant"); }
      return { scheme: s, score, reasons };
    }).filter(x => x.score > 0).sort((a,b) => b.score - a.score).slice(0, 15);
    return { statusCode: 200, headers: cors(), body: JSON.stringify({ matches, note: "Indicative discovery only; not an official eligibility decision." }) };
  } catch (e) { return { statusCode: 400, headers: cors(), body: JSON.stringify({ error: "Invalid request" }) }; }
};
function cors(){return {"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"Content-Type","Access-Control-Allow-Methods":"POST, OPTIONS","Content-Type":"application/json"};}
