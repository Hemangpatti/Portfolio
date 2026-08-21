export const portfolioData = {
  name: 'Hemang Patti',
  title: 'Data Analyst | Data Science | Machine Learning',
  tagline: 'Turning data into insights, models, and practical solutions.',
  location: 'Bangalore, India',
  email: 'hemangpatti@gmail.com',
  phone: '+91 93816 68794',
  linkedin: 'https://www.linkedin.com/in/hemangpatti/',
  github: '',
  resumeUrl: '/resume/Hemang_Patti_ATS_Resume.pdf',
  education: [
    { degree:'Bachelor of Computer Science and Engineering', school:'REVA University, Bangalore', meta:'CGPA: 7.0/10.0', dates:'2022–2026' },
    { degree:'Pre-University College (PUC)', school:'Narayana PU College, Bangalore', meta:'64%', dates:'2020–2022' },
    { degree:'Class X', school:'Narayana Olympiad School, Bangalore', meta:'60%', dates:'2019–2020' }
  ],
  experience: [
    { role:'Media Associate', org:'DNEG', dates:'Mar 2026 - Present', type:'Experience', bullets:['Added and synchronized multilingual subtitle files to media content.','Performed subtitle quality checks for accuracy, consistency and encoding.','Managed subtitle integration workflows while meeting project deadlines.'] },
    { role:'Data Analytics Trainee', org:'Internship Studio', dates:'Aug 2024 - Oct 2024', type:'Trainee experience', bullets:['Conducted end-to-end COVID-19 data analysis using Pandas, Seaborn and Matplotlib.','Deployed a Node.js web application on AWS EC2 with S3 image hosting and access controls using VPC and IAM roles.'] }
  ],
  skills: {
    'Programming':['Python','C'], 'Data & Analytics':['Pandas','NumPy','Matplotlib','Seaborn','Power BI','Plotly','Excel'],
    'Databases':['SQL','MySQL','MongoDB','NoSQL'], 'Machine Learning':['Scikit-learn','Random Forest','TF-IDF'],
    'Web':['HTML','CSS','JavaScript','React.js','Node.js','Express.js','PHP'],
    'Other Project Technologies':['Streamlit','SQLite','Solidity','Web3.js','Arduino','Embedded C']
  },
  projects:[
    {id:'portfolio',name:'Personal Portfolio & Recruiter Hub',category:['Web Development','Cloud'],description:'Responsive portfolio website showcasing projects, skills and experience, with a serverless contact workflow and protected admin inbox for managing recruiter messages.',tech:['HTML','CSS','JavaScript','Node.js','Vercel Serverless Functions','Neon Postgres'],overview:'A production-focused personal portfolio designed to give recruiters a fast, clear view of experience, skills and selected work.',problem:'Present professional experience and projects in one polished, recruiter-friendly site while providing a reliable way to receive and manage enquiries.',approach:'Build a responsive static interface backed by Vercel serverless API routes and a Neon Postgres message store, with authenticated admin access.',github:'https://github.com/Hemangpatti/Portfolio',live:'https://hemang-patti-portfolio.vercel.app',documentation:'',image:''},
    {id:'jobs',name:'IT Job Market Analysis (2019–2023)',category:['Data Analysis'],description:'Large-scale analysis of IT job trends from 2019–2023, identifying top roles, skill demands and salary patterns using real-world datasets.',tech:['Google Colab','Python','Pandas','NumPy','Matplotlib','Big Data concepts'],overview:'A data-analysis project focused on trends in IT jobs, roles, skills and salary patterns.',problem:'Understand how the IT job market changed across 2019–2023.',approach:'Clean, explore and visualize job-market data to surface trends and patterns.',github:'',live:'',documentation:'',image:''},
    {id:'career',name:'AI-Based Career Guidance System',category:['Machine Learning','AI'],description:'AI-based career guidance platform integrating machine-learning models for personalized career prediction, student-counsellor interaction and intelligent roadmap generation.',tech:['Python','Streamlit','Scikit-learn','Random Forest','TF-IDF','SQLite','Plotly','GitHub','HTML','CSS'],overview:'A machine-learning career guidance platform combining student information with recommendation workflows.',problem:'Provide structured career guidance from academic, skills and interests information.',approach:'Use TF-IDF for text processing and a Random Forest classifier for career prediction, with Streamlit for the interface.',github:'',live:'',documentation:'',image:''},
    {id:'disaster',name:'Community Disaster Training Website',category:['Web Development','AI','Blockchain','Cloud'],description:'Full-stack disaster preparedness platform integrating AI-based training, real-time SOS alerts and blockchain for transparent relief fund management.',tech:['React.js','Node.js','Express.js','MongoDB','Solidity','Ethereum','Web3.js','AWS','GitHub','HTML','CSS'],overview:'A full-stack disaster preparedness platform combining training, alerts and relief-fund workflows.',problem:'Provide a centralized platform for disaster preparedness and response features.',approach:'Combine a web frontend, backend services, database, AWS components and blockchain functionality.',github:'',live:'',documentation:'',image:''},
    {id:'wedding',name:'Wedding Planning Website',category:['Web Development'],description:'Platform for managing wedding events including venue booking, vendor coordination and budget tracking.',tech:['HTML','CSS','JavaScript','PHP','MySQL'],overview:'A web platform for organizing wedding-related activities and budgets.',problem:'Bring event planning activities into one web interface.',approach:'Build frontend pages with a PHP/MySQL-backed workflow.',github:'',live:'',documentation:'',image:''},
    {id:'lpg',name:'LPG Leakage Detection System',category:['IoT'],description:'Real-time gas leakage detection system using sensors and microcontrollers for home safety.',tech:['MQ-2 Gas Sensor','Arduino','Buzzer','Embedded C','DC Motor','Fan'],overview:'An embedded safety system for detecting gas leakage and triggering alerts.',problem:'Detect LPG leakage quickly and activate a safety response.',approach:'Use an MQ-2 sensor with Arduino and alert/response components.',github:'',live:'',documentation:'',image:''},
    {id:'covid',name:'COVID-19 Data Analysis & Visualization',category:['Data Analysis'],description:'End-to-end analysis of COVID-19 data, identifying trends and visualizing patterns using statistical insights.',tech:['Python','Pandas','Seaborn','Matplotlib','Jupyter Notebook'],overview:'An exploratory data-analysis project focused on COVID-19 trends.',problem:'Understand patterns and trends in COVID-19 data.',approach:'Analyze, visualize and interpret the supplied dataset without inventing numerical outcomes.',github:'',live:'',documentation:'',image:''}
  ],
  certifications:[
    ['Electronic Arts — Product Management','Electronic Arts','Product Management'],['IBM Big Data 101','IBM','Data'],['Tata Group — Data Visualisation: Empowering Business with Effective Insights','Tata Group','Data Visualization'],['IBM Hadoop 101','IBM','Big Data'],['Siemens Mobility — Project Manager','Siemens','Project Management'],['IBM Spark Fundamentals','IBM','Big Data'],['Deloitte Australia — Data Analytics','Deloitte','Data Analytics'],['Accenture North America — Data Analytics','Accenture','Data Analytics'],['TrendingSkills — Flutter Development','TrendingSkills','Development'],['Infotech — Cybersecurity','Infotech','Cybersecurity'],['bitLabs — HTML and CSS','bitLabs','Web'],['bitLabs — Python','bitLabs','Programming'],['bitLabs — SQL','bitLabs','Databases'],['Vodafone Idea Foundation — Machine Learning','Vodafone Idea Foundation','Machine Learning']
  ]
};
