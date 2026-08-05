const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

const outPath = path.join(__dirname, "..", "public", "resume.pdf");

const doc = new PDFDocument({
  size: "LETTER",
  margins: { top: 48, bottom: 48, left: 54, right: 54 },
  info: {
    Title: "Laraib Khalid — Resume",
    Author: "Laraib Khalid",
  },
});

const stream = fs.createWriteStream(outPath);
doc.pipe(stream);

const navy = "#0B1220";
const blue = "#1D4ED8";
const muted = "#475569";

function section(title) {
  doc.moveDown(0.7);
  doc
    .font("Helvetica-Bold")
    .fontSize(11)
    .fillColor(blue)
    .text(title.toUpperCase(), { characterSpacing: 1.2 });
  doc
    .moveTo(doc.page.margins.left, doc.y + 3)
    .lineTo(doc.page.width - doc.page.margins.right, doc.y + 3)
    .strokeColor("#CBD5E1")
    .lineWidth(1)
    .stroke();
  doc.moveDown(0.45);
  doc.fillColor(navy);
}

function bullet(text) {
  doc.font("Helvetica").fontSize(9.5).fillColor(muted).text(`•  ${text}`, {
    indent: 8,
    lineGap: 1.5,
  });
}

// Header
doc.font("Helvetica-Bold").fontSize(22).fillColor(navy).text("LARAIB KHALID");
doc
  .font("Helvetica")
  .fontSize(10.5)
  .fillColor(blue)
  .text("Software Engineering Student  ·  Full Stack AI Developer");
doc.moveDown(0.25);
doc
  .font("Helvetica")
  .fontSize(9)
  .fillColor(muted)
  .text(
    "Pakistan  ·  laraibkhalid1010@gmail.com  ·  linkedin.com/in/laraib-khalid149  ·  github.com/Laraibkhalid111"
  );

section("Summary");
doc
  .font("Helvetica")
  .fontSize(9.5)
  .fillColor(muted)
  .text(
    "Software Engineering student at COMSATS University Islamabad (Abbottabad Campus). Builds AI products and fullstack systems — learning platforms, wellness assistants, Git simulators, and commerce APIs — while leading inclusive developer communities as Women Techmakers Lead at GDG on Campus.",
    { lineGap: 1.5 }
  );

section("Education");
doc.font("Helvetica-Bold").fontSize(10).fillColor(navy).text("BS Software Engineering");
doc
  .font("Helvetica")
  .fontSize(9.5)
  .fillColor(muted)
  .text("COMSATS University Islamabad, Abbottabad Campus  ·  Abbottabad, Pakistan");
doc.moveDown(0.15);
doc
  .font("Helvetica")
  .fontSize(9)
  .fillColor(muted)
  .text("Focus: Software Engineering, AI, Full Stack Development, System Design, DSA");

section("Leadership & Community");
doc.font("Helvetica-Bold").fontSize(10).fillColor(navy).text("Women Techmakers Lead");
doc
  .font("Helvetica")
  .fontSize(9)
  .fillColor(muted)
  .text("GDG on Campus — COMSATS University Abbottabad  ·  Current");
bullet("Led a women-in-tech session with Hamna Khalil for 40+ participants");
bullet("Co-organized Build with AI (Google flagship) for 80+ participants");
bullet("Designed membership cards for 50+ members and multi-category certificates");
doc.moveDown(0.25);

doc.font("Helvetica-Bold").fontSize(10).fillColor(navy).text("Core Team Member");
doc
  .font("Helvetica")
  .fontSize(9)
  .fillColor(muted)
  .text("GDG on Campus — COMSATS University Abbottabad  ·  Current");
bullet("Support technical and networking events across campus");
doc.moveDown(0.25);

doc.font("Helvetica-Bold").fontSize(10).fillColor(navy).text("Campus Ambassador");
doc.font("Helvetica").fontSize(9).fillColor(muted).text("CodeX 3.0 — NUML");
bullet("Represented CodeX 3.0 at COMSATS Abbottabad and grew student participation");

section("Selected Projects");
doc.font("Helvetica-Bold").fontSize(10).fillColor(navy).text("FlashMind AI");
doc
  .font("Helvetica")
  .fontSize(9)
  .fillColor(muted)
  .text("React, TypeScript, Vite, Tailwind, Supabase, Groq  ·  github.com/Laraibkhalid111/FlashMind-AI");
bullet("AI flashcard platform with tutoring, voice explanations, search/filter, and persistence");
doc.moveDown(0.2);

doc.font("Helvetica-Bold").fontSize(10).fillColor(navy).text("GitForge");
doc
  .font("Helvetica")
  .fontSize(9)
  .fillColor(muted)
  .text("Java, JavaFX, SQLite, Maven  ·  github.com/Laraibkhalid111/GitForge");
bullet("Desktop Git simulator with DAG commit graph, branch/merge simulation, and analytics");
doc.moveDown(0.2);

doc.font("Helvetica-Bold").fontSize(10).fillColor(navy).text("Sakoon AI");
doc
  .font("Helvetica")
  .fontSize(9)
  .fillColor(muted)
  .text("Python, Streamlit, OpenAI API  ·  github.com/Laraibkhalid111/Sakoon-Ai");
bullet("Mental wellness assistant with empathetic chat, mood analysis, and PDF/email reports");
doc.moveDown(0.2);

doc.font("Helvetica-Bold").fontSize(10).fillColor(navy).text("Amazon Clone");
doc
  .font("Helvetica")
  .fontSize(9)
  .fillColor(muted)
  .text("React, Express, MongoDB, JWT  ·  github.com/Laraibkhalid111/amazon");
bullet("Fullstack commerce app with auth, security middleware, admin surfaces, and seeding");
doc.moveDown(0.2);

doc.font("Helvetica-Bold").fontSize(10).fillColor(navy).text("Hospital Management System");
doc
  .font("Helvetica")
  .fontSize(9)
  .fillColor(muted)
  .text("Java, Swing, OOP  ·  github.com/Laraibkhalid111/HospitalManagementSystem");
bullet("Desktop hospital operations app: patients, doctors, appointments, billing, reports");

section("Skills");
doc
  .font("Helvetica")
  .fontSize(9.5)
  .fillColor(muted)
  .text(
    "Languages: Java, TypeScript, JavaScript, Python, SQL\nFrameworks: React, Next.js, Express, JavaFX, Swing, Streamlit, Vite\nAI: Groq, OpenAI API\nDatabases: Supabase, MongoDB, SQLite\nTools: Git, GitHub, Maven, VS Code, NetBeans, Tailwind CSS, Vercel",
    { lineGap: 2.2 }
  );

section("Certificates");
bullet("Version Control — Meta (Coursera), Jul 2026");
bullet("GDG Web Development Bootcamp — GDG Wah, 2025 (Appreciation Certificate)");

doc.end();

stream.on("finish", () => {
  console.log(`Wrote ${outPath}`);
});
