
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Login: React.FC = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        try {
            await login(username, password);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
            setIsLoading(false);
        }
    };

    return (
        <div className="flex h-screen w-full items-center justify-center bg-softCream text-charcoal font-sans">
            <div className="w-full max-w-md mx-4">
                <form onSubmit={handleSubmit} className="bg-offWhite p-8 rounded-xl shadow-elevated border border-softPinkBorder">
                    <div className="text-center mb-6">
                        <div className="flex items-center justify-center gap-3 mb-1">
                            <div className="bg-vibrantPink p-3 rounded-lg shadow-subtle">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-offWhite" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5M4.5 12v6.75m15-6.75v6.75M7.5 12a4.5 4.5 0 014.5-4.5 4.5 4.5 0 014.5 4.5" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5V3" />
                                </svg>
                            </div>
                            <h1 className="text-2xl font-bold text-charcoal">Setu Login</h1>
                        </div>
                        <p className="text-xs text-mediumGray">Seamless Enterprise Telecom Unified</p>
                    </div>

                    <p className="text-center text-mediumGray mb-6 text-sm">
                        Use `admin`/`password` for Super Admin or `agent`/`password` for Agent.
                    </p>

                    {error && (
                        <div className="bg-veryLightRed border-l-4 border-softRed text-charcoal p-4 rounded-r-lg text-sm mb-6" role="alert">
                            <p className="font-bold">Login Failed</p>
                            <p>{error}</p>
                        </div>
                    )}
                    
                    <div className="mb-4">
                        <label htmlFor="username" className="block text-sm font-medium text-charcoal mb-2">Username</label>
                        <input 
                            type="text" 
                            id="username" 
                            value={username} 
                            onChange={(e) => setUsername(e.target.value)} 
                            className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus" 
                            required 
                        />
                    </div>
                    <div className="mb-6">
                        <label htmlFor="password" className="block text-sm font-medium text-charcoal mb-2">Password</label>
                        <input 
                            type="password" 
                            id="password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            className="w-full bg-offWhite border border-softPinkBorder text-charcoal rounded-lg p-2.5 transition-all duration-200 focus:border-vibrantPink focus:ring-2 focus:ring-vibrantPink/20 focus:shadow-focus"
                            required 
                        />
                    </div>
                    <button 
                        type="submit" 
                        disabled={isLoading}
                        className="w-full bg-vibrantPink hover:bg-darkMagenta disabled:bg-disabledGray disabled:text-mediumGray disabled:cursor-not-allowed text-offWhite font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center shadow-subtle hover:shadow-medium"
                    >
                        {isLoading ? 'Signing In...' : 'Sign In'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
