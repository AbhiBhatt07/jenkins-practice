pipeline {
    // Run the pipeline on any available Jenkins agent/node
    agent any

    triggers {
        // Automatically poll the Git repository every 2 minutes for new commits
        // 'H' spreads the load evenly across the minute to prevent server spikes
        pollSCM('H/2 * * * *') 
    }

    environment {
        // Define the Docker Hub repository name
        IMAGE = 'abhishekbhatt0/jenkins-practice'
        // Tag each image uniquely using Jenkins' built-in build number (e.g., 1, 2, 3)
        TAG = "${env.BUILD_NUMBER}"
    }

    stages {
        stage('Test') {
            agent {
                docker {
                    // Spin up a lightweight Node.js 24 container to run the tests
                    image 'node:24-alpine'
                    // Run the container on the same workspace/node to avoid re-cloning code
                    reuseNode true
                }
            }
            steps {
                // Perform a clean install of dependencies directly from package-lock.json
                sh 'npm ci'
                // Execute the test suite
                sh 'npm test'
            }
        }

        stage('Build Image') {
            steps {
                // Build the Docker image using the Dockerfile in the root directory
                // Tags the image as: abhishekbhatt0/jenkins-practice:<BUILD_NUMBER>
                sh 'docker build -t $IMAGE:$TAG .'
            }
        }

        stage('Push Image') {
            steps {
                // Securely fetch Docker Hub credentials stored in Jenkins Credentials Manager (ID: 'dockerhub')
                withCredentials([usernamePassword(credentialsId: 'dockerhub', usernameVariable: 'DH_USER', passwordVariable: 'DH_PASS')]) {
                    // Log in to Docker Hub securely using --password-stdin so the password isn't exposed in logs
                    sh 'echo "$DH_PASS" | docker login -u "$DH_USER" --password-stdin'
                    // Push the newly built image to Docker Hub
                    sh 'docker push $IMAGE:$TAG'
                }
            }
        }
        stage('Deploy') {
            steps {
                // remove the old app (no error if there is none)
                sh 'docker rm -f mayapp || true'
                // start the new version
                sh 'docker run -d --name myapp --restart unless-stopped -p 3000:3000 $IMAGE:$TAG'
                // wait 5 sec for it to start
                sleep 5
                // check that it answers; if not, ht builds turns red
                sh 'docker exec myapp wget -q0- http://127.0.0.1:3000'
            }
        }
    }

    post {
        // Runs at the end of the pipeline regardless of whether stages succeeded or failed
        always {
            // Log out of Docker Hub to ensure no credentials remain cached on the build agent
            sh 'docker logout'
        }
    }
}
