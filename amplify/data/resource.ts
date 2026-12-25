import { type ClientSchema, a, defineData } from '@aws-amplify/backend';

/**
 * BloodLink DynamoDB Data Schema (AWS Amplify Gen 2)
 *
 * Strictly uses ONLY two AWS services:
 * - AWS Amplify (Gen 2 Data API + Hosting)
 * - Amazon DynamoDB (tables auto-provisioned from these models)
 *
 * Security & Authorization Rules (No Cognito / No Lambda MVP):
 * 1. DonorPrivateContact & BloodRequestPrivateContact:
 *    CREATE-ONLY for publicApiKey. Phone numbers, emails, and private contacts
 *    cannot be read, listed, updated, or deleted publicly.
 * 2. DonorProfile:
 *    CREATE + READ for publicApiKey. Non-sensitive public fields only
 *    (masked display name, blood group, city, area, availability, consent).
 * 3. BloodRequest:
 *    CREATE + READ for publicApiKey. Arbitrary public `update` and `delete`
 *    are disabled at the backend layer (insecure client-side SHA-256 PIN auth
 *    was removed). Status updates must be performed by authorized AWS IAM
 *    administrators/coordinators until authenticated auth/resolvers are approved.
 * 4. RequestStatusEvent:
 *    READ-ONLY for publicApiKey. Prevents public callers from spoofing timeline
 *    history. Only authorized IAM operations append status transition events.
 */
const bloodGroupEnum = a.enum([
  'A_POS',
  'A_NEG',
  'B_POS',
  'B_NEG',
  'AB_POS',
  'AB_NEG',
  'O_POS',
  'O_NEG',
]);

const urgencyEnum = a.enum(['STANDARD', 'URGENT', 'CRITICAL']);

const requestStatusEnum = a.enum([
  'PENDING',
  'DONOR_FOUND',
  'APPOINTMENT_SCHEDULED',
  'COMPLETED',
]);

const schema = a.schema({
  /**
   * Public donor directory record — ZERO phone numbers, emails, or exact home addresses.
   */
  DonorProfile: a
    .model({
      displayName: a.string().required(),
      bloodGroup: bloodGroupEnum,
      city: a.string().required(),
      cityNormalized: a.string().required(),
      area: a.string().required(),
      areaNormalized: a.string().required(),
      isAvailable: a.boolean().required(),
      lastDonationMonth: a.string(),
      eligibilityStatus: a.string().required(),
      consentToReceiveRequests: a.boolean().required(),
      registeredAt: a.string().required(),
    })
    .secondaryIndexes((index) => [
      index('cityNormalized').sortKeys(['areaNormalized']).name('byCityAndArea'),
      index('bloodGroup').sortKeys(['cityNormalized']).name('byBloodGroupAndCity'),
    ])
    .authorization((allow) => [allow.publicApiKey().to(['create', 'read'])]),

  /**
   * Private donor contact record — WRITE-ONLY for public callers.
   * Readable only by authorized AWS IAM administrators.
   */
  DonorPrivateContact: a
    .model({
      donorProfileId: a.string().required(),
      fullName: a.string().required(),
      mobileNumber: a.string().required(),
      email: a.string(),
      bloodGroup: bloodGroupEnum,
      city: a.string().required(),
      area: a.string().required(),
      lastDonationDate: a.string(),
      consentToReceiveRequests: a.boolean().required(),
      consentTimestamp: a.string().required(),
    })
    .authorization((allow) => [allow.publicApiKey().to(['create'])]),

  /**
   * Public blood request record — CREATE + READ only for public callers.
   * ZERO raw phone numbers, emails, or client-side management hashes.
   */
  BloodRequest: a
    .model({
      trackingCode: a.string().required(),
      requesterDisplayName: a.string().required(),
      bloodGroup: bloodGroupEnum,
      unitsRequired: a.integer().required(),
      city: a.string().required(),
      cityNormalized: a.string().required(),
      area: a.string().required(),
      areaNormalized: a.string().required(),
      hospitalName: a.string().required(),
      urgency: urgencyEnum,
      requiredDate: a.string().required(),
      status: requestStatusEnum,
      statusNote: a.string(),
      notes: a.string(),
      createdAtIso: a.string().required(),
      statusUpdatedAt: a.string().required(),
    })
    .secondaryIndexes((index) => [
      index('trackingCode').name('byTrackingCode'),
      index('bloodGroup').sortKeys(['cityNormalized']).name('byRequestBloodGroupAndCity'),
    ])
    .authorization((allow) => [allow.publicApiKey().to(['create', 'read'])]),

  /**
   * Private requester contact record — WRITE-ONLY for public callers.
   * Readable only by authorized AWS IAM administrators.
   */
  BloodRequestPrivateContact: a
    .model({
      bloodRequestId: a.string().required(),
      trackingCode: a.string().required(),
      requesterFullName: a.string().required(),
      contactInfo: a.string().required(),
      hospitalName: a.string().required(),
      consentTimestamp: a.string().required(),
    })
    .authorization((allow) => [allow.publicApiKey().to(['create'])]),

  /**
   * Request status timeline history — READ-ONLY for public callers.
   * Written only by authorized AWS IAM administrators/coordinators.
   */
  RequestStatusEvent: a
    .model({
      bloodRequestId: a.string().required(),
      trackingCode: a.string().required(),
      status: requestStatusEnum,
      note: a.string(),
      updatedByLabel: a.string().required(),
      occurredAt: a.string().required(),
    })
    .secondaryIndexes((index) => [
      index('trackingCode').sortKeys(['occurredAt']).name('byTrackingCodeAndTime'),
    ])
    .authorization((allow) => [allow.publicApiKey().to(['read'])]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'apiKey',
    apiKeyAuthorizationMode: {
      expiresInDays: 30,
    },
  },
});
