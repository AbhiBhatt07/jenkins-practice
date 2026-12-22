pipeline {
  agent { docker {image 'node:24-alpine'}}
  stages {
    stage('Install') { 
      steps { sh 'npm ci'} 
    }
    stage('Test') {
      steps { sh 'npm test' }
    }
    stage('Deploy') {
      steps { echo 'Deploying' }
    }
  }
}
  