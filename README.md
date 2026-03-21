# 🎭 Playwright E-commerce Automation Framework

![Playwright](https://img.shields.io/badge/Playwright-Automation-green?logo=playwright)
![Node](https://img.shields.io/badge/Node.js-18+-blue?logo=node.js)
![Tests](https://img.shields.io/badge/Tests-Passing-brightgreen)
![CI](https://img.shields.io/badge/CI-GitHub%20Actions-blue?logo=githubactions)

---

## 🚀 Overview

A real-world scalable **QA Automation Framework** built using **Playwright + JavaScript**, designed to simulate industry-level testing practices.

This project demonstrates:
- End-to-End UI automation
- Real-world authentication handling
- Test stability and scalability
- CI/CD integration

---

## 🔥 Key Features

- ✅ Page Object Model (POM)
- ✅ Cross-browser testing (Chromium, Firefox, WebKit)
- ✅ API + UI integration testing
- ✅ Session reuse using `storageState`
- ✅ Smoke & Regression test tagging
- ✅ GitHub Actions CI/CD pipeline
- ✅ Scalable folder structure

---

## 🛠 Tech Stack

- **Language:** JavaScript  
- **Automation:** Playwright  
- **CI/CD:** GitHub Actions  
- **Version Control:** Git & GitHub  

---

## 📁 Project Structure
tests/
├── setup/ # Auth setup
├── smoke/ # Smoke tests
├── regression/ # Regression tests

pages/ # Page Objects
fixtures/ # Test data

---

## 🔐 Real-World Test Scenario

This framework implements an advanced authentication strategy:

- Login once using UI
- Save session using `storageState`
- Reuse session across tests

👉 This reduces execution time and avoids repeated login steps

---

## ▶️ Run Tests

```bash
npm install
npx playwright test
👨‍💻 Author

Gerold Tuscano
QA Automation Engineer (Aspiring)

🔗 https://github.com/GeroldTuscano16


---

## 💾 Then push:

```bash
git add README.md
git commit -m "Add premium README with badges"
git push