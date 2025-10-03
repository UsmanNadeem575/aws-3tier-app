# 3-Tier Web Application Deployment on AWS

A professional 3-tier web application consisting of:

- **Frontend:** React
- **Backend:** Flask
- **Database:** PostgreSQL (AWS RDS)

This application allows users to **add, retrieve, and delete entries**. The frontend communicates with the backend via REST API, and the backend stores data in PostgreSQL.

---

## Table of Contents

1. [Prerequisites](#prerequisites)  
2. [Project Structure](#project-structure)  
3. [Step 1: Create Database](#step-1-create-database)  
4. [Step 2: Setup Backend](#step-2-setup-backend)  
5. [Step 3: Setup Frontend](#step-3-setup-frontend)  
6. [Step 4: Run Backend Locally](#step-4-run-backend-locally)  
7. [Step 5: Deploy Backend on Elastic Beanstalk](#step-5-deploy-backend-on-elastic-beanstalk)  
8. [Step 6: Deploy Frontend on S3](#step-6-deploy-frontend-on-s3)  
9. [Additional Notes](#additional-notes)  
10. [License](#license)

---

## Prerequisites

- AWS Account with access to:
  - S3
  - EC2
  - RDS
  - Elastic Beanstalk (optional)
- Node.js and npm installed
- Python 3.x installed
- PostgreSQL database (AWS RDS)
- Git to clone this repository

---

## Project Structure

After cloning this repository, you will have:

frontend/ # React frontend project
backend/ # Flask backend project


- `frontend`: Already contains all React code  
- `backend`: Already contains all Flask code and requirements  

> **Note:** You do not need to write any code. Just clone and deploy.

---

## Step 1: Create Database

1. Go to **AWS RDS** → Click **Create Database**  
2. Select **PostgreSQL** and complete setup (DB name, username, password, etc.)  
3. Configure **VPC Security Group** → Edit **Inbound Rules**:  
   - Add **PostgreSQL rule (port 5432)** to allow backend access  
4. Note the **DB endpoint** for backend configuration.

---

## Step 2: Setup Backend (Flask)

1. Clone this repository and navigate to the backend folder:

```bash
git clone https://github.com/UsmanNadeem575/aws-3tier-app.git
cd your-repo/backend
```
2. Create a Python virtual environment and activate it:

# 3️⃣ Create a virtual environment (venv)
python -m venv venv

# 4️⃣ Activate the virtual environment
source venv/Scripts/activate
# You should see (venv) at the beginning of the prompt

# 5️⃣ Upgrade pip (optional but recommended)
python -m pip install --upgrade pip

# 6️⃣ Install dependencies from requirements.txt
pip install -r requirements.txt

# 7️⃣ Run the Flask backend
python app.py


## Step 3: Setup Frontend (React)

Navigate to the frontend folder:

```bash
cd ../frontend
```

```bash 
npm install
```

---

# Now Test Locally 

for frontend run : 
```bash 
npm start 
```

for backend run : 
```bash 
python app.py 
```

---

# Step 4: Deploy Backend on Elastic Beanstalk

1) Create a zip file containing app.py and requirements.txt and Procfile
2) Go to AWS Elastic Beanstalk → Create Application
3) Configure Environment, Service, Networking → Default options
4) Configure EC2 Security Group → Add HTTP (port 80) inbound rule
5) Deploy the zip file and wait until the environment is running
6) Note the backend URL to connect with frontend.


# Step 5: Deploy Frontend on S3

1) Go to AWS S3 → Create a bucket
2) Set default configurations and ensure public access is allowed
3) Upload all contents of the build/ folder to the S3 bucket root
4) Enable Static Website Hosting:
5) Index Document: index.html
6) Error Document: index.html
7) Open the S3 website endpoint → React UI should load and connect to the backend.