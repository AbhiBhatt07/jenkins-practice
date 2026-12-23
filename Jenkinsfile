pipeline {
  agent any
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
    stage('Docker login') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub',
        usernameVariable: 'DH_USER', passwordVariable: 'DH_PASS')]) {
          sh 'echo "$DH_PASS" | docker login -u $DH_USER --password-stdin'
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