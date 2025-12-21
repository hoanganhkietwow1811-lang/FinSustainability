import React from 'react';
import { Link } from 'react-router-dom';
import useStore from '../store/useStore';
import { ArrowRight, Leaf, Wind, Droplets, TrendingUp } from 'lucide-react';
import { modules } from '../data/modules';

const Dashboard = () => {
    const { name, balance, ecopoints, completedModules } = useStore();

    const nextModule = modules.find(m => !completedModules.includes(m.id)) || modules[0];
    const progress = (completedModules.length / modules.length) * 100;

    return (
        <div className="grid grid-cols-2 gap-lg" style={{ gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>

            {/* Left Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                {/* Welcome Banner */}
                <section className="card" style={{
                    background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
                    color: 'white',
                    border: 'none',
                    padding: '2.5rem'
                }}>
                    <h1>Welcome, {name}!</h1>
                    <p style={{ opacity: 0.9, fontSize: '1.2rem', marginTop: '0.5rem' }}>
                        Your capital is ready to make a difference.
                    </p>
                    <div style={{ marginTop: '2rem', display: 'flex', gap: '2rem' }}>
                        <div>
                            <div className="text-sm" style={{ opacity: 0.8 }}>Available Capital</div>
                            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>${balance}</div>
                        </div>
                        <div>
                            <div className="text-sm" style={{ opacity: 0.8 }}>Impact Generated</div>
                            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{ecopoints} pts</div>
                        </div>
                    </div>
                </section>

                {/* Continue Learning */}
                <section>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h2>Use Your Mind</h2>
                        <Link to="/learn" className="text-muted text-sm">View all modules</Link>
                    </div>

                    <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <div className="text-sm text-muted uppercase tracking-wider" style={{ marginBottom: '0.5rem' }}>Next Lesson</div>
                            <h3>{nextModule.title}</h3>
                            <p className="text-muted" style={{ maxWidth: '400px' }}>{nextModule.description}</p>
                        </div>
                        <Link to={`/learn`} className="btn btn-primary">
                            Start <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
                        </Link>
                    </div>
                </section>

            </div>

            {/* Right Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                {/* Impact Visualizer */}
                <section className="card">
                    <h3 style={{ marginBottom: '1.5rem' }}>My Impact Cloud</h3>
                    <div style={{
                        display: 'flex', justifyContent: 'center', alignItems: 'center',
                        height: '200px', background: 'var(--color-bg)', borderRadius: 'var(--radius-md)',
                        position: 'relative', overflow: 'hidden'
                    }}>
                        {/* Visual metaphors */}
                        {ecopoints > 0 ? (
                            <>
                                <Leaf size={48} color="var(--color-primary)" style={{ position: 'absolute', top: '30%', left: '40%' }} />
                                <Wind size={32} color="var(--color-sky)" style={{ position: 'absolute', top: '50%', left: '60%' }} />
                                <Droplets size={24} color="var(--color-water)" style={{ position: 'absolute', top: '40%', left: '20%' }} />
                                <div style={{ zIndex: 10, textAlign: 'center' }}>
                                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>{ecopoints}</div>
                                    <div className="text-sm text-muted">kg CO2 Removed</div>
                                </div>
                            </>
                        ) : (
                            <div className="text-muted text-center" style={{ padding: '1rem' }}>
                                Complete lessons and fund projects to see your impact grow!
                            </div>
                        )}
                    </div>
                </section>

                {/* Quick Tips */}
                <section className="card" style={{ backgroundColor: 'var(--color-primary-pale)', border: 'none' }}>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <TrendingUp color="var(--color-primary)" />
                        <div>
                            <h4 style={{ color: 'var(--color-primary)' }}>Did you know?</h4>
                            <p className="text-sm" style={{ marginTop: '0.5rem', color: 'var(--color-secondary)' }}>
                                Investing in green energy has returned 3x more stable profits than oil in the last decade.
                            </p>
                        </div>
                    </div>
                </section>

            </div>
        </div>
    );
};

export default Dashboard;
