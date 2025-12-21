import React, { useState } from 'react';
import useStore from '../store/useStore';
import { ShieldCheck, AlertTriangle, Leaf, DollarSign, TrendingUp } from 'lucide-react';

const scenarios = [
    {
        id: 1,
        title: "Energy Sector Investment",
        description: "Your town needs more power. Where do you put your capital?",
        choices: [
            {
                id: 'coal',
                name: "Fast Coal Plant",
                cost: 500,
                returnRate: "15%",
                risk: "High (Regulation)",
                impact: "Negative (-500 tons CO2)",
                explanation: "High short-term profit, but regulatory risks are increasing. Destroys the environment.",
                isSustainable: false
            },
            {
                id: 'solar',
                name: "Community Solar Garden",
                cost: 500,
                returnRate: "6%",
                returnDesc: "Stable, long-term",
                risk: "Low",
                impact: "Positive (+200 tons CO2 offset)",
                explanation: "Lower immediate return, but safe and guaranteed for 20 years. Great for the planet.",
                isSustainable: true
            }
        ]
    },
    {
        id: 2,
        title: "Transport Infrastructure",
        description: "How should people get around?",
        choices: [
            {
                id: 'highway',
                name: "Highway Expansion",
                cost: 800,
                returnRate: "10%",
                risk: "Medium",
                impact: "Negative (More cars)",
                explanation: "Solves traffic now, but induces more demand and pollution later.",
                isSustainable: false
            },
            {
                id: 'ev_bus',
                name: "Electric Bus Fleet",
                cost: 800,
                returnRate: "5%",
                risk: "Low (Subsidized)",
                impact: "Positive (Cleaner air)",
                explanation: "Government backed. Low risk. Improves public health significantly.",
                isSustainable: true
            }
        ]
    }
];

const Simulation = () => {
    const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
    const [selectedChoice, setSelectedChoice] = useState(null);
    const { balance, spendBalance, earnPoints } = useStore();

    const currentScenario = scenarios[currentScenarioIndex];

    const handleChoice = (choice) => {
        setSelectedChoice(choice);
        // Simulate "Action"
        if (choice.isSustainable) {
            earnPoints(50);
        }
    };

    const next = () => {
        setSelectedChoice(null);
        setCurrentScenarioIndex((prev) => (prev + 1) % scenarios.length); // Loop for demo
    };

    if (!currentScenario) return <div>Simulation Complete</div>;

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1>Capital Simulator</h1>
                <div className="card" style={{ padding: '0.5rem 1rem', display: 'flex', gap: '1rem', background: 'var(--color-surface)' }}>
                    <span style={{ fontWeight: 'bold' }}>Budget: ${balance}</span>
                </div>
            </div>

            <div className="card" style={{ marginBottom: '2rem', textAlign: 'center' }}>
                <h2>{currentScenario.title}</h2>
                <p className="text-muted">{currentScenario.description}</p>
            </div>

            <div className="grid grid-cols-2" style={{ gap: '2rem' }}>
                {currentScenario.choices.map((choice) => (
                    <div
                        key={choice.id}
                        className="card"
                        style={{
                            opacity: selectedChoice && selectedChoice.id !== choice.id ? 0.5 : 1,
                            border: selectedChoice && selectedChoice.id === choice.id ? '2px solid var(--color-primary)' : '1px solid transparent',
                            cursor: selectedChoice ? 'default' : 'pointer'
                        }}
                        onClick={() => !selectedChoice && handleChoice(choice)}
                    >
                        <div style={{ padding: '1rem', background: 'var(--color-bg)', borderRadius: '8px', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ fontWeight: 'bold' }}>${choice.cost}</span>
                            <span className="text-sm text-muted">{choice.name}</span>
                        </div>

                        <div style={{ marginBottom: '1rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                <TrendingUp size={16} />
                                <span>Returns: <span style={{ fontWeight: 'bold' }}>{choice.returnRate}</span></span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: choice.isSustainable ? 'var(--color-success)' : 'var(--color-danger)' }}>
                                <Leaf size={16} />
                                <span>Impact: {choice.impact}</span>
                            </div>
                        </div>

                        {selectedChoice && selectedChoice.id === choice.id && (
                            <div className="animate-in" style={{ marginTop: '1rem', padding: '1rem', background: 'var(--color-bg)', borderRadius: '8px' }}>
                                <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    Analysis
                                    {choice.isSustainable ? <ShieldCheck color="var(--color-success)" /> : <AlertTriangle color="var(--color-warning)" />}
                                </h4>
                                <p className="text-sm text-muted" style={{ marginTop: '0.5rem' }}>{choice.explanation}</p>

                                <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} onClick={next}>
                                    Next Scenario
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Simulation;
