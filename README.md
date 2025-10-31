# LinkSavvy AI

LinkSavvy AI is a smart web application designed to save and categorize web links effortlessly. It leverages the power of the Google Gemini API to automatically read article content from a URL, generate a concise summary, and suggest relevant tags. This helps you organize, recall, and manage information with ease.

Built with React and Tailwind CSS, the application features a clean, professional, and responsive user interface. It uses Firebase for secure Google Sign-In authentication and Google Cloud Firestore for a real-time, persistent database, ensuring your data is always safe and up-to-date.

## Key Features

- **AI-Powered Summarization**: Automatically generates summaries and tags for any link using the Gemini API.
- **Secure Authentication**: Full user authentication system powered by Google Sign-In via Firebase.
- **Real-time Cloud Database**: All links are saved to and fetched from Google Cloud Firestore, with changes reflected instantly.
- **Modern UI**: A responsive, intuitive, and aesthetically pleasing interface built with React and Tailwind CSS.
- **Zero Build Setup**: Runs directly in the browser using modern ES modules and import maps, requiring no local build process.
- **Cloud-Native**: Designed to be deployed seamlessly on Google Cloud.

![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)


## Technology Stack

- **Frontend**: React, Tailwind CSS
- **Authentication**: Firebase Authentication
- **Database**: Google Cloud Firestore
- **AI Model**: Google Gemini (`gemini-flash-lite-latest`)
- **Deployment**: Docker, Nginx, Google Cloud Run

---

## Deployment Guide: LinkSavvy AI on Google Cloud Run

This guide provides step-by-step instructions to containerize this static web application and deploy it to Google Cloud Run.

### Prerequisites

1.  **Google Cloud Project**: You need a Google Cloud project with billing enabled. The project ID for this setup is `hip-plexus-476105-h6`.
2.  **Google Cloud SDK**: Install and initialize the `gcloud` command-line tool. [Installation Guide](https://cloud.google.com/sdk/docs/install).
3.  **Docker**: Install Docker on your local machine. [Installation Guide](https://docs.docker.com/get-docker/).
4.  **Enabled APIs**: Ensure the **Cloud Run API** and **Artifact Registry API** are enabled in your GCP project. You can enable them with:
    ```sh
    gcloud services enable run.googleapis.com artifactregistry.googleapis.com
    ```
5.  **Gemini API Key**: You must have a valid Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey).

### Step 1: Finalize Firebase Configuration

Before deploying, ensure your Firebase project is correctly set up.

1.  Navigate to the [Firebase Console](https://console.firebase.google.com/).
2.  Select your project (`hip-plexus-476105-h6`).
3.  Go to **Authentication** -> **Sign-in method** and confirm that the **Google** provider is enabled.
4.  Go to **Firestore Database** and ensure you have a database created in **Native mode**.

### Step 2: Create a Dockerfile

To run on Cloud Run, we need to package our application into a container image. We will use a lightweight Nginx web server to serve our static files.

Create a new file named `Dockerfile` in the root of your project with the following content:

```dockerfile
# Use the official Nginx image as a base
FROM nginx:1.25-alpine

# Remove the default Nginx configuration file
RUN rm /etc/nginx/conf.d/default.conf

# Copy the application files to the Nginx HTML directory
# This includes index.html, index.tsx, and all component/service directories
COPY . /usr/share/nginx/html

# Note: Since this project uses ES modules and has no build step,
# we copy the source files (.tsx) directly. The browser will handle them.

# Expose port 80 for Nginx
EXPOSE 80

# The command to start Nginx when the container launches
CMD ["nginx", "-g", "daemon off;"]
```

### Step 3: Build and Push the Docker Image

Next, we'll build the Docker image and push it to Google Artifact Registry, a private container registry.

1.  **Create an Artifact Registry Repository**:
    Choose a region (e.g., `us-central1`) and create a repository to store your image.

    ```sh
    gcloud artifacts repositories create linksavvy-ai-repo \
      --repository-format=docker \
      --location=us-central1 \
      --description="Docker repository for LinkSavvy AI"
    ```

2.  **Configure Docker Authentication**:
    Set up Docker to authenticate with Artifact Registry.

    ```sh
    gcloud auth configure-docker us-central1-docker.pkg.dev
    ```

3.  **Build and Tag the Image**:
    Build the Docker image. Replace `us-central1` with your chosen region if different.

    ```sh
    docker build -t us-central1-docker.pkg.dev/hip-plexus-476105-h6/linksavvy-ai-repo/linksavvy-ai:latest .
    ```

4.  **Push the Image**:
    Push your newly built image to the repository.

    ```sh
    docker push us-central1-docker.pkg.dev/hip-plexus-476105-h6/linksavvy-ai-repo/linksavvy-ai:latest
    ```

### Step 4: Deploy to Cloud Run

Now we can deploy the container image to Cloud Run.

1.  **Run the Deployment Command**:
    This command deploys the image, allows public access, and securely sets your Gemini API key as an environment variable.

    **Replace `YOUR_GEMINI_API_KEY` with your actual key.**

    ```sh
    gcloud run deploy linksavvy-ai \
      --image=us-central1-docker.pkg.dev/hip-plexus-476105-h6/linksavvy-ai-repo/linksavvy-ai:latest \
      --platform=managed \
      --region=us-central1 \
      --allow-unauthenticated \
      --set-env-vars="API_KEY=YOUR_GEMINI_API_KEY"
    ```

2.  After the deployment finishes, the command line will output the **Service URL**. Copy this URL.

### Step 5: Authorize the Deployed Domain

This final step is critical for Google Sign-In to work on your deployed application.

1.  Go back to the [Firebase Console](https://console.firebase.google.com/).
2.  Navigate to **Authentication** -> **Settings** -> **Authorized domains**.
3.  Click **Add domain** and paste the **Service URL** you copied from the Cloud Run deployment (e.g., `linksavvy-ai-xxxxxxxxxx-uc.a.run.app`).

**Congratulations!** Your LinkSavvy AI application is now live and fully functional on Google Cloud Run. You can visit the service URL to start saving and summarizing links.
