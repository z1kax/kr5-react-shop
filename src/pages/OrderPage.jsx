import { useEffect, useState } from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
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
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Заявка
      </Typography>
      <Paper component="form" onSubmit={handleSubmit} noValidate sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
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
          <Button type="submit" variant="contained" size="large" sx={{ alignSelf: 'flex-start' }}>
            Отправить заявку
          </Button>
        </Box>
      </Paper>
      {successMessage ? (
        <Alert severity="success" sx={{ mt: 2 }}>
          {successMessage}
        </Alert>
      ) : null}
    </Container>
  );
}

export default OrderPage;