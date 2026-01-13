'use client'
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Box, Button, IconButton, InputAdornment, TextField } from '@mui/material';
import Typography from '@mui/material/Typography';
import './updatePassword.css';
import axiosInterceptor from '@/interceptors/axiosInterceptor';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { showToast } from '@/components/common/toast';
import { useTranslation } from 'next-i18next';
import Breadcrumbs from '@/components/common/breadCrumbs';
import { appWithTranslation } from 'next-i18next';
import { SharedService } from '@/services/shared.service';
// import useTranslationHook from '@/components/common/custom-hook';

interface FieldValues {
  [key: string]: string;
}

const UpdatePassword: React.FC = () => {
  const router: any = useRouter()
  const sharedService = SharedService.prototype;
  const [formErrors, setFormErrors] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [submitted, setSubmitted] = useState(false)
  const [fieldValues, setFieldValues] = useState<FieldValues>({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(true);
  const [password, setPassword] = useState(true);
  const [passwordFormat, setPasswordFormat] = useState(false);
  const [conPassword, setConPassword] = useState(true);
  const [matchPassword, setMatchPassword] = useState('');
  const { t } = useTranslation('translation');
  const items = [
    {
      label: 'Home',
      link: '/settings'
    },
    {
      label: 'Update Password',
      link: '/update-password'
    }
  ]

  const validateForm = (formData: any) => {
    let valid = true;
    const newErrors = { ...formErrors };
    if (!formData.oldPassword.trim()) {
      newErrors.oldPassword = 'Old password is required';
      valid = false;
    } else {
      newErrors.oldPassword = '';
    }

    if (!formData.newPassword.trim()) {
      newErrors.newPassword = 'New password is required';
      valid = false;
    } else if (!/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*])[0-9a-zA-Z!@#$%^&*]{8,}$/.test(formData.newPassword.trim())) {
      setPasswordFormat(true);
      valid = false;
    } else {
      newErrors.newPassword = '';
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = 'Confirm password is required';
      valid = false;
    } else if (formData.newPassword.trim() !== formData.confirmPassword.trim()) {
      newErrors.confirmPassword = 'New password and confirm password does not match';
      valid = false;
    } else {
      newErrors.confirmPassword = '';
    }
    setFormErrors(newErrors);
    return valid;
  };

  const handleChange = (e: any, eventType: string) => {
    const { name, value } = e.currentTarget;
    const trimmedValue = value.trim();
    const newErrors = { ...formErrors };
    if (eventType === 'focus') {
      // Clear errors on focus
      newErrors[name as keyof typeof formErrors] = '';
    } else if (eventType === 'change') {
      if (name === 'oldPassword') {
        newErrors.oldPassword = trimmedValue ? '' : `${t('Old password is required')}`;
        if (trimmedValue.includes(' ')) {
          newErrors.oldPassword = 'Old password should not contain spaces';
        }
      } else if (name === 'newPassword') {
        newErrors.newPassword = trimmedValue ? '' : `${t('New password is required')}`;
        if (!/^(?!.*\s)(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*])[0-9a-zA-Z!@#$%^&*]{8,}$/.test(trimmedValue)) {
          setPasswordFormat(true);
        } else {
          setPasswordFormat(false);
          setMatchPassword(trimmedValue);
        }
      } else if (name === 'confirmPassword') {
        newErrors.confirmPassword = trimmedValue ? '' : `${t('Confirm password is required')}`;
        newErrors.confirmPassword = trimmedValue !== matchPassword.trim() ? `${t('New password and confirm password does not match')}` : ''
      }
    }
    setFieldValues(prevAllValues => ({
      ...prevAllValues,
      [name]: trimmedValue
    }));
    setFormErrors(newErrors);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true)
    const formData = new FormData(event.currentTarget);
    const allValues: any = {};

    formData.forEach((value, key) => {
      allValues[key] = value;
    });
    const values: any = { old_password: formData.get('oldPassword') as string, password: formData.get('newPassword') as string };
    if (validateForm(allValues)) {
      try {
        const response = await axiosInterceptor.put('change/password', values);
        let res: any = response.data
        setSubmitted(false)
        showToast(res?.message, 'success')
        router.push('/settings')
      } catch (error: any) {
        // Handle the error here
        showToast(error.data?.message || error.data.error?.message, 'error')
        setSubmitted(false)
      }
    }
    else {
      setSubmitted(false)
    }
  };

  return (
    <>
    <div className='p-2'><Breadcrumbs items={items}/></div>
    <div className="container d-flex justify-content-center mt-3">
      <div className="p-4 card custom-card card-fix-width">
        <Typography component={"h5"}
          variant={"h6"} className='pb-3 fw-500 lh-1 update-password-text'>
          {t('updatepasswordTitle')}
        </Typography>
        <Box component="form" noValidate onSubmit={handleSubmit} sx={{ mt: 1 }}>
          <TextField
            margin="normal"
            required
            fullWidth
            id="oldPassword"
            type={showPassword ? "password" : "text"}
            label={t("OldpasswordTitle")}
            name="oldPassword"
            error={!!formErrors.oldPassword}
            helperText={formErrors.oldPassword}
            onFocus={(e) => handleChange(e, 'focus')}
            onChange={(e) => handleChange(e, 'change')}
            value={fieldValues?.oldPassword}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={(e) => {
                      e.stopPropagation()
                      setShowPassword((prev) => !prev)}}
                    edge="end"
                    tabIndex={-1}
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            autoFocus
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name='newPassword'
            label={t("newpasswordTitle")}
            type={password ? "password" : "text"}
            id="newPassword"
            error={!!formErrors.newPassword}
            helperText={formErrors.newPassword}
            onFocus={(e) => handleChange(e, 'focus')}
            onChange={(e) => handleChange(e, 'change')}
            value={fieldValues?.newPassword}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={(e) => {
                      e.stopPropagation()
                      setPassword((prev) => !prev)}}
                    edge="end"
                    tabIndex={-1}
                  >
                    {password ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name="confirmPassword"
            label={t("confirmpasswordTitle")}
            type={conPassword ? "password" : "text"}
            id="confirmPassword"
            error={!!formErrors.confirmPassword}
            helperText={formErrors.confirmPassword}
            onFocus={(e) => handleChange(e, 'focus')}
            onChange={(e) => handleChange(e, 'change')}
            value={fieldValues?.confirmPassword}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={(e) => {
                      e.stopPropagation()
                      setConPassword((prev) => !prev)}}
                    edge="end"
                    tabIndex={-1}
                  >
                    {conPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          <Typography className={passwordFormat ? 'warning password-warning pt-3' : 'password-warning pt-3'}>{t("validationTitle")}
          </Typography>
          <Button
            type="submit"
            fullWidth
            variant="contained"
            className="button-custom"
            disabled={submitted}
            sx={{ mt: 3, mb: 2 }}
          >
            {t("updateTitle")}
          </Button>
        </Box>
      </div>
    </div>
    </>
  );
}
export default UpdatePassword;