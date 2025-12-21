import React, { useState } from 'react';
import useStore from '../store/useStore';
import { projects } from '../data/projects';
import { Leaf, MapPin, Check } from 'lucide-react';

const Projects = () => {
    const { ecopoints, earnPoints } = useStore(); // In a real app we'd 'spend' points or funds, but here we Allocate points to generate Impact? 
    // Prompt says: "Users allocate Ecopoints to projects and see updated impact visuals."
    // So Ecopoints are "currency" to buy impact? Or Ecopoints ARE the impact?
    // "Users earn Ecopoints... Ecopoints are NOT money... Users allocate Ecopoints to projects."
    // Okay, so you EARN points by learning, try to SPEND them on projects to "finalize" the impact? 
    // Or maybe "allocating funds"? 
    // Lets assume we allocate *Funds* (Capital) to get Ecopoints, OR we allocate Ecopoints to specific causes to 'realize' them.
    // Prompt: "Users allocate Ecopoints to projects".

    const [allocated, setAllocated] = useState({}); // { projectId: amount }

    const handleAllocate = (id, cost) => {
        if (ecopoints >= cost) {
            // Logic helper: we deduct points? Or just assign?
            // "Users allocate Ecopoints". I'll assume deduction.
            // But wait, if Ecopoints = Impact Potential.
            // Then Allocating them = Realizing Impact.
            // I'll simulate a "funding" flow.
            alert("In this demo, allocating points is a visual simulation of impact attribution!");
            setAllocated(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
        } else {
            alert("Need more Ecopoints! complete lessons.");
        }
    };

    return (
        <div>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1>Impact Marketplace</h1>
                <p className="text-muted">Direct your impact to the causes you care about most.</p>
                <div style={{ marginTop: '1rem', display: 'inline-flex', padding: '0.5rem 1rem', background: 'var(--color-primary-pale)', borderRadius: 'var(--radius-full)', color: 'var(--color-primary)', fontWeight: 'bold', alignItems: 'center', gap: '0.5rem' }}>
                    <Leaf size={20} />
                    Available Ecopoints: {ecopoints}
                </div>
            </div>

            <div className="grid grid-cols-2" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                {projects.map(project => (
                    <div key={project.id} className="card">
                        <div style={{ height: '150px', background: '#e9ecef', borderRadius: '8px', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            {/* Placeholder for Image */}
                            <span className="text-muted">{project.image} placeholder</span>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div>
                                <div className="text-xs text-muted uppercase tracking-wider">{project.type}</div>
                                <h3>{project.name}</h3>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-muted)', fontSize: '0.9rem', margin: '0.5rem 0' }}>
                            <MapPin size={14} /> {project.location}
                        </div>

                        <p className="text-sm text-muted" style={{ margin: '1rem 0' }}>{project.description}</p>

                        <div style={{ padding: '0.5rem', background: 'var(--color-bg)', borderRadius: '8px', fontSize: '0.8rem' }}>
                            <strong>Impact:</strong> {project.impactPerUnit}kg CO2e reduction per unit.
                        </div>

                        <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div className="text-sm">Cost: <strong>{project.cost} pts</strong></div>
                            <button
                                className="btn btn-secondary"
                                style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}
                                onClick={() => handleAllocate(project.id, project.cost)}
                            >
                                Allocate
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Projects;
