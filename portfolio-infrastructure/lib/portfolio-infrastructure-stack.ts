import * as cdk from 'aws-cdk-lib';
import * as amplify from '@aws-cdk/aws-amplify-alpha'
import * as codebuild from 'aws-cdk-lib/aws-codebuild'
import { Construct } from 'constructs';
import { version } from 'os';
// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class PortfolioInfrastructureStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // Amplify Application

    const amplifyApp = new amplify.App(this, 'PortfolioApplication1',{
      appName: 'Portfolio1',
      sourceCodeProvider: new amplify.GitHubSourceCodeProvider({
        owner: 'Zaid-dagbanbia',
        repository: 'portfolio_project',
        oauthToken: cdk.SecretValue.secretsManager('github-token')
      }),

      // Build Specification

      buildSpec: codebuild.BuildSpec.fromObjectToYaml({
        version:'1.0',
        frontend:{
          phases:{
            preBuild:{
              commands: [
                'echo "starting this build"',
                'cd portfolio',
                'npm install'
              ],
            },
            build:{
              commands:[
                'echo "building our nextjs app....." ',
                'npm run build',
                'echo "build is completed"'
              ],
            },
          },
          artifacts:{
            baseDirectory: 'portfolio/out',
            files:['**/*'],
          },
          cache:{
            paths: [
              'portfolio/node_modules/**/*',
              'portfolio/.next/cache/**/*'
            ]
          }
        }
      })

    })
    const mainBranck = amplifyApp.addBranch('main',{
      autoBuild:true
    })

    
  }
}
