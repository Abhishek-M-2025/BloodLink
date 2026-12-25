import { defineBackend } from '@aws-amplify/backend';
import { data } from './data/resource';

/**
 * BloodLink AWS Amplify Gen 2 Backend Definition
 *
 * Strictly uses ONLY two AWS services:
 * 1. AWS Amplify (Hosting + Gen 2 Data layer)
 * 2. Amazon DynamoDB (provisioned automatically by Amplify Gen 2 Data models)
 *
 * No Cognito, Lambda, SNS, or S3 resources are provisioned in this MVP.
 * See README.md for the explicit security tradeoffs of operating without auth/Lambda.
 */
defineBackend({
  data,
});
