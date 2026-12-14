pipeline {
    agent any

    environments {
        IMAGE_TAG = 'BUILD_NUMBER'
        DOCKER_REPO = 'employee-cicd-docker'

    }

    parameters {
        string(
        name: 'APP_NAME',
        defaultValue: 'Employee-App',
        description: 'application name is employee-app'
    )
    choice(
        name: 'DEPLOY_ENV',
        choices: ['development', 'production'],
        description: 'Select deployment environment'
    )

    parameters {
    booleanParam(
        name: 'RUN_TESTS',
        defaultValue: true,
        description: 'Do you want to run tests?'
    )
}

stages{
    stage('Checkout'){
        steps{
            sh 'echo "=======checkout======='
            git branch : 'main', url : 'https://github.com/karthibalaraman/employee-management-cicd-docker.git'

        }
    }

    stage('Install'){
        steps {
            sh 'cd /backend'
            sh 'npm ci'
        }
    }

    stage ('test'){
        when {
            expression{            
                params.DEPLOY_ENV == 'development'
            }
        }

            steps {
                sh '''
                cd /backend
                npm test

                '''
            }
        

    }

    stage ('build'){
        steps {
            sh '''
            docker build ${params.APP_NAME}:${IMAGE_TAG} .

            '''
        }
    }

    stage ('tag'){
        steps {
            sh 'docker tag ${params.APP_NAME}:${IMAGE_TAG} ${DOCKER_REPO}/${DOCKERHUB_USERNAME}:${IMAGE_TAG}'
        }
    }
    
    stage('Docker Login') {
    steps {
        withCredentials([
            usernamePassword(
                credentialsId: 'dockerhub-employee',
                usernameVariable: 'DOCKERHUB_USERNAME',
                passwordVariable: 'DOCKERHUB_PASSWORD'
            )
        ]) {
            sh '''
                echo "$DOCKERHUB_PASSWORD" | docker login \
                -u "$DOCKERHUB_USERNAME" --password-stdin
            '''
        }
    }
}

    
}


}
}