import React, { useState } from 'react';
import useStore from '../store/useStore';
import { modules } from '../data/modules';
import { BookOpen, CheckCircle, MessageCircle, Star } from 'lucide-react';

const Learn = () => {
    const [activeModuleId, setActiveModuleId] = useState(null);
    const { completedModules, completeModule } = useStore();

    const activeModule = modules.find(m => m.id === activeModuleId);

    return (
        <div style={{ maxWidth: activeModule ? '800px' : '100%', margin: '0 auto' }}>

            {!activeModule ? (
                <>
                    <h1 style={{ marginBottom: '2rem' }}>Learning Modules</h1>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                        {modules.map((module) => {
                            const isCompleted = completedModules.includes(module.id);
                            return (
                                <div
                                    key={module.id}
                                    className="card"
                                    style={{
                                        cursor: 'pointer',
                                        borderLeft: isCompleted ? '4px solid var(--color-success)' : '4px solid var(--color-border)',
                                        opacity: isCompleted ? 0.8 : 1
                                    }}
                                    onClick={() => setActiveModuleId(module.id)}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                        <div style={{ padding: '0.5rem', background: 'var(--color-bg)', borderRadius: '8px' }}>
                                            <BookOpen size={24} color="var(--color-primary)" />
                                        </div>
                                        {isCompleted && <CheckCircle color="var(--color-success)" size={24} />}
                                    </div>

                                    <h3 style={{ marginTop: '1rem' }}>{module.title}</h3>
                                    <p className="text-muted text-sm" style={{ marginTop: '0.5rem' }}>{module.description}</p>

                                    <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--color-warning)' }}>
                                        <Star size={16} fill="currentColor" />
                                        <span>+{module.reward} Ecopoints</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </>
            ) : (
                <LessonView
                    module={activeModule}
                    onClose={() => setActiveModuleId(null)}
                    onComplete={(reward) => completeModule(activeModule.id, reward)}
                    isCompleted={completedModules.includes(activeModule.id)}
                />
            )}
        </div>
    );
};

const LessonView = ({ module, onClose, onComplete, isCompleted }) => {
    const [step, setStep] = useState(1); // 1: Content, 2: Reflection, 3: AI Chat, 4: Done
    const [reflection, setReflection] = useState(null);
    const [aiMessage, setAiMessage] = useState("");

    const handleReflectionSubmit = () => {
        setStep(3);
        // Simulate AI Typing
        setTimeout(() => {
            const isCorrect = reflection === module.correctReflection;
            setAiMessage(
                isCorrect
                    ? `That's exactly right! ${module.content} When we view money as a tool, we unlock its potential to do good.`
                    : `That's a common thought. However, try looking at it this way: ${module.content}`
            );
        }, 1000);
    };

    const finishLesson = () => {
        if (!isCompleted) onComplete(module.reward);
        setStep(4);
    };

    return (
        <div className="card animate-in">
            <button onClick={onClose} className="text-muted text-sm" style={{ marginBottom: '1rem' }}>&larr; Back to Modules</button>

            {/* ProgressBar */}
            <div style={{ height: '4px', background: 'var(--color-bg)', borderRadius: '2px', marginBottom: '2rem', overflow: 'hidden' }}>
                <div style={{ width: `${(step / 4) * 100}%`, background: 'var(--color-primary)', height: '100%', transition: 'width 0.3s' }}></div>
            </div>

            {step === 1 && (
                <div>
                    <h1>{module.title}</h1>
                    <div style={{ fontSize: '1.2rem', lineHeight: '1.8', margin: '2rem 0' }}>
                        {module.content}
                    </div>
                    <button className="btn btn-primary" onClick={() => setStep(2)}>Continue</button>
                </div>
            )}

            {step === 2 && (
                <div>
                    <h2>Reflection</h2>
                    <p className="text-muted" style={{ margin: '1rem 0' }}>Based on what you read, what do you think?</p>

                    <div style={{ display: 'grid', gap: '1rem', margin: '2rem 0' }}>
                        {module.reflectionValues.map(val => (
                            <div
                                key={val}
                                className={`card ${reflection === val ? 'ring' : ''}`}
                                style={{
                                    cursor: 'pointer',
                                    background: reflection === val ? 'var(--color-primary-pale)' : 'white',
                                    border: reflection === val ? '1px solid var(--color-primary)' : '1px solid var(--color-border)'
                                }}
                                onClick={() => setReflection(val)}
                            >
                                {val}
                            </div>
                        ))}
                    </div>
                    <button className="btn btn-primary" disabled={!reflection} onClick={handleReflectionSubmit}>Check with AI Tutor</button>
                </div>
            )}

            {step === 3 && (
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                        <div style={{ padding: '0.75rem', background: 'var(--color-secondary)', color: 'white', borderRadius: '50%' }}>
                            <MessageCircle size={24} />
                        </div>
                        <div>
                            <strong>FinEdu AI</strong>
                            <div className="text-xs text-muted">Thinking...</div>
                        </div>
                    </div>

                    {!aiMessage ? (
                        <div className="text-muted">Analyzing your answer...</div>
                    ) : (
                        <div className="card" style={{ background: 'var(--color-bg)', border: 'none' }}>
                            <p>{aiMessage}</p>
                        </div>
                    )}

                    {aiMessage && (
                        <button className="btn btn-primary" onClick={finishLesson} style={{ marginTop: '2rem' }}>
                            Complete Lesson
                        </button>
                    )}
                </div>
            )}

            {step === 4 && (
                <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                    <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
                    <h2>Lesson Completed!</h2>
                    <p className="text-muted">You earned {module.reward} Ecopoints.</p>
                    <button className="btn btn-primary" onClick={onClose} style={{ marginTop: '2rem' }}>Return to Menu</button>
                </div>
            )}

        </div>
    );
};

export default Learn;
