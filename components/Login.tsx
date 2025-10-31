import React from 'react';
import { signInWithGoogle } from '../services/firebase';

interface LoginProps {
  // onLogin is no longer needed as auth state is handled globally
}

const LinkIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-2.202-2.202l5.656-5.656a4 4 0 000-5.656l-4-4a4 4 0 00-5.656 5.656l1.101 1.102" />
  </svg>
);


const GoogleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 48 48" className="h-5 w-5" {...props}>
    <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/>
    <path fill="#FF3D00" d="M6.306 14.691L11.34 18.334C13.136 12.316 18.083 8 24 8c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C16.318 4 9.656 8.337 6.306 14.691z"/>
    <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-5.657-5.657C29.841 35.894 27.081 37 24 37c-5.202 0-9.619-3.317-11.283-7.946l-4.974 3.868C10.732 39.869 16.892 44 24 44z"/>
    <path fill="#1976D2" d="M43.611 20.083H24v8h11.303c-.792 2.447-2.215 4.512-4.156 5.823l5.657 5.657C42.455 35.631 46 28.512 46 20c0-1.341-.138-2.65-.389-3.917z"/>
  </svg>
);

const Login: React.FC<LoginProps> = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md rounded-xl bg-white p-8 text-center shadow-lg transform transition-all hover:shadow-2xl">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
          <LinkIcon className="h-8 w-8" />
        </div>
        <h1 className="mt-6 text-3xl font-extrabold text-gray-900">
          Welcome to LinkSavvy AI
        </h1>
        <p className="mt-2 text-gray-600">
          Your intelligent link-saving assistant. Sign in to get started.
        </p>
        <div className="mt-8">
          <button
            onClick={signInWithGoogle}
            className="group relative flex w-full justify-center rounded-md border border-transparent bg-primary py-3 px-4 text-sm font-medium text-white hover:bg-primary-light focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-transform transform hover:scale-105"
          >
            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
              <GoogleIcon className="h-5 w-5 text-white" />
            </span>
            Sign in with Google
          </button>
        </div>
        <p className="mt-6 text-xs text-gray-500">
          By signing in, you agree to our imaginary Terms of Service.
        </p>
      </div>
    </div>
  );
};

export default Login;