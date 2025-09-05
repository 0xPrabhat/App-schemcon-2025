import React, { useState } from 'react';

interface LoginPageProps {
  onLogin: (abstractId: string, name: string) => boolean;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [abstractId, setAbstractId] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!abstractId.trim() || !name.trim()) {
      setError('Both Abstract ID and Full Name are required.');
      return;
    }
    
    setIsLoading(true);
    // Simulate network delay
    setTimeout(() => {
        const success = onLogin(abstractId, name);
        if (!success) {
            setError('Invalid credentials. Please check and try again.');
        }
        setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-brand-primary flex flex-col justify-center items-center p-4 font-sans">
      <div className="w-full max-w-sm">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-brand-text">SCHEMCON 2025</h1>
          <p className="text-brand-light mt-2">Welcome! Please log in to continue.</p>
        </header>
        <main>
          <form 
            onSubmit={handleSubmit} 
            className="bg-brand-secondary p-8 rounded-lg shadow-2xl"
          >
            <div className="mb-4">
              <label htmlFor="abstractId" className="block text-brand-light text-sm font-bold mb-2">
                Abstract ID / Role
              </label>
              <input
                type="text"
                id="abstractId"
                value={abstractId}
                onChange={(e) => setAbstractId(e.target.value)}
                placeholder="e.g., CSE-02A"
                className="w-full px-3 py-2 text-brand-text bg-brand-primary border border-brand-accent rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-highlight"
                aria-describedby="error-message"
              />
            </div>

             <div className="mb-6">
              <label htmlFor="name" className="block text-brand-light text-sm font-bold mb-2">
                Your Full Name / Password
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., LAKSHMI S"
                className="w-full px-3 py-2 text-brand-text bg-brand-primary border border-brand-accent rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-highlight"
                aria-describedby="error-message"
                autoComplete="name"
              />
            </div>
            
            {error && (
              <p id="error-message" className="text-red-400 text-sm mb-4 text-center" role="alert">
                {error}
              </p>
            )}
            
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-brand-highlight text-brand-primary font-bold py-3 px-4 rounded-lg hover:bg-yellow-400 transition-colors duration-200 disabled:opacity-50 disabled:cursor-wait"
            >
              {isLoading ? 'Verifying...' : 'Login'}
            </button>
          </form>
        </main>
        <footer className="text-center mt-8 text-brand-accent text-sm">
          <p>Participants: Use your registered Abstract ID and Full Name.</p>
        </footer>
      </div>
    </div>
  );
};

export default LoginPage;