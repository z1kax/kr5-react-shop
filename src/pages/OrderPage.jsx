import { useEffect, useState } from 'react';
import FormField from '../components/FormField';
import { validateOrderForm } from '../utils/formValidation';

const DRAFT_STORAGE_KEY = 'kr5-order-draft';

const emptyFormData = {
  name: '',
  email: '',
  phone: ''
};

function loadDraft() {
  try {
    const rawDraft = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (rawDraft === null) {
      return emptyFormData;
    }
    const parsedDraft = JSON.parse(rawDraft);
    if (typeof parsedDraft !== 'object' || parsedDraft === null) {
      return emptyFormData;
    }
    return {
      name: typeof parsedDraft.name === 'string' ? parsedDraft.name : '',
      email: typeof parsedDraft.email === 'string' ? parsedDraft.email : '',
      phone: typeof parsedDraft.phone === 'string' ? parsedDraft.phone : ''
    };
  } catch (error) {
    console.warn('Не удалось прочитать черновик формы:', error);
    return emptyFormData;
  }
}

function OrderPage() {
  const [formData, setFormData] = useState(loadDraft);
  const [touchedFields, setTouchedFields] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const errors = validateOrderForm(formData);

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(formData));
    } catch (error) {
      console.warn('Не удалось сохранить черновик формы:', error);
    }
  }, [formData]);

  function handleFieldChange(field, value) {
    setFormData((prevData) => ({ ...prevData, [field]: value }));
    setSuccessMessage('');
  }

  function handleFieldBlur(field) {
    setTouchedFields((prevFields) => ({ ...prevFields, [field]: true }));
  }

  function visibleError(field) {
    if (!submitAttempted && !touchedFields[field]) {
      return '';
    }
    return errors[field] ?? '';
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitAttempted(true);
    if (Object.keys(errors).length > 0) {
      setSuccessMessage('');
      return;
    }
    console.log('Учебная отправка, данные формы:', formData);
    setSuccessMessage('Заявка прошла проверку. Это учебная отправка без сервера.');
    setFormData(emptyFormData);
    setTouchedFields({});
    setSubmitAttempted(false);
  }

  return (
    <section className="app-main order-page" aria-labelledby="order-title">
      <h2 id="order-title">Заявка</h2>
      <form className="order-form" onSubmit={handleSubmit} noValidate>
        <FormField
          id="order-name"
          label="Имя"
          value={formData.name}
          error={visibleError('name')}
          onChange={(value) => handleFieldChange('name', value)}
          onBlur={() => handleFieldBlur('name')}
        />
        <FormField
          id="order-email"
          label="E-mail"
          type="email"
          value={formData.email}
          error={visibleError('email')}
          onChange={(value) => handleFieldChange('email', value)}
          onBlur={() => handleFieldBlur('email')}
        />
        <FormField
          id="order-phone"
          label="Телефон"
          type="tel"
          value={formData.phone}
          error={visibleError('phone')}
          onChange={(value) => handleFieldChange('phone', value)}
          onBlur={() => handleFieldBlur('phone')}
        />
        <button className="order-form__button" type="submit">
          Отправить заявку
        </button>
      </form>
      {successMessage ? (
        <p className="order-form__success" role="status">
          {successMessage}
        </p>
      ) : null}
    </section>
  );
}

export default OrderPage;