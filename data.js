const jobsData = [
  {
    "id": "job_1001",
    "title": "Backend Engineer",
    "company": "Accenture",
    "location": "Bangalore",
    "mode": "Onsite",
    "experience": "1-3",
    "skills": [
      "Node.js",
      "Linux",
      "React",
      "MongoDB",
      "Python"
    ],
    "source": "LinkedIn",
    "postedDaysAgo": 3,
    "salaryRange": "8\u201315 LPA",
    "applyUrl": "https://example.com/jobs/accenture-backend-engineer",
    "description": "We are looking for a highly motivated Backend Engineer to join our growing team at Accenture. You will be responsible for developing scalable applications and collaborating with cross-functional teams. Strong problem-solving skills and proficiency in Node.js and Linux are required. Join us to build impactful products."
  },
  {
    "id": "job_1002",
    "title": "Graduate Engineer Trainee",
    "company": "IBM",
    "location": "Chennai",
    "mode": "Onsite",
    "experience": "Fresher",
    "skills": [
      "Linux",
      "MongoDB",
      "Docker",
      "PostgreSQL",
      "Kubernetes"
    ],
    "source": "Indeed",
    "postedDaysAgo": 3,
    "salaryRange": "4\u20136 LPA",
    "applyUrl": "https://example.com/jobs/ibm-graduate-engineer-trainee",
    "description": "We are looking for a highly motivated Graduate Engineer Trainee to join our growing team at IBM. You will be responsible for developing scalable applications and collaborating with cross-functional teams. Strong problem-solving skills and proficiency in Linux and MongoDB are required. Join us to build impactful products."
  },
  {
    "id": "job_1003",
    "title": "DevOps Trainee",
    "company": "Cognizant",
    "location": "Mumbai",
    "mode": "Hybrid",
    "experience": "Fresher",
    "skills": [
      "React",
      "Django",
      "Node.js"
    ],
    "source": "LinkedIn",
    "postedDaysAgo": 3,
    "salaryRange": "3\u20135 LPA",
    "applyUrl": "https://example.com/jobs/cognizant-devops-trainee",
    "description": "Cognizant is hiring a DevOps Trainee to help build next-generation tech solutions. The ideal candidate has experience with React and a passion for learning new technologies. You will work closely with senior engineers in a fast-paced environment. Excellent communication skills and a team-player mindset are essential."
  },
  {
    "id": "job_1004",
    "title": "Machine Learning Intern",
    "company": "Flipkart",
    "location": "Remote",
    "mode": "Remote",
    "experience": "Fresher",
    "skills": [
      "Linux",
      "JavaScript",
      "Spring Boot"
    ],
    "source": "Indeed",
    "postedDaysAgo": 1,
    "salaryRange": "3\u20135 LPA",
    "applyUrl": "https://example.com/jobs/flipkart-machine-learning-intern",
    "description": "Exciting opportunity for a Machine Learning Intern at Flipkart. We are seeking candidates with strong fundamentals in computer science and hands-on experience in Spring Boot. You'll be involved in the full software development lifecycle. We offer a great work culture and competitive benefits."
  },
  {
    "id": "job_1005",
    "title": "Frontend Intern",
    "company": "Udaan",
    "location": "Remote",
    "mode": "Remote",
    "experience": "Fresher",
    "skills": [
      "Django",
      "Kubernetes",
      "PostgreSQL"
    ],
    "source": "Naukri",
    "postedDaysAgo": 1,
    "salaryRange": "\u20b915k\u2013\u20b940k/month Internship",
    "applyUrl": "https://example.com/jobs/udaan-frontend-intern",
    "description": "Exciting opportunity for a Frontend Intern at Udaan. We are seeking candidates with strong fundamentals in computer science and hands-on experience in PostgreSQL. You'll be involved in the full software development lifecycle. We offer a great work culture and competitive benefits."
  },
  {
    "id": "job_1006",
    "title": "Machine Learning Intern",
    "company": "Flipkart",
    "location": "Pune",
    "mode": "Hybrid",
    "experience": "Fresher",
    "skills": [
      "React",
      "SQL",
      "Linux",
      "Docker",
      "HTML"
    ],
    "source": "LinkedIn",
    "postedDaysAgo": 10,
    "salaryRange": "3\u20135 LPA",
    "applyUrl": "https://example.com/jobs/flipkart-machine-learning-intern",
    "description": "Flipkart is hiring a Machine Learning Intern to help build next-generation tech solutions. The ideal candidate has experience with React and a passion for learning new technologies. You will work closely with senior engineers in a fast-paced environment. Excellent communication skills and a team-player mindset are essential."
  },
  {
    "id": "job_1007",
    "title": "Java Developer",
    "company": "SAP",
    "location": "Remote",
    "mode": "Remote",
    "experience": "1-3",
    "skills": [
      "Django",
      "Kubernetes",
      "React",
      "AWS"
    ],
    "source": "LinkedIn",
    "postedDaysAgo": 3,
    "salaryRange": "8\u201315 LPA",
    "applyUrl": "https://example.com/jobs/sap-java-developer",
    "description": "Exciting opportunity for a Java Developer at SAP. We are seeking candidates with strong fundamentals in computer science and hands-on experience in React. You'll be involved in the full software development lifecycle. We offer a great work culture and competitive benefits."
  },
  {
    "id": "job_1008",
    "title": "Data Scientist",
    "company": "Udaan",
    "location": "Remote",
    "mode": "Remote",
    "experience": "3-5",
    "skills": [
      "Kubernetes",
      "C++",
      "Docker"
    ],
    "source": "Naukri",
    "postedDaysAgo": 10,
    "salaryRange": "18\u201330 LPA",
    "applyUrl": "https://example.com/jobs/udaan-data-scientist",
    "description": "Exciting opportunity for a Data Scientist at Udaan. We are seeking candidates with strong fundamentals in computer science and hands-on experience in Docker. You'll be involved in the full software development lifecycle. We offer a great work culture and competitive benefits."
  },
  {
    "id": "job_1009",
    "title": "React Developer",
    "company": "Freshworks",
    "location": "Gurgaon",
    "mode": "Onsite",
    "experience": "3-5",
    "skills": [
      "C++",
      "Jenkins",
      "Git"
    ],
    "source": "Indeed",
    "postedDaysAgo": 6,
    "salaryRange": "18\u201330 LPA",
    "applyUrl": "https://example.com/jobs/freshworks-react-developer",
    "description": "We are looking for a highly motivated React Developer to join our growing team at Freshworks. You will be responsible for developing scalable applications and collaborating with cross-functional teams. Strong problem-solving skills and proficiency in C++ and Jenkins are required. Join us to build impactful products."
  },
  {
    "id": "job_1010",
    "title": "DevOps Trainee",
    "company": "TCS",
    "location": "Remote",
    "mode": "Remote",
    "experience": "Fresher",
    "skills": [
      "Django",
      "CSS",
      "PostgreSQL"
    ],
    "source": "Indeed",
    "postedDaysAgo": 6,
    "salaryRange": "4\u20136 LPA",
    "applyUrl": "https://example.com/jobs/tcs-devops-trainee",
    "description": "Exciting opportunity for a DevOps Trainee at TCS. We are seeking candidates with strong fundamentals in computer science and hands-on experience in PostgreSQL. You'll be involved in the full software development lifecycle. We offer a great work culture and competitive benefits."
  },
  {
    "id": "job_1011",
    "title": "QA Intern",
    "company": "Freshworks",
    "location": "Bangalore",
    "mode": "Onsite",
    "experience": "Fresher",
    "skills": [
      "TypeScript",
      "Node.js",
      "JavaScript",
      "MongoDB",
      "SQL"
    ],
    "source": "Indeed",
    "postedDaysAgo": 8,
    "salaryRange": "3\u20135 LPA",
    "applyUrl": "https://example.com/jobs/freshworks-qa-intern",
    "description": "Freshworks is hiring a QA Intern to help build next-generation tech solutions. The ideal candidate has experience with TypeScript and a passion for learning new technologies. You will work closely with senior engineers in a fast-paced environment. Excellent communication skills and a team-player mindset are essential."
  },
  {
    "id": "job_1012",
    "title": "SDE Intern",
    "company": "ShareChat",
    "location": "Gurgaon",
    "mode": "Onsite",
    "experience": "Fresher",
    "skills": [
      "Jenkins",
      "AWS",
      "C++",
      "Spring Boot"
    ],
    "source": "Indeed",
    "postedDaysAgo": 1,
    "salaryRange": "4\u20136 LPA",
    "applyUrl": "https://example.com/jobs/sharechat-sde-intern",
    "description": "We are looking for a highly motivated SDE Intern to join our growing team at ShareChat. You will be responsible for developing scalable applications and collaborating with cross-functional teams. Strong problem-solving skills and proficiency in Jenkins and AWS are required. Join us to build impactful products."
  },
  {
    "id": "job_1013",
    "title": "React Developer",
    "company": "Dunzo",
    "location": "Remote",
    "mode": "Remote",
    "experience": "1-3",
    "skills": [
      "JavaScript",
      "Docker",
      "Python",
      "HTML"
    ],
    "source": "Naukri",
    "postedDaysAgo": 0,
    "salaryRange": "8\u201315 LPA",
    "applyUrl": "https://example.com/jobs/dunzo-react-developer",
    "description": "Exciting opportunity for a React Developer at Dunzo. We are seeking candidates with strong fundamentals in computer science and hands-on experience in Python. You'll be involved in the full software development lifecycle. We offer a great work culture and competitive benefits."
  },
  {
    "id": "job_1014",
    "title": "Graduate Engineer Trainee",
    "company": "Wipro",
    "location": "Remote",
    "mode": "Remote",
    "experience": "Fresher",
    "skills": [
      "SQL",
      "Kubernetes",
      "Jenkins",
      "MongoDB",
      "AWS"
    ],
    "source": "LinkedIn",
    "postedDaysAgo": 10,
    "salaryRange": "3\u20135 LPA",
    "applyUrl": "https://example.com/jobs/wipro-graduate-engineer-trainee",
    "description": "Exciting opportunity for a Graduate Engineer Trainee at Wipro. We are seeking candidates with strong fundamentals in computer science and hands-on experience in Jenkins. You'll be involved in the full software development lifecycle. We offer a great work culture and competitive benefits."
  },
  {
    "id": "job_1015",
    "title": "DevOps Trainee",
    "company": "ShareChat",
    "location": "Chennai",
    "mode": "Onsite",
    "experience": "Fresher",
    "skills": [
      "PostgreSQL",
      "Jenkins",
      "CSS",
      "Node.js"
    ],
    "source": "Naukri",
    "postedDaysAgo": 10,
    "salaryRange": "4\u20136 LPA",
    "applyUrl": "https://example.com/jobs/sharechat-devops-trainee",
    "description": "We are looking for a highly motivated DevOps Trainee to join our growing team at ShareChat. You will be responsible for developing scalable applications and collaborating with cross-functional teams. Strong problem-solving skills and proficiency in PostgreSQL and Jenkins are required. Join us to build impactful products."
  },
  {
    "id": "job_1016",
    "title": "Frontend Intern",
    "company": "Wipro",
    "location": "Remote",
    "mode": "Remote",
    "experience": "Fresher",
    "skills": [
      "Python",
      "Docker",
      "React"
    ],
    "source": "Indeed",
    "postedDaysAgo": 3,
    "salaryRange": "\u20b915k\u2013\u20b940k/month Internship",
    "applyUrl": "https://example.com/jobs/wipro-frontend-intern",
    "description": "We are looking for a highly motivated Frontend Intern to join our growing team at Wipro. You will be responsible for developing scalable applications and collaborating with cross-functional teams. Strong problem-solving skills and proficiency in Python and Docker are required. Join us to build impactful products."
  },
  {
    "id": "job_1017",
    "title": "Machine Learning Intern",
    "company": "Amazon",
    "location": "Hyderabad",
    "mode": "Onsite",
    "experience": "Fresher",
    "skills": [
      "Linux",
      "C++",
      "Git"
    ],
    "source": "Naukri",
    "postedDaysAgo": 10,
    "salaryRange": "3\u20135 LPA",
    "applyUrl": "https://example.com/jobs/amazon-machine-learning-intern",
    "description": "We are looking for a highly motivated Machine Learning Intern to join our growing team at Amazon. You will be responsible for developing scalable applications and collaborating with cross-functional teams. Strong problem-solving skills and proficiency in Linux and C++ are required. Join us to build impactful products."
  },
  {
    "id": "job_1018",
    "title": "DevOps Trainee",
    "company": "Paytm",
    "location": "Remote",
    "mode": "Remote",
    "experience": "Fresher",
    "skills": [
      "MongoDB",
      "CSS",
      "PostgreSQL",
      "Python"
    ],
    "source": "LinkedIn",
    "postedDaysAgo": 10,
    "salaryRange": "3\u20135 LPA",
    "applyUrl": "https://example.com/jobs/paytm-devops-trainee",
    "description": "Exciting opportunity for a DevOps Trainee at Paytm. We are seeking candidates with strong fundamentals in computer science and hands-on experience in PostgreSQL. You'll be involved in the full software development lifecycle. We offer a great work culture and competitive benefits."
  },
  {
    "id": "job_1019",
    "title": "Backend Engineer",
    "company": "Zerodha",
    "location": "Remote",
    "mode": "Remote",
    "experience": "3-5",
    "skills": [
      "AWS",
      "CSS",
      "Linux"
    ],
    "source": "Indeed",
    "postedDaysAgo": 5,
    "salaryRange": "15\u201325 LPA",
    "applyUrl": "https://example.com/jobs/zerodha-backend-engineer",
    "description": "Zerodha is hiring a Backend Engineer to help build next-generation tech solutions. The ideal candidate has experience with AWS and a passion for learning new technologies. You will work closely with senior engineers in a fast-paced environment. Excellent communication skills and a team-player mindset are essential."
  },
  {
    "id": "job_1020",
    "title": "Junior Backend Developer",
    "company": "Razorpay",
    "location": "Pune",
    "mode": "Hybrid",
    "experience": "3-5",
    "skills": [
      "Node.js",
      "Python",
      "Linux",
      "Java",
      "React"
    ],
    "source": "LinkedIn",
    "postedDaysAgo": 1,
    "salaryRange": "18\u201330 LPA",
    "applyUrl": "https://example.com/jobs/razorpay-junior-backend-developer",
    "description": "We are looking for a highly motivated Junior Backend Developer to join our growing team at Razorpay. You will be responsible for developing scalable applications and collaborating with cross-functional teams. Strong problem-solving skills and proficiency in Node.js and Python are required. Join us to build impactful products."
  },
  {
    "id": "job_1021",
    "title": "Junior Backend Developer",
    "company": "Razorpay",
    "location": "Delhi",
    "mode": "Hybrid",
    "experience": "0-1",
    "skills": [
      "Java",
      "Django",
      "Kubernetes",
      "PostgreSQL"
    ],
    "source": "Naukri",
    "postedDaysAgo": 0,
    "salaryRange": "4\u20136 LPA",
    "applyUrl": "https://example.com/jobs/razorpay-junior-backend-developer",
    "description": "Razorpay is hiring a Junior Backend Developer to help build next-generation tech solutions. The ideal candidate has experience with Java and a passion for learning new technologies. You will work closely with senior engineers in a fast-paced environment. Excellent communication skills and a team-player mindset are essential."
  },
  {
    "id": "job_1022",
    "title": "Java Developer",
    "company": "Udaan",
    "location": "Remote",
    "mode": "Remote",
    "experience": "3-5",
    "skills": [
      "Python",
      "HTML",
      "Linux"
    ],
    "source": "LinkedIn",
    "postedDaysAgo": 3,
    "salaryRange": "18\u201330 LPA",
    "applyUrl": "https://example.com/jobs/udaan-java-developer",
    "description": "We are looking for a highly motivated Java Developer to join our growing team at Udaan. You will be responsible for developing scalable applications and collaborating with cross-functional teams. Strong problem-solving skills and proficiency in Python and HTML are required. Join us to build impactful products."
  },
  {
    "id": "job_1023",
    "title": "Frontend Developer",
    "company": "Amazon",
    "location": "Remote",
    "mode": "Remote",
    "experience": "3-5",
    "skills": [
      "Jenkins",
      "React",
      "SQL"
    ],
    "source": "Indeed",
    "postedDaysAgo": 8,
    "salaryRange": "15\u201325 LPA",
    "applyUrl": "https://example.com/jobs/amazon-frontend-developer",
    "description": "We are looking for a highly motivated Frontend Developer to join our growing team at Amazon. You will be responsible for developing scalable applications and collaborating with cross-functional teams. Strong problem-solving skills and proficiency in Jenkins and React are required. Join us to build impactful products."
  },
  {
    "id": "job_1024",
    "title": "Full Stack Developer",
    "company": "Wipro",
    "location": "Chennai",
    "mode": "Hybrid",
    "experience": "Fresher",
    "skills": [
      "Python",
      "React",
      "MongoDB",
      "Jenkins",
      "TypeScript"
    ],
    "source": "Indeed",
    "postedDaysAgo": 3,
    "salaryRange": "4\u20136 LPA",
    "applyUrl": "https://example.com/jobs/wipro-full-stack-developer",
    "description": "Wipro is hiring a Full Stack Developer to help build next-generation tech solutions. The ideal candidate has experience with Python and a passion for learning new technologies. You will work closely with senior engineers in a fast-paced environment. Excellent communication skills and a team-player mindset are essential."
  },
  {
    "id": "job_1025",
    "title": "Frontend Intern",
    "company": "Groww",
    "location": "Remote",
    "mode": "Remote",
    "experience": "Fresher",
    "skills": [
      "JavaScript",
      "PostgreSQL",
      "TypeScript",
      "React",
      "Java"
    ],
    "source": "Naukri",
    "postedDaysAgo": 2,
    "salaryRange": "4\u20136 LPA",
    "applyUrl": "https://example.com/jobs/groww-frontend-intern",
    "description": "Groww is hiring a Frontend Intern to help build next-generation tech solutions. The ideal candidate has experience with JavaScript and a passion for learning new technologies. You will work closely with senior engineers in a fast-paced environment. Excellent communication skills and a team-player mindset are essential."
  },
  {
    "id": "job_1026",
    "title": "Full Stack Developer",
    "company": "Juspay",
    "location": "Remote",
    "mode": "Remote",
    "experience": "0-1",
    "skills": [
      "React",
      "Docker",
      "Spring Boot",
      "JavaScript"
    ],
    "source": "Indeed",
    "postedDaysAgo": 4,
    "salaryRange": "4\u20136 LPA",
    "applyUrl": "https://example.com/jobs/juspay-full-stack-developer",
    "description": "We are looking for a highly motivated Full Stack Developer to join our growing team at Juspay. You will be responsible for developing scalable applications and collaborating with cross-functional teams. Strong problem-solving skills and proficiency in React and Docker are required. Join us to build impactful products."
  },
  {
    "id": "job_1027",
    "title": "Python Developer",
    "company": "Freshworks",
    "location": "Gurgaon",
    "mode": "Onsite",
    "experience": "Fresher",
    "skills": [
      "Node.js",
      "C++",
      "Kubernetes",
      "CSS",
      "Jenkins"
    ],
    "source": "Indeed",
    "postedDaysAgo": 8,
    "salaryRange": "3\u20135 LPA",
    "applyUrl": "https://example.com/jobs/freshworks-python-developer",
    "description": "Exciting opportunity for a Python Developer at Freshworks. We are seeking candidates with strong fundamentals in computer science and hands-on experience in Kubernetes. You'll be involved in the full software development lifecycle. We offer a great work culture and competitive benefits."
  },
  {
    "id": "job_1028",
    "title": "React Developer",
    "company": "Capgemini",
    "location": "Gurgaon",
    "mode": "Hybrid",
    "experience": "0-1",
    "skills": [
      "Kubernetes",
      "Jenkins",
      "Git",
      "CSS",
      "Python"
    ],
    "source": "Indeed",
    "postedDaysAgo": 5,
    "salaryRange": "4\u20136 LPA",
    "applyUrl": "https://example.com/jobs/capgemini-react-developer",
    "description": "We are looking for a highly motivated React Developer to join our growing team at Capgemini. You will be responsible for developing scalable applications and collaborating with cross-functional teams. Strong problem-solving skills and proficiency in Kubernetes and Jenkins are required. Join us to build impactful products."
  },
  {
    "id": "job_1029",
    "title": "Backend Engineer",
    "company": "Razorpay",
    "location": "Remote",
    "mode": "Remote",
    "experience": "Fresher",
    "skills": [
      "SQL",
      "PostgreSQL",
      "Linux",
      "MongoDB"
    ],
    "source": "Naukri",
    "postedDaysAgo": 2,
    "salaryRange": "4\u20136 LPA",
    "applyUrl": "https://example.com/jobs/razorpay-backend-engineer",
    "description": "Exciting opportunity for a Backend Engineer at Razorpay. We are seeking candidates with strong fundamentals in computer science and hands-on experience in Linux. You'll be involved in the full software development lifecycle. We offer a great work culture and competitive benefits."
  },
  {
    "id": "job_1030",
    "title": "SDE Intern",
    "company": "Accenture",
    "location": "Hyderabad",
    "mode": "Onsite",
    "experience": "Fresher",
    "skills": [
      "Linux",
      "C++",
      "MongoDB",
      "HTML",
      "Python"
    ],
    "source": "Indeed",
    "postedDaysAgo": 0,
    "salaryRange": "3\u20135 LPA",
    "applyUrl": "https://example.com/jobs/accenture-sde-intern",
    "description": "Accenture is hiring a SDE Intern to help build next-generation tech solutions. The ideal candidate has experience with Linux and a passion for learning new technologies. You will work closely with senior engineers in a fast-paced environment. Excellent communication skills and a team-player mindset are essential."
  },
  {
    "id": "job_1031",
    "title": "Data Analyst Intern",
    "company": "TCS",
    "location": "Remote",
    "mode": "Remote",
    "experience": "Fresher",
    "skills": [
      "MongoDB",
      "C++",
      "Docker",
      "SQL",
      "Jenkins"
    ],
    "source": "Indeed",
    "postedDaysAgo": 1,
    "salaryRange": "3\u20135 LPA",
    "applyUrl": "https://example.com/jobs/tcs-data-analyst-intern",
    "description": "TCS is hiring a Data Analyst Intern to help build next-generation tech solutions. The ideal candidate has experience with MongoDB and a passion for learning new technologies. You will work closely with senior engineers in a fast-paced environment. Excellent communication skills and a team-player mindset are essential."
  },
  {
    "id": "job_1032",
    "title": "SDE Intern",
    "company": "Cognizant",
    "location": "Noida",
    "mode": "Hybrid",
    "experience": "Fresher",
    "skills": [
      "Django",
      "Python",
      "Git"
    ],
    "source": "Naukri",
    "postedDaysAgo": 2,
    "salaryRange": "4\u20136 LPA",
    "applyUrl": "https://example.com/jobs/cognizant-sde-intern",
    "description": "We are looking for a highly motivated SDE Intern to join our growing team at Cognizant. You will be responsible for developing scalable applications and collaborating with cross-functional teams. Strong problem-solving skills and proficiency in Django and Python are required. Join us to build impactful products."
  },
  {
    "id": "job_1033",
    "title": "Frontend Intern",
    "company": "PhonePe",
    "location": "Noida",
    "mode": "Hybrid",
    "experience": "Fresher",
    "skills": [
      "Django",
      "TypeScript",
      "Kubernetes"
    ],
    "source": "LinkedIn",
    "postedDaysAgo": 0,
    "salaryRange": "4\u20136 LPA",
    "applyUrl": "https://example.com/jobs/phonepe-frontend-intern",
    "description": "We are looking for a highly motivated Frontend Intern to join our growing team at PhonePe. You will be responsible for developing scalable applications and collaborating with cross-functional teams. Strong problem-solving skills and proficiency in Django and TypeScript are required. Join us to build impactful products."
  },
  {
    "id": "job_1034",
    "title": "DevOps Trainee",
    "company": "SAP",
    "location": "Noida",
    "mode": "Onsite",
    "experience": "Fresher",
    "skills": [
      "Node.js",
      "Kubernetes",
      "SQL"
    ],
    "source": "Indeed",
    "postedDaysAgo": 8,
    "salaryRange": "3\u20135 LPA",
    "applyUrl": "https://example.com/jobs/sap-devops-trainee",
    "description": "Exciting opportunity for a DevOps Trainee at SAP. We are seeking candidates with strong fundamentals in computer science and hands-on experience in SQL. You'll be involved in the full software development lifecycle. We offer a great work culture and competitive benefits."
  },
  {
    "id": "job_1035",
    "title": "QA Intern",
    "company": "TCS",
    "location": "Hyderabad",
    "mode": "Onsite",
    "experience": "Fresher",
    "skills": [
      "Jenkins",
      "Node.js",
      "Django",
      "AWS",
      "Kubernetes"
    ],
    "source": "Naukri",
    "postedDaysAgo": 5,
    "salaryRange": "3\u20135 LPA",
    "applyUrl": "https://example.com/jobs/tcs-qa-intern",
    "description": "We are looking for a highly motivated QA Intern to join our growing team at TCS. You will be responsible for developing scalable applications and collaborating with cross-functional teams. Strong problem-solving skills and proficiency in Jenkins and Node.js are required. Join us to build impactful products."
  },
  {
    "id": "job_1036",
    "title": "Frontend Developer",
    "company": "Razorpay",
    "location": "Bangalore",
    "mode": "Onsite",
    "experience": "0-1",
    "skills": [
      "TypeScript",
      "CSS",
      "Node.js",
      "JavaScript",
      "Jenkins"
    ],
    "source": "Naukri",
    "postedDaysAgo": 6,
    "salaryRange": "4\u20136 LPA",
    "applyUrl": "https://example.com/jobs/razorpay-frontend-developer",
    "description": "Exciting opportunity for a Frontend Developer at Razorpay. We are seeking candidates with strong fundamentals in computer science and hands-on experience in Node.js. You'll be involved in the full software development lifecycle. We offer a great work culture and competitive benefits."
  },
  {
    "id": "job_1037",
    "title": "Java Developer",
    "company": "Amazon",
    "location": "Mumbai",
    "mode": "Onsite",
    "experience": "1-3",
    "skills": [
      "Django",
      "SQL",
      "JavaScript",
      "CSS"
    ],
    "source": "Indeed",
    "postedDaysAgo": 2,
    "salaryRange": "8\u201315 LPA",
    "applyUrl": "https://example.com/jobs/amazon-java-developer",
    "description": "Exciting opportunity for a Java Developer at Amazon. We are seeking candidates with strong fundamentals in computer science and hands-on experience in JavaScript. You'll be involved in the full software development lifecycle. We offer a great work culture and competitive benefits."
  },
  {
    "id": "job_1038",
    "title": "Machine Learning Intern",
    "company": "Infosys",
    "location": "Gurgaon",
    "mode": "Hybrid",
    "experience": "Fresher",
    "skills": [
      "TypeScript",
      "PostgreSQL",
      "HTML",
      "Linux",
      "AWS"
    ],
    "source": "Naukri",
    "postedDaysAgo": 9,
    "salaryRange": "4\u20136 LPA",
    "applyUrl": "https://example.com/jobs/infosys-machine-learning-intern",
    "description": "Exciting opportunity for a Machine Learning Intern at Infosys. We are seeking candidates with strong fundamentals in computer science and hands-on experience in HTML. You'll be involved in the full software development lifecycle. We offer a great work culture and competitive benefits."
  },
  {
    "id": "job_1039",
    "title": "Python Developer",
    "company": "ShareChat",
    "location": "Pune",
    "mode": "Onsite",
    "experience": "Fresher",
    "skills": [
      "CSS",
      "TypeScript",
      "React",
      "Docker",
      "JavaScript"
    ],
    "source": "Naukri",
    "postedDaysAgo": 8,
    "salaryRange": "4\u20136 LPA",
    "applyUrl": "https://example.com/jobs/sharechat-python-developer",
    "description": "We are looking for a highly motivated Python Developer to join our growing team at ShareChat. You will be responsible for developing scalable applications and collaborating with cross-functional teams. Strong problem-solving skills and proficiency in CSS and TypeScript are required. Join us to build impactful products."
  },
  {
    "id": "job_1040",
    "title": "DevOps Trainee",
    "company": "IBM",
    "location": "Remote",
    "mode": "Remote",
    "experience": "Fresher",
    "skills": [
      "PostgreSQL",
      "MongoDB",
      "AWS"
    ],
    "source": "LinkedIn",
    "postedDaysAgo": 7,
    "salaryRange": "4\u20136 LPA",
    "applyUrl": "https://example.com/jobs/ibm-devops-trainee",
    "description": "Exciting opportunity for a DevOps Trainee at IBM. We are seeking candidates with strong fundamentals in computer science and hands-on experience in AWS. You'll be involved in the full software development lifecycle. We offer a great work culture and competitive benefits."
  },
  {
    "id": "job_1041",
    "title": "Frontend Developer",
    "company": "Swiggy",
    "location": "Delhi",
    "mode": "Hybrid",
    "experience": "0-1",
    "skills": [
      "Node.js",
      "MongoDB",
      "Docker"
    ],
    "source": "LinkedIn",
    "postedDaysAgo": 10,
    "salaryRange": "5\u20138 LPA",
    "applyUrl": "https://example.com/jobs/swiggy-frontend-developer",
    "description": "We are looking for a highly motivated Frontend Developer to join our growing team at Swiggy. You will be responsible for developing scalable applications and collaborating with cross-functional teams. Strong problem-solving skills and proficiency in Node.js and MongoDB are required. Join us to build impactful products."
  },
  {
    "id": "job_1042",
    "title": "DevOps Trainee",
    "company": "Udaan",
    "location": "Remote",
    "mode": "Remote",
    "experience": "Fresher",
    "skills": [
      "C++",
      "PostgreSQL",
      "Jenkins",
      "TypeScript"
    ],
    "source": "Indeed",
    "postedDaysAgo": 3,
    "salaryRange": "\u20b915k\u2013\u20b940k/month Internship",
    "applyUrl": "https://example.com/jobs/udaan-devops-trainee",
    "description": "Udaan is hiring a DevOps Trainee to help build next-generation tech solutions. The ideal candidate has experience with C++ and a passion for learning new technologies. You will work closely with senior engineers in a fast-paced environment. Excellent communication skills and a team-player mindset are essential."
  },
  {
    "id": "job_1043",
    "title": "Full Stack Developer",
    "company": "ShareChat",
    "location": "Remote",
    "mode": "Remote",
    "experience": "3-5",
    "skills": [
      "Docker",
      "Kubernetes",
      "Jenkins",
      "Git"
    ],
    "source": "LinkedIn",
    "postedDaysAgo": 7,
    "salaryRange": "18\u201330 LPA",
    "applyUrl": "https://example.com/jobs/sharechat-full-stack-developer",
    "description": "Exciting opportunity for a Full Stack Developer at ShareChat. We are seeking candidates with strong fundamentals in computer science and hands-on experience in Jenkins. You'll be involved in the full software development lifecycle. We offer a great work culture and competitive benefits."
  },
  {
    "id": "job_1044",
    "title": "Frontend Intern",
    "company": "SAP",
    "location": "Remote",
    "mode": "Remote",
    "experience": "Fresher",
    "skills": [
      "Linux",
      "React",
      "C++",
      "CSS"
    ],
    "source": "LinkedIn",
    "postedDaysAgo": 4,
    "salaryRange": "3\u20135 LPA",
    "applyUrl": "https://example.com/jobs/sap-frontend-intern",
    "description": "We are looking for a highly motivated Frontend Intern to join our growing team at SAP. You will be responsible for developing scalable applications and collaborating with cross-functional teams. Strong problem-solving skills and proficiency in Linux and React are required. Join us to build impactful products."
  },
  {
    "id": "job_1045",
    "title": "Java Developer",
    "company": "Udaan",
    "location": "Pune",
    "mode": "Onsite",
    "experience": "0-1",
    "skills": [
      "Linux",
      "PostgreSQL",
      "MongoDB",
      "Python"
    ],
    "source": "LinkedIn",
    "postedDaysAgo": 6,
    "salaryRange": "6\u201310 LPA",
    "applyUrl": "https://example.com/jobs/udaan-java-developer",
    "description": "We are looking for a highly motivated Java Developer to join our growing team at Udaan. You will be responsible for developing scalable applications and collaborating with cross-functional teams. Strong problem-solving skills and proficiency in Linux and PostgreSQL are required. Join us to build impactful products."
  },
  {
    "id": "job_1046",
    "title": "Machine Learning Intern",
    "company": "Razorpay",
    "location": "Mumbai",
    "mode": "Onsite",
    "experience": "Fresher",
    "skills": [
      "Spring Boot",
      "JavaScript",
      "Django"
    ],
    "source": "Indeed",
    "postedDaysAgo": 6,
    "salaryRange": "3\u20135 LPA",
    "applyUrl": "https://example.com/jobs/razorpay-machine-learning-intern",
    "description": "Razorpay is hiring a Machine Learning Intern to help build next-generation tech solutions. The ideal candidate has experience with Spring Boot and a passion for learning new technologies. You will work closely with senior engineers in a fast-paced environment. Excellent communication skills and a team-player mindset are essential."
  },
  {
    "id": "job_1047",
    "title": "React Developer",
    "company": "ShareChat",
    "location": "Remote",
    "mode": "Remote",
    "experience": "0-1",
    "skills": [
      "Git",
      "Java",
      "Django",
      "TypeScript"
    ],
    "source": "Naukri",
    "postedDaysAgo": 3,
    "salaryRange": "6\u201310 LPA",
    "applyUrl": "https://example.com/jobs/sharechat-react-developer",
    "description": "Exciting opportunity for a React Developer at ShareChat. We are seeking candidates with strong fundamentals in computer science and hands-on experience in Django. You'll be involved in the full software development lifecycle. We offer a great work culture and competitive benefits."
  },
  {
    "id": "job_1048",
    "title": "Backend Engineer",
    "company": "Swiggy",
    "location": "Pune",
    "mode": "Hybrid",
    "experience": "0-1",
    "skills": [
      "HTML",
      "CSS",
      "Java",
      "React"
    ],
    "source": "Indeed",
    "postedDaysAgo": 8,
    "salaryRange": "4\u20136 LPA",
    "applyUrl": "https://example.com/jobs/swiggy-backend-engineer",
    "description": "Exciting opportunity for a Backend Engineer at Swiggy. We are seeking candidates with strong fundamentals in computer science and hands-on experience in Java. You'll be involved in the full software development lifecycle. We offer a great work culture and competitive benefits."
  },
  {
    "id": "job_1049",
    "title": "Java Developer",
    "company": "Capgemini",
    "location": "Remote",
    "mode": "Remote",
    "experience": "Fresher",
    "skills": [
      "PostgreSQL",
      "TypeScript",
      "HTML"
    ],
    "source": "Naukri",
    "postedDaysAgo": 6,
    "salaryRange": "3\u20135 LPA",
    "applyUrl": "https://example.com/jobs/capgemini-java-developer",
    "description": "Capgemini is hiring a Java Developer to help build next-generation tech solutions. The ideal candidate has experience with PostgreSQL and a passion for learning new technologies. You will work closely with senior engineers in a fast-paced environment. Excellent communication skills and a team-player mindset are essential."
  },
  {
    "id": "job_1050",
    "title": "QA Intern",
    "company": "Dunzo",
    "location": "Mumbai",
    "mode": "Hybrid",
    "experience": "Fresher",
    "skills": [
      "Python",
      "Spring Boot",
      "Docker",
      "React",
      "CSS"
    ],
    "source": "Naukri",
    "postedDaysAgo": 0,
    "salaryRange": "4\u20136 LPA",
    "applyUrl": "https://example.com/jobs/dunzo-qa-intern",
    "description": "We are looking for a highly motivated QA Intern to join our growing team at Dunzo. You will be responsible for developing scalable applications and collaborating with cross-functional teams. Strong problem-solving skills and proficiency in Python and Spring Boot are required. Join us to build impactful products."
  },
  {
    "id": "job_1051",
    "title": "Frontend Intern",
    "company": "IBM",
    "location": "Bangalore",
    "mode": "Onsite",
    "experience": "Fresher",
    "skills": [
      "Node.js",
      "HTML",
      "AWS",
      "PostgreSQL",
      "Kubernetes"
    ],
    "source": "LinkedIn",
    "postedDaysAgo": 2,
    "salaryRange": "3\u20135 LPA",
    "applyUrl": "https://example.com/jobs/ibm-frontend-intern",
    "description": "IBM is hiring a Frontend Intern to help build next-generation tech solutions. The ideal candidate has experience with Node.js and a passion for learning new technologies. You will work closely with senior engineers in a fast-paced environment. Excellent communication skills and a team-player mindset are essential."
  },
  {
    "id": "job_1052",
    "title": "Junior Backend Developer",
    "company": "CRED",
    "location": "Remote",
    "mode": "Remote",
    "experience": "1-3",
    "skills": [
      "HTML",
      "Django",
      "CSS",
      "AWS"
    ],
    "source": "LinkedIn",
    "postedDaysAgo": 9,
    "salaryRange": "8\u201315 LPA",
    "applyUrl": "https://example.com/jobs/cred-junior-backend-developer",
    "description": "We are looking for a highly motivated Junior Backend Developer to join our growing team at CRED. You will be responsible for developing scalable applications and collaborating with cross-functional teams. Strong problem-solving skills and proficiency in HTML and Django are required. Join us to build impactful products."
  },
  {
    "id": "job_1053",
    "title": "Full Stack Developer",
    "company": "Udaan",
    "location": "Remote",
    "mode": "Remote",
    "experience": "1-3",
    "skills": [
      "Python",
      "Spring Boot",
      "Linux",
      "MongoDB",
      "HTML"
    ],
    "source": "Indeed",
    "postedDaysAgo": 9,
    "salaryRange": "8\u201315 LPA",
    "applyUrl": "https://example.com/jobs/udaan-full-stack-developer",
    "description": "We are looking for a highly motivated Full Stack Developer to join our growing team at Udaan. You will be responsible for developing scalable applications and collaborating with cross-functional teams. Strong problem-solving skills and proficiency in Python and Spring Boot are required. Join us to build impactful products."
  },
  {
    "id": "job_1054",
    "title": "React Developer",
    "company": "Zerodha",
    "location": "Remote",
    "mode": "Remote",
    "experience": "3-5",
    "skills": [
      "PostgreSQL",
      "C++",
      "MongoDB",
      "SQL"
    ],
    "source": "Naukri",
    "postedDaysAgo": 1,
    "salaryRange": "18\u201330 LPA",
    "applyUrl": "https://example.com/jobs/zerodha-react-developer",
    "description": "Exciting opportunity for a React Developer at Zerodha. We are seeking candidates with strong fundamentals in computer science and hands-on experience in MongoDB. You'll be involved in the full software development lifecycle. We offer a great work culture and competitive benefits."
  },
  {
    "id": "job_1055",
    "title": "React Developer",
    "company": "Zerodha",
    "location": "Gurgaon",
    "mode": "Onsite",
    "experience": "3-5",
    "skills": [
      "Kubernetes",
      "TypeScript",
      "Docker",
      "React",
      "CSS"
    ],
    "source": "Naukri",
    "postedDaysAgo": 6,
    "salaryRange": "20\u201335 LPA",
    "applyUrl": "https://example.com/jobs/zerodha-react-developer",
    "description": "Zerodha is hiring a React Developer to help build next-generation tech solutions. The ideal candidate has experience with Kubernetes and a passion for learning new technologies. You will work closely with senior engineers in a fast-paced environment. Excellent communication skills and a team-player mindset are essential."
  },
  {
    "id": "job_1056",
    "title": "Frontend Intern",
    "company": "Dunzo",
    "location": "Delhi",
    "mode": "Onsite",
    "experience": "Fresher",
    "skills": [
      "SQL",
      "Git",
      "AWS",
      "Spring Boot"
    ],
    "source": "Naukri",
    "postedDaysAgo": 0,
    "salaryRange": "3\u20135 LPA",
    "applyUrl": "https://example.com/jobs/dunzo-frontend-intern",
    "description": "Dunzo is hiring a Frontend Intern to help build next-generation tech solutions. The ideal candidate has experience with SQL and a passion for learning new technologies. You will work closely with senior engineers in a fast-paced environment. Excellent communication skills and a team-player mindset are essential."
  },
  {
    "id": "job_1057",
    "title": "Data Analyst Intern",
    "company": "SAP",
    "location": "Gurgaon",
    "mode": "Onsite",
    "experience": "Fresher",
    "skills": [
      "MongoDB",
      "Git",
      "Linux"
    ],
    "source": "Indeed",
    "postedDaysAgo": 3,
    "salaryRange": "\u20b915k\u2013\u20b940k/month Internship",
    "applyUrl": "https://example.com/jobs/sap-data-analyst-intern",
    "description": "We are looking for a highly motivated Data Analyst Intern to join our growing team at SAP. You will be responsible for developing scalable applications and collaborating with cross-functional teams. Strong problem-solving skills and proficiency in MongoDB and Git are required. Join us to build impactful products."
  },
  {
    "id": "job_1058",
    "title": "Frontend Developer",
    "company": "Paytm",
    "location": "Delhi",
    "mode": "Hybrid",
    "experience": "Fresher",
    "skills": [
      "Docker",
      "JavaScript",
      "Spring Boot",
      "Git"
    ],
    "source": "LinkedIn",
    "postedDaysAgo": 4,
    "salaryRange": "\u20b915k\u2013\u20b940k/month Internship",
    "applyUrl": "https://example.com/jobs/paytm-frontend-developer",
    "description": "Exciting opportunity for a Frontend Developer at Paytm. We are seeking candidates with strong fundamentals in computer science and hands-on experience in Spring Boot. You'll be involved in the full software development lifecycle. We offer a great work culture and competitive benefits."
  },
  {
    "id": "job_1059",
    "title": "React Developer",
    "company": "Flipkart",
    "location": "Mumbai",
    "mode": "Onsite",
    "experience": "1-3",
    "skills": [
      "Kubernetes",
      "Docker",
      "Node.js",
      "AWS"
    ],
    "source": "Naukri",
    "postedDaysAgo": 7,
    "salaryRange": "10\u201318 LPA",
    "applyUrl": "https://example.com/jobs/flipkart-react-developer",
    "description": "Flipkart is hiring a React Developer to help build next-generation tech solutions. The ideal candidate has experience with Kubernetes and a passion for learning new technologies. You will work closely with senior engineers in a fast-paced environment. Excellent communication skills and a team-player mindset are essential."
  },
  {
    "id": "job_1060",
    "title": "Graduate Engineer Trainee",
    "company": "ShareChat",
    "location": "Remote",
    "mode": "Remote",
    "experience": "Fresher",
    "skills": [
      "Kubernetes",
      "HTML",
      "Jenkins",
      "JavaScript"
    ],
    "source": "LinkedIn",
    "postedDaysAgo": 3,
    "salaryRange": "4\u20136 LPA",
    "applyUrl": "https://example.com/jobs/sharechat-graduate-engineer-trainee",
    "description": "We are looking for a highly motivated Graduate Engineer Trainee to join our growing team at ShareChat. You will be responsible for developing scalable applications and collaborating with cross-functional teams. Strong problem-solving skills and proficiency in Kubernetes and HTML are required. Join us to build impactful products."
  }
];
