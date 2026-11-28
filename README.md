# Skills2Job 🚀

A career assistance platform that helps users turn their skills into opportunities through resume building, skill analysis, and smart job matching.

## 🌟 Features

- **Resume Builder:** Create a professional resume.
- **Skill Matcher:** Compare your skills with different job roles.
- **Skill Gap Analysis:** Identify skills you can learn next.
- **Smart Job Matching:** Get job-role recommendations based on your skills.

## 🛠️ Technologies Used

- HTML
- CSS
- JavaScript
- Flagsmith Feature Flags and Experiments

## 🧪 Flagsmith Integration

Skills2Job uses Flagsmith to run an A/B experiment on its Smart Job Matching feature.

**Feature Flag:** `smart_job_matching`

### Experiment Variants

- **Control:** Original experience.
- **Basic_Matching:** Basic job matching experience.
- **Smart_Matching:** Skill-based smart job recommendations.

### Hypothesis

We hypothesize that users who receive skill-based smart job recommendations will engage more with job listings than users who receive basic job recommendations. We expect the Smart Matching experience to achieve a higher job card click-through rate than Basic Matching.

### Primary Metric

- **Metric:** Job Card Click Through Rate
- **Event:** `job_card_clicked`
- **Measurement:** Count
- **Expected Direction:** Increase

## ⚙️ Setup Instructions

1. Clone or download this repository.
2. Open the project folder.
3. Configure your Flagsmith client-side environment key in `app.js`.
4. Open `index.html` in your browser.

No build tools are required.

**Note:** Use the client-side environment key in the browser application. Never put a server-side secret key in frontend code.

## 📁 Project Structure

- `index.html` – Website structure
- `style.css` – Website styling
- `app.js` – Application logic and Flagsmith integration

## 🎯 Hackathon Track

**Track 1: Test Something Real**

This project uses a real feature flag experiment to test whether smart, skill-based job recommendations improve user engagement.

## 👩‍💻 Project

**Skills2Job** – Built for the Flagsmith Hackathon.
