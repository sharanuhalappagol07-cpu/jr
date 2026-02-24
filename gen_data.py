import json
import random

random.seed(42) # For reproducible output

companies = ["Infosys", "TCS", "Wipro", "Accenture", "Capgemini", "Cognizant", "IBM", "Oracle", "SAP", "Dell", "Amazon", "Flipkart", "Swiggy", "Razorpay", "PhonePe", "Paytm", "Zoho", "Freshworks", "Juspay", "CRED", "Zerodha", "Groww", "Udaan", "ShareChat", "Dunzo"]
roles = ["SDE Intern", "Graduate Engineer Trainee", "Junior Backend Developer", "Frontend Intern", "QA Intern", "Data Analyst Intern", "Java Developer", "Python Developer", "React Developer", "Full Stack Developer", "Backend Engineer", "Frontend Developer", "DevOps Trainee", "Machine Learning Intern", "Data Scientist"]
locations = ["Bangalore", "Hyderabad", "Pune", "Chennai", "Gurgaon", "Noida", "Mumbai", "Delhi", "Remote"]
modes = ["Remote", "Hybrid", "Onsite"]
experiences = ["Fresher", "0-1", "1-3", "3-5"]
sources = ["LinkedIn", "Naukri", "Indeed"]
skills_pool = ["Java", "Python", "React", "Node.js", "C++", "SQL", "AWS", "Docker", "Kubernetes", "JavaScript", "TypeScript", "Spring Boot", "Django", "MongoDB", "PostgreSQL", "Git", "Jenkins", "Linux", "HTML", "CSS"]

def generate_job(i):
    role = random.choice(roles)
    company = random.choice(companies)
    loc = random.choice(locations)
    
    # Mode logic
    mode = random.choice(modes)
    if loc == "Remote" or mode == "Remote":
        mode = "Remote"
        loc = "Remote"
        
    exp = random.choice(experiences)
    if "Intern" in role or "Trainee" in role:
        exp = "Fresher"
        
    source = random.choice(sources)
    posted = random.randint(0, 10)
    
    if exp == "Fresher":
        salary = random.choice(["₹15k–₹40k/month Internship", "3–5 LPA", "4–6 LPA"])
    elif exp == "0-1":
        salary = random.choice(["4–6 LPA", "6–10 LPA", "5–8 LPA"])
    elif exp == "1-3":
        salary = random.choice(["8–15 LPA", "10–18 LPA", "12–20 LPA"])
    else:
        salary = random.choice(["15–25 LPA", "18–30 LPA", "20–35 LPA"])
        
    skills = random.sample(skills_pool, k=random.randint(3, 5))
    
    desc_templates = [
        f"We are looking for a highly motivated {role} to join our growing team at {company}. You will be responsible for developing scalable applications and collaborating with cross-functional teams. Strong problem-solving skills and proficiency in {skills[0]} and {skills[1]} are required. Join us to build impactful products.",
        f"{company} is hiring a {role} to help build next-generation tech solutions. The ideal candidate has experience with {skills[0]} and a passion for learning new technologies. You will work closely with senior engineers in a fast-paced environment. Excellent communication skills and a team-player mindset are essential.",
        f"Exciting opportunity for a {role} at {company}. We are seeking candidates with strong fundamentals in computer science and hands-on experience in {skills[2]}. You'll be involved in the full software development lifecycle. We offer a great work culture and competitive benefits."
    ]
    
    desc = random.choice(desc_templates)
    
    # Clean title
    title = role
    
    return {
        "id": f"job_{1000+i}",
        "title": title,
        "company": company,
        "location": loc,
        "mode": mode,
        "experience": exp,
        "skills": skills,
        "source": source,
        "postedDaysAgo": posted,
        "salaryRange": salary,
        "applyUrl": f"https://example.com/jobs/{company.lower()}-{role.lower().replace(' ', '-')}",
        "description": desc
    }

jobs = [generate_job(i) for i in range(1, 61)]
with open('data.js', 'w', encoding='utf-8') as f:
    f.write("const jobsData = " + json.dumps(jobs, indent=2) + ";\n")
