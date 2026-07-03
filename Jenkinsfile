pipeline {

    agent any

    stages {

        stage('Clone') {

            steps {

                checkout scm

            }

        }

        stage('Build Docker Image') {

            steps {

                sh 'docker build -t sree-corporation .'

            }

        }

        stage('Run Container') {

            steps {

                sh 'docker stop sree-corporation || true'

                sh 'docker rm sree-corporation || true'

                sh 'docker run -d --name sree-corporation -p 8080:80 sree-corporation'

            }

        }

    }

    post {

        success {

            echo 'Deployment Successful'

        }

        failure {

            echo 'Deployment Failed'

        }

    }

}