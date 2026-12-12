import { useEffect, useRef, useState } from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import FormField from '../components/FormField';
import { validateOrderForm } from '../utils/formValidation';

const DRAFT_STORAGE_KEY = 'kr5-order-draft';
const SUBMIT_DELAY_MS = 800;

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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitTimerRef = useRef(null);

  const errors = validateOrderForm(formData);

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(formData));
    } catch (error) {
      console.warn('Не удалось сохранить черновик формы:', error);
    }
  }, [formData]);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current !== null) {
        clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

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
    if (isSubmitting) {
      return;
    }
    setSubmitAttempted(true);
    if (Object.keys(errors).length > 0) {
      setSuccessMessage('');
      return;
    }
    setIsSubmitting(true);
    setSuccessMessage('');
    submitTimerRef.current = setTimeout(() => {
      console.log('Учебная отправка, данные формы:', formData);
      setSuccessMessage('Заявка отправлена. Это учебная имитация без сервера.');
      setFormData(emptyFormData);
      setTouchedFields({});
      setSubmitAttempted(false);
      setIsSubmitting(false);
      submitTimerRef.current = null;
    }, SUBMIT_DELAY_MS);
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
          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={isSubmitting}
            startIcon={isSubmitting ? <CircularProgress size={16} color="inherit" /> : null}
            sx={{ alignSelf: 'flex-start' }}
          >
            {isSubmitting ? 'Отправка...' : 'Отправить заявку'}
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