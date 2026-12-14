
pipeline {
    agent any

    options {
        timeout(time: 20, unit: 'MINUTES')
    }

    environment {
        IMAGE_TAG = "${BUILD_NUMBER}"
        DOCKER_REPO = 'employee-app'
    }

    parameters {
        string(
            name: 'APP_NAME',
            defaultValue: 'employee-app',
            description: 'Application name'
        )

        choice(
            name: 'DEPLOY_ENV',
            choices: ['development', 'production'],
            description: 'Select deployment environment'
        )

        booleanParam(
            name: 'RUN_TESTS',
            defaultValue: true,
            description: 'Do you want to run tests?'
        )
    }

    stages {

        stage('Checkout') {
            steps {
                echo '======= Checkout ======='
                git branch: 'main',
                    url: 'https://github.com/karthibalaraman/employee-management-cicd-docker.git'
            }
        }

        stage('Install') {
            steps {
                dir('backend') {
                    sh 'npm ci'
                }
            }
        }

        stage('Test') {
            when {
                expression {
                    params.RUN_TESTS == true
                }
            }
            steps {
                dir('backend') {
                    sh 'npm test'
                }
            }
        }

        stage('Docker Build') {
            steps {
                dir('backend') {
                    sh 'docker build -t "$APP_NAME:$IMAGE_TAG" .'
                }
            }
        }

        stage('Docker Login and Push') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub-employee',
                        usernameVariable: 'DOCKER_USER',
                        passwordVariable: 'DOCKER_PASS'
                    )
                ]) {
                    sh '''
                        echo "$DOCKER_PASS" | docker login \
                        -u "$DOCKER_USER" --password-stdin

                        docker tag "$APP_NAME:$IMAGE_TAG" \
                        "$DOCKER_USER/$DOCKER_REPO:$IMAGE_TAG"

                        docker push "$DOCKER_USER/$DOCKER_REPO:$IMAGE_TAG"
                    '''
                }
            }
        }

        stage('Deploy') {
            steps {
                echo "Deploying to ${params.DEPLOY_ENV}"

                sh '''
                    docker stop employee-app || true
                    docker rm employee-app || true

                    docker run -d \
                    --name employee-app \
                    --restart always \
                    -p 8090:5000 \
                    "$APP_NAME:$IMAGE_TAG"
                '''
            }
        }

        stage('Verification') {
            steps {
                retry(3) {
                    sh '''
                        sleep 5
                        curl --fail --silent --show-error \
                        http://host.docker.internal:8090/health
                    '''
                }
            }
        }
    }

    post {
        always {
            echo 'Pipeline execution completed.'
        }

        success {
            echo 'Employee application CI/CD pipeline SUCCESS!'
        }

        failure {
            echo 'Employee application CI/CD pipeline FAILED!'
        }
    }
}
