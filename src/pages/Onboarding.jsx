import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';
import { ArrowRight, Check } from 'lucide-react';

const Onboarding = () => {
    const [step, setStep] = useState(1);
    const [mindset, setMindset] = useState(null);
    const [care, setCare] = useState(null);
    const setOnboardingData = useStore((state) => state.setOnboardingData);
    const navigate = useNavigate();

    const handleFinish = () => {
        setOnboardingData(mindset, care);
        navigate('/');
    };

    const containerStyle = {
        maxWidth: '600px',
        margin: '4rem auto',
        textAlign: 'center'
    };

    const optionStyle = (isSelected) => ({
        padding: '1.5rem',
        margin: '0.5rem',
        borderRadius: 'var(--radius-md)',
        border: isSelected ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
        backgroundColor: isSelected ? 'var(--color-primary-pale)' : 'white',
        cursor: 'pointer',
        transition: 'all 0.2s',
        fontSize: '1.1rem',
        fontWeight: '500'
    });

    return (
        <div style={containerStyle} className="animate-in">
            {step === 1 && (
                <div>
                    <h1>Hello! 👋</h1>
                    <p className="text-muted" style={{ margin: '1rem 0 2rem' }}>Let's start with a quick question.</p>

                    <h2 style={{ marginBottom: '2rem' }}>Do you think money is...</h2>

                    <div style={{ display: 'grid', gap: '1rem' }}>
                        {['Good', 'Bad', 'Neutral'].map((opt) => (
                            <div
                                key={opt}
                                style={optionStyle(mindset === opt)}
                                onClick={() => setMindset(opt)}
                            >
                                {opt}
                            </div>
                        ))}
                    </div>

                    <button
                        className="btn btn-primary"
                        style={{ marginTop: '2rem' }}
                        disabled={!mindset}
                        onClick={() => setStep(2)}
                    >
                        Next <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
                    </button>
                </div>
            )}

            {step === 2 && (
                <div>
                    <h2 style={{ marginBottom: '2rem' }}>Do you care about the planet? 🌍</h2>

                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        {['Yes, a lot!', 'Not really'].map((opt) => (
                            <div
                                key={opt}
                                style={{ ...optionStyle(care === opt), minWidth: '150px' }}
                                onClick={() => setCare(opt)}
                            >
                                {opt}
                            </div>
                        ))}
                    </div>

                    <button
                        className="btn btn-primary"
                        style={{ marginTop: '2rem' }}
                        disabled={!care}
                        onClick={() => setStep(3)}
                    >
                        See Magic <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
                    </button>
                </div>
            )}

            {step === 3 && (
                <div>
                    <div style={{
                        fontSize: '4rem', marginBottom: '1rem',
                        animation: 'bounce 2s infinite'
                    }}>🌱</div>

                    <h1>Here is the secret.</h1>

                    <div className="card" style={{ margin: '2rem 0', textAlign: 'left' }}>
                        <p style={{ marginBottom: '1rem' }}>
                            Money isn't just paper. It's <strong>energy</strong>.
                        </p>
                        <p style={{ marginBottom: '1rem' }}>
                            If you said money is <strong>{mindset}</strong>, that's okay. But actually, money is a tool.
                        </p>
                        <p>
                            You can use it to destroy the planet, or you can use it to <strong>save it</strong>.
                            In FinEdu, you will learn how to turn Capital into Impact.
                        </p>
                    </div>

                    <button
                        className="btn btn-primary"
                        onClick={handleFinish}
                    >
                        Start My Journey <Check size={18} style={{ marginLeft: '0.5rem' }} />
                    </button>
                </div>
            )}
        </div>
    );
};

export default Onboarding;
