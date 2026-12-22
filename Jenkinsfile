pipeline {
  agent any
  stages {
    stage('Build') {
      steps { echo 'Building from GitHub' }
    }
    stage('Show files') {
      steps { sh 'ls -la' }
    }
    stage('Deploy') {
      steps { echo 'Deploying' }
    }
  }
}
