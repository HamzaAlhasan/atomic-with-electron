import React from 'react';
import AuthPageTemplate from '../../templates/AuthPageTemplate';
import AuthForm from '../../organisms/AuthForm';

const ForgotPasswordPage = ({ onNavigate }) => {
  const handleForgotPassword = (data) => {
    console.log('Forgot password attempt:', data);
    // Handle forgot password logic here
  };

  const formConfig = {
    title: "Reset Password",
    subtitle: "Enter your email to receive a password reset link",
    fields: [
      {
        name: "email",
        label: "Email Address",
        type: "email",
        required: true,
        placeholder: "Enter your email address",
        helperText: "We'll send you a link to reset your password",
        validation: {
          required: "Email is required",
          pattern: {
            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
            message: "Please enter a valid email address"
          }
        }
      }
    ],
    submitButton: "Send Reset Link",
    links: [
      {
        text: "Remember your password? Sign in",
        onClick: () => onNavigate?.('login')
      },
      {
        text: "Don't have an account? Sign up",
        onClick: () => onNavigate?.('signup')
      }
    ]
  };

  return (
    <AuthPageTemplate>
      <AuthForm 
        {...formConfig}
        onSubmit={handleForgotPassword}
      />
    </AuthPageTemplate>
  );
};

export default ForgotPasswordPage;
