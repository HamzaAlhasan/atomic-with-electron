import React from 'react';
import AuthPageTemplate from '../../templates/AuthPageTemplate';
import AuthForm from '../../organisms/AuthForm';

const LoginPage = ({ onNavigate }) => {
  const handleLogin = (data) => {
    console.log('Login attempt:', data);
    // Handle login logic here
  };

  const formConfig = {
    title: "Welcome Back",
    subtitle: "Sign in to your account",
    fields: [
      {
        name: "email",
        label: "Email Address",
        type: "email",
        required: true,
        placeholder: "Enter your email",
        validation: {
          required: "Email is required",
          pattern: {
            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
            message: "Please enter a valid email address"
          }
        }
      },
      {
        name: "password",
        label: "Password", 
        type: "password",
        required: true,
        placeholder: "Enter your password",
        validation: {
          required: "Password is required",
          minLength: {
            value: 6,
            message: "Password must be at least 6 characters"
          }
        }
      }
    ],
    submitButton: "Sign In",
    links: [
      {
        text: "Forgot your password?",
        onClick: () => onNavigate?.('forgot-password')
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
        onSubmit={handleLogin}
      />
    </AuthPageTemplate>
  );
};

export default LoginPage;
