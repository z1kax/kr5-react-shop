const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateOrderForm(data) {
  const errors = {};
  const name = data.name.trim();
  const email = data.email.trim();
  const phone = data.phone.trim();
  const phoneDigits = phone.replace(/\D/g, '');

  if (name.length < 2) {
    errors.name = 'Введите имя не короче 2 символов.';
  }
  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Введите корректный e-mail.';
  }
  if (phoneDigits.length !== 11 || !['7', '8'].includes(phoneDigits[0])) {
    errors.phone = 'Введите корректный номер телефона.';
  }
  return errors;
}