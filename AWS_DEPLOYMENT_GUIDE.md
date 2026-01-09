# AWS Deployment Guide for DSA Sheet App

## 1. Prerequisites
- An active AWS Account.
- AWS CLI installed (optional, but good) or access to AWS Console.
- `git` installed on your local machine.

## 2. Launch an EC2 Instance
1.  **Login** to AWS Console > EC2 > Launch Instance.
2.  **Name**: `DSA-Sheet-Server`.
3.  **AMI**: Ubuntu Server 22.04 LTS (Free tier eligible).
4.  **Instance Type**: t2.micro (Free tier eligible).
5.  **Key Pair**: Create a new key pair (`dsa-key.pem`) and download it.
6.  **Network Settings**: Allow SSH, HTTP, and HTTPS traffic.
7.  **Launch Instance**.

## 3. Configure Security Group
1.  Go to the Instance's **Security Group**.
2.  Edit **Inbound Rules**.
3.  Add Rule: Custom TCP, Port `5173` (Frontend), Source `0.0.0.0/0`.
4.  Add Rule: Custom TCP, Port `5000` (Backend - optional if accessed only locally, but good for testing), Source `0.0.0.0/0`.
    *Note: In production, you'd usually serve everything on port 80/443 via Nginx reverse proxy.*

## 4. SSH into Instance

**Mac/Linux:**
```bash
chmod 400 dsa-key.pem
ssh -i "dsa-key.pem" ubuntu@<YOUR_EC2_PUBLIC_IP>
```

**Windows (PowerShell):**
`chmod` does not exist on Windows. Instead, you need to restrict permissions using `icacls`.
```powershell
# Reset permissions
icacls.exe "dsa-key.pem" /reset
# Grant read-only access to current user
icacls.exe "dsa-key.pem" /grant:r "$($env:USERNAME):(r)"
# Remove inherited permissions
icacls.exe "dsa-key.pem" /inheritance:r

# Now connect:
ssh -i "dsa-key.pem" ubuntu@<YOUR_EC2_PUBLIC_IP>
```


## 5. Install Docker & Git
Run the following inside the EC2 instance:
```bash
sudo apt-get update
sudo apt-get install -y docker.io docker-compose git
sudo systemctl start docker
sudo systemctl enable docker
sudo usermod -aG docker $USER
# Re-login for group changes to take effect
exit
ssh -i "dsa-key.pem" ubuntu@<YOUR_EC2_PUBLIC_IP>
```

## 6. Clone & Run the Project
```bash
git clone <YOUR_GITHUB_REPO_URL>
cd ApnaCollege_Practical
sudo docker-compose up --build -d
```

## 7. Access the Application
- Open your browser and go to: `http://<YOUR_EC2_PUBLIC_IP>:5173`
- The backend API is available at: `http://<YOUR_EC2_PUBLIC_IP>:5000`

## 8. Database Seeding (First Time)
To populate the problem set:
```bash
sudo docker-compose exec server node seed.js
```
