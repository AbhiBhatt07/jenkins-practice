pipeline {
  agent any
  triggers {
    pollSCM('H/2 * * * *')   // check GitHub every 2 minutes
  }
  environment {
    IMAGE = 'abhishekbhatt0/jenkins-practice'
    TAG = "${env.BUILD_NUMBER}"
  }
  stages {
    stage('Test') {
      agent {
        docker {
          image 'node:24-alpine'
          reuseNode true
        }
      }
      steps {
        sh 'npm ci'
        sh 'npm test'
      }
    }
    stage('Build Image') {
      steps {
        sh 'docker build -t $IMAGE:$TAG .'
      }
    }
    stage('Push Image') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub', 
        usernameVariable: 'DH_USER', passwordVariable: 'DH_PASS')]) {
          sh 'echo "$DH_PASS" | docker login -u "$DH_USER" --password-stdin'
          sh 'docker push $IMAGE:$TAG'
        }
      }
    } 
  }
  post {
    always {
      sh 'docker logout'
    }
  }
}

