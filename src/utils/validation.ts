import type {
  BloodRequestInput,
  DonorRegistrationInput,
  ValidationErrors,
} from '../types/bloodlink';

const MOBILE_REGEX = /^[+]?[0-9\s\-()]{10,15}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateDonorForm(
  input: DonorRegistrationInput,
): ValidationErrors<keyof DonorRegistrationInput> {
  const errors: ValidationErrors<keyof DonorRegistrationInput> = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  } else if (input.fullName.trim().length > 80) {
    errors.fullName = 'Name must be 80 characters or fewer.';
  }

  if (!input.bloodGroup) {
    errors.bloodGroup = 'Please select your blood group.';
  }

  if (!input.city.trim() || input.city.trim().length < 2) {
    errors.city = 'Please enter your city.';
  }

  if (!input.area.trim() || input.area.trim().length < 2) {
    errors.area = 'Please enter your locality or area.';
  }

  const digitsOnly = input.mobileNumber.replace(/\D/g, '');
  if (!input.mobileNumber.trim()) {
    errors.mobileNumber = 'Mobile number is required for private coordination.';
  } else if (!MOBILE_REGEX.test(input.mobileNumber.trim()) || digitsOnly.length < 10) {
    errors.mobileNumber = 'Please enter a valid 10–15 digit mobile number.';
  }

  if (input.email.trim() && !EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address or leave it blank.';
  }

  if (input.lastDonationDate) {
    const chosen = new Date(input.lastDonationDate);
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    if (Number.isNaN(chosen.getTime())) {
      errors.lastDonationDate = 'Please enter a valid date.';
    } else if (chosen > today) {
      errors.lastDonationDate = 'Last donation date cannot be in the future.';
    }
  }

  if (!input.consentToReceiveRequests) {
    errors.consentToReceiveRequests =
      'Please confirm your consent to be contacted regarding matching blood requests.';
  }

  return errors;
}

export function validateBloodRequestForm(
  input: BloodRequestInput,
): ValidationErrors<keyof BloodRequestInput> {
  const errors: ValidationErrors<keyof BloodRequestInput> = {};

  if (!input.requesterName.trim() || input.requesterName.trim().length < 2) {
    errors.requesterName = 'Please enter the requester name.';
  }

  if (!input.bloodGroup) {
    errors.bloodGroup = 'Please select the required blood group.';
  }

  if (!Number.isInteger(input.unitsRequired) || input.unitsRequired < 1 || input.unitsRequired > 20) {
    errors.unitsRequired = 'Units required must be a whole number between 1 and 20.';
  }

  if (!input.city.trim() || input.city.trim().length < 2) {
    errors.city = 'Please enter the city.';
  }

  if (!input.area.trim() || input.area.trim().length < 2) {
    errors.area = 'Please enter the area or neighborhood.';
  }

  if (!input.hospitalName.trim() || input.hospitalName.trim().length < 3) {
    errors.hospitalName = 'Please enter the licensed hospital or blood bank name.';
  }

  if (!input.requiredDate) {
    errors.requiredDate = 'Please select the required date.';
  } else {
    const chosen = new Date(`${input.requiredDate}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (Number.isNaN(chosen.getTime())) {
      errors.requiredDate = 'Please enter a valid required date.';
    } else if (chosen < today) {
      errors.requiredDate = 'Required date cannot be in the past.';
    }
  }

  const contactTrimmed = input.contactInfo.trim();
  const contactDigits = contactTrimmed.replace(/\D/g, '');
  const looksLikeEmail = EMAIL_REGEX.test(contactTrimmed);
  const looksLikePhone = MOBILE_REGEX.test(contactTrimmed) && contactDigits.length >= 10;
  if (!contactTrimmed) {
    errors.contactInfo = 'Contact phone number or email is required (stored privately).';
  } else if (!looksLikeEmail && !looksLikePhone) {
    errors.contactInfo = 'Enter a valid mobile number (10+ digits) or email address.';
  }

  if (input.notes.length > 400) {
    errors.notes = 'Additional notes must be 400 characters or fewer.';
  }

  return errors;
}

export function hasErrors<T extends string>(errors: ValidationErrors<T>): boolean {
  return Object.values(errors).some(Boolean);
}
