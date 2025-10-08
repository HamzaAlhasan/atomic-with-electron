import React from 'react';
import { useForm } from 'react-hook-form';
import { Box, Divider } from '@mui/material';
import Typography from '../../atoms/Typography';
import Button from '../../atoms/Button';
import FormField from '../../molecules/FormField';

const AuthForm = ({ 
  title,
  subtitle,
  fields = [],
  submitButton,
  links = [],
  onSubmit,
  defaultValues = {},
  getFormConfig
}) => {
  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitting },
    watch 
  } = useForm({
    defaultValues,
    mode: 'onBlur'
  });

  const onSubmitForm = (data) => {
    onSubmit?.(data);
  };

  // Allow dynamic field configuration based on form state
  const dynamicFields = getFormConfig ? getFormConfig(watch).fields : fields;
  const dynamicTitle = getFormConfig ? getFormConfig(watch).title : title;
  const dynamicSubtitle = getFormConfig ? getFormConfig(watch).subtitle : subtitle;
  const dynamicSubmitButton = getFormConfig ? getFormConfig(watch).submitButton : submitButton;
  const dynamicLinks = getFormConfig ? getFormConfig(watch).links : links;

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmitForm)} sx={{ width: '100%' }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          {dynamicTitle}
        </Typography>
        {dynamicSubtitle && (
          <Typography variant="body2" color="text.secondary">
            {dynamicSubtitle}
          </Typography>
        )}
      </Box>

      {/* Form Fields */}
      <Box sx={{ mb: 3 }}>
        {dynamicFields.map((field, index) => (
          <FormField 
            key={field.name || index}
            {...field}
            register={register}
            error={errors[field.name]}
          />
        ))}
      </Box>

      {/* Submit Button */}
      <Button 
        type="submit"
        variant="contained"
        size="large"
        fullWidth
        disabled={isSubmitting}
        sx={{ mb: 3 }}
      >
        {isSubmitting ? 'Loading...' : (dynamicSubmitButton || 'Submit')}
      </Button>

      {/* Links */}
      {dynamicLinks.length > 0 && (
        <>
          <Divider sx={{ my: 3 }} />
          <Box sx={{ textAlign: 'center' }}>
            {dynamicLinks.map((link, index) => (
              <Box key={index} sx={{ mb: 1 }}>
                <Typography 
                  variant="body2" 
                  component="button"
                  type="button"
                  onClick={link.onClick}
                  sx={{ 
                    color: 'primary.main',
                    textDecoration: 'underline',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    '&:hover': {
                      color: 'primary.dark'
                    }
                  }}
                >
                  {link.text}
                </Typography>
              </Box>
            ))}
          </Box>
        </>
      )}
    </Box>
  );
};

export default AuthForm;
