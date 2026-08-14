import axios from "axios";
import { endpointUrl } from "src/services/connection";

export async function getEnrollmentPackage(packageTitle: string) {
  const response = await axios
    .get(`${endpointUrl}/enrollment-app/package/${packageTitle}`)
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function getPackageOffers(packageId: number) {
  const response = await axios
    .get(`${endpointUrl}/enrollment-app/package/offers/${packageId}`)
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function getFAQs() {
  const response = await axios
    .get(`${endpointUrl}/faqs`)
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function createPaymentIntent(
  email: string,
  firstName: string,
  surname: string,
  phoneNumber: string,
  course: string,
  package_name: string,
  saveCard: boolean
) {
  const data = {
    email,
    firstName,
    surname,
    phoneNumber,
    course,
    package_name,
    saveCard,
  };
  const response = await axios
    .post(`${endpointUrl}/enrollment-app/create/stripe/payment-intent`, data)
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function createNewUserRecurringPaymentIntent(
  email: string,
  firstName: string,
  surname: string,
  phoneNumber: string,
  course: string,
  package_name: string,
  saveCard: boolean
) {
  const data = {
    email,
    firstName,
    surname,
    phoneNumber,
    course,
    package_name,
    saveCard,
  };
  const response = await axios
    .post(
      `${endpointUrl}/enrollment-app/create/stripe/new-user/recurring/payment-intent`,
      data
    )
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function createOneTimePaymentIntent(
  email: string,
  firstName: string,
  surname: string,
  phoneNumber: string,
  course: string,
  package_name: string,
  saveCard: boolean
) {
  const data = {
    email,
    firstName,
    surname,
    phoneNumber,
    course,
    package_name,
    saveCard,
  };
  const response = await axios
    .post(
      `${endpointUrl}/enrollment-app/create/stripe/one-time-payment-intent`,
      data
    )
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function createSetupIntent(email: string) {
  const data = { email };
  const response = await axios
    .post(`${endpointUrl}/enrollment-app/create/stripe/setup-intent`, data)
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function deleteBillingDetails(email: string) {
  const data = { email };
  const response = await axios
    .post(`${endpointUrl}/enrollment-app/billing-details/delete`, data)
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function getCountries() {
  const response = await axios
    .get(`${endpointUrl}/country-data`)
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function getBillingDetails(email: string) {
  const response = await axios
    .get(`${endpointUrl}/enrollment-app/billing/details/${email}`)
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function submitEnrollment(formData: any) {
  const data = formData;
  const response = await axios
    .post(`${endpointUrl}/enrollment-app/submit/enrollment-form`, data)
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}

export async function registerFreeUser(formData: any) {
  const data = formData;
  const response = await axios
    .post(`${endpointUrl}/enrollment-app/register/free-user`, data)
    .then((res) => res)
    .catch((err) => err.message);
  return response;
}
