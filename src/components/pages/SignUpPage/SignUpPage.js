import React from 'react';
import AuthPageTemplate from '../../templates/AuthPageTemplate';
import AuthForm from '../../organisms/AuthForm';

const SignUpPage = ({ onNavigate }) => {
  const handleSignUp = (data) => {
    console.log('Sign up attempt:', data);
    // Handle sign up logic here
  };

  // We need to use a functional approach to access watch for password confirmation
  const createFormConfig = (watch) => ({
    title: "Create Account",
    subtitle: "Join us today and get started",
    fields: [
      {
        name: "firstName",
        label: "First Name",
        type: "text",
        required: true,
        placeholder: "Enter your first name",
        validation: {
          required: "First name is required",
          minLength: {
            value: 2,
            message: "First name must be at least 2 characters"
          }
        }
      },
      {
        name: "lastName", 
        label: "Last Name",
        type: "text",
        required: true,
        placeholder: "Enter your last name",
        validation: {
          required: "Last name is required",
          minLength: {
            value: 2,
            message: "Last name must be at least 2 characters"
          }
        }
      },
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
        placeholder: "Create a password",
        helperText: "Must be at least 8 characters",
        validation: {
          required: "Password is required",
          minLength: {
            value: 8,
            message: "Password must be at least 8 characters"
          },
          pattern: {
            value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
            message: "Password must contain at least one uppercase letter, one lowercase letter, and one number"
          }
        }
      },
      {
        name: "confirmPassword",
        label: "Confirm Password",
        type: "password",
        required: true,
        placeholder: "Confirm your password",
        validation: {
          required: "Please confirm your password",
          validate: (value) => {
            if (watch) {
              return value === watch('password') || "Passwords don't match";
            }
            return true;
          }
        }
      }
    ],
    submitButton: "Create Account",
    links: [
      {
        text: "Already have an account? Sign in",
        onClick: () => onNavigate?.('login')
      }
    ]
  });

  return (
    <AuthPageTemplate>
      <AuthForm 
        getFormConfig={createFormConfig}
        onSubmit={handleSignUp}
      />
    </AuthPageTemplate>
  );
};

export default SignUpPage;
