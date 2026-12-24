import { actions, isInputError } from "astro:actions";
import { captchaField } from "@/config/contact";

declare global {
  interface Window {
    turnstile?: { reset: () => void };
  }
}

const minimumFlexibleCaptchaWidth = 300;

type Field = HTMLInputElement | HTMLTextAreaElement;

const form = document.querySelector<HTMLFormElement>("#contact-form");
const success = document.querySelector<HTMLElement>("#contact-success");
const formError = document.querySelector<HTMLElement>("#contact-error");

function isFieldValid(field: Field) {
  return field.checkValidity() && field.value.trim().length >= field.minLength;
}

function setFieldValidity(field: Field, isValid: boolean) {
  field.setAttribute("aria-invalid", String(!isValid));
  document.getElementById(`${field.name}-error`)?.toggleAttribute("hidden", isValid);
}

function initializeContactForm(form: HTMLFormElement, success: HTMLElement, formError: HTMLElement) {
  const fields = [...form.querySelectorAll<Field>("input[required], textarea[required]")];
  const { captchaError = "", sendError = "" } = form.dataset;

  const showInvalidFields = (invalidFields: Field[]) => {
    for (const field of fields) setFieldValidity(field, !invalidFields.includes(field));
    invalidFields[0]?.focus();
  };

  const submit = async (data: FormData) => {
    const { error } = await actions.contact(data);
    if (!error) {
      form.hidden = true;
      success.hidden = false;
      success.focus();
      return;
    }

    window.turnstile?.reset();
    const invalidFields = isInputError(error)
      ? fields.filter(({ name }) => name in error.fields)
      : [];
    if (invalidFields.length > 0) showInvalidFields(invalidFields);
    else formError.textContent = error.code === "FORBIDDEN" ? captchaError : sendError;
  };

  form.noValidate = true;

  const captcha = form.querySelector<HTMLElement>(".cf-turnstile");
  if (captcha && captcha.clientWidth < minimumFlexibleCaptchaWidth) {
    captcha.dataset.size = "compact";
  }

  for (const field of fields) {
    field.addEventListener("blur", () => {
      if (field.value) setFieldValidity(field, isFieldValid(field));
    });
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true" && isFieldValid(field)) {
        setFieldValidity(field, true);
      }
    });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (form.ariaBusy === "true") return;
    formError.textContent = "";

    const invalidFields = fields.filter((field) => !isFieldValid(field));
    showInvalidFields(invalidFields);
    if (invalidFields.length > 0) return;

    const data = new FormData(form);
    if (!data.get(captchaField)) {
      formError.textContent = captchaError;
      return;
    }

    form.ariaBusy = "true";
    try {
      await submit(data);
    } catch {
      window.turnstile?.reset();
      formError.textContent = sendError;
    } finally {
      form.ariaBusy = "false";
    }
  });
}

if (form && success && formError) initializeContactForm(form, success, formError);
