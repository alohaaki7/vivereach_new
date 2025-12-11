import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, Crosshair, Hexagon, Terminal, Radio, Cpu, AlertTriangle, Check, Sparkles } from 'lucide-react';

// --- VISUAL UTILITIES ---

const NoiseOverlay = () => (
    <div className="fixed inset-0 z-[9999] pointer-events-none opacity-[0.08] mix-blend-overlay">
        <svg className="w-full h-full">
            <filter id="noise">
                <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>
    </div>
);

const CustomCursor = () => {
    const cursorRef = useRef(null);

    useEffect(() => {
        const moveCursor = (e) => {
            if (cursorRef.current) {
                cursorRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
            }
        };
        window.addEventListener('mousemove', moveCursor);
        return () => window.removeEventListener('mousemove', moveCursor);
    }, []);

    return (
        <div
            ref={cursorRef}
            className="fixed top-0 left-0 w-8 h-8 bg-[#d9ff00] rounded-full mix-blend-difference pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2 transition-transform duration-75 ease-out hidden md:block"
        />
    );
};

// --- ANIMATION COMPONENTS ---

const GlitchText = ({ text, className = "", trigger = false }) => {
    const [displayText, setDisplayText] = useState(text);
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@%&*";

    useEffect(() => {
        if (!trigger) {
            setDisplayText(text);
            return;
        }

        let iterations = 0;
        const interval = setInterval(() => {
            setDisplayText(
                text
                    .split("")
                    .map((letter, index) => {
                        if (index < iterations) return text[index];
                        return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join("")
            );
            if (iterations >= text.length) clearInterval(interval);
            iterations += 1 / 3;
        }, 30);

        return () => clearInterval(interval);
    }, [trigger, text]);

    return (
        <span className={`inline-block ${className}`}>
            {displayText}
        </span>
    );
};

const RevealText = ({ children, delay = 0, className = "" }) => {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => ref.current && observer.unobserve(ref.current);
    }, []);

    return (
        <div
            ref={ref}
            className={`transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1) ${className}`}
            style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
                transitionDelay: `${delay}ms`
            }}
        >
            {children}
        </div>
    );
};

// --- SECTIONS ---

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const navItems = [
        { label: '[ SYSTEM ]', id: 'system' },
        { label: '[ TARGETS ]', id: 'targets' },
        { label: '[ ACCESS ]', id: 'access' },
    ];

    return (
        <nav
            className={`fixed top-0 w-full z-50 flex justify-between items-center px-6 py-6 transition-all duration-300 ${scrolled
                    ? 'bg-black/90 backdrop-blur-md border-b border-[#333] py-4'
                    : 'bg-transparent mix-blend-difference py-6'
                }`}
        >
            <div className="flex items-center gap-2 text-[#d9ff00] cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <Hexagon className="w-6 h-6 animate-spin-slow" />
                <span className="font-mono text-xl font-bold tracking-tighter">VIVEREACH</span>
            </div>
            <div className={`hidden md:flex gap-8 font-mono text-sm tracking-widest ${scrolled ? 'text-gray-400' : 'text-[#d9ff00]'}`}>
                {navItems.map((item) => (
                    <button
                        key={item.label}
                        onClick={() => scrollToSection(item.id)}
                        className="hover:text-white transition-colors uppercase relative group"
                    >
                        {item.label}
                        <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#d9ff00] transition-all group-hover:w-full"></span>
                    </button>
                ))}
            </div>
            <button
                onClick={() => scrollToSection('access')}
                className="bg-[#d9ff00] text-black font-bold px-6 py-2 font-mono uppercase hover:bg-white transition-colors"
            >
                Initiate_//
            </button>
        </nav>
    );
};

const Hero = () => {
    return (
        <section className="relative min-h-screen bg-black text-white flex flex-col justify-center px-4 overflow-hidden border-b border-[#333]">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

            <div className="relative z-10 max-w-[90rem] mx-auto w-full pt-20">
                <RevealText delay={200}>
                    <div className="mb-4 font-mono text-[#d9ff00] flex items-center gap-2">
                        <div className="w-2 h-2 bg-[#d9ff00] animate-pulse" />
                        <span>SECURE_CONNECTION_ESTABLISHED</span>
                    </div>
                </RevealText>

                <h1 className="text-[12vw] leading-[0.85] font-black tracking-tighter uppercase mb-8">
                    <div className="flex flex-col">
                        <div className="overflow-hidden">
                            <span className="block animate-slide-up hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#d9ff00] hover:to-white transition-all duration-300">
                                CAPITAL
                            </span>
                        </div>
                        <div className="overflow-hidden flex items-center gap-4 md:gap-12">
                            <ArrowUpRight className="w-[8vw] h-[8vw] text-[#d9ff00]" />
                            <span className="block animate-slide-up animation-delay-100">SECURED</span>
                        </div>
                    </div>
                </h1>

                <div className="flex flex-col md:flex-row justify-between items-end border-t border-[#333] pt-8 mt-12">
                    <RevealText delay={400} className="max-w-xl">
                        <p className="font-mono text-sm md:text-lg text-gray-400 leading-relaxed uppercase">
                            <span className="text-[#d9ff00]">// MISSION:</span> We access our proprietary database of 50,000+ VCs to find your perfect match.
                            The outreach is hand-crafted. The meetings are real. The mechanism is <span className="text-white bg-gray-800 px-1">INVISIBLE</span>.
                        </p>
                    </RevealText>

                    <div className="mt-8 md:mt-0">
                        <RevealText delay={600}>
                            <div className="flex items-center gap-4 text-6xl md:text-8xl font-black">
                                <GlitchText text="45+" trigger={true} />
                                <span className="text-lg font-mono text-gray-500 max-w-[100px] leading-tight block">
                                    MEETINGS BOOKED Q3
                                </span>
                            </div>
                        </RevealText>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Ticker = () => (
    <div className="bg-[#d9ff00] py-4 overflow-hidden border-y-4 border-black rotate-1 scale-105 z-20 relative">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-8">
            {[...Array(20)].map((_, i) => (
                <span key={i} className="text-black font-black text-4xl uppercase italic tracking-tighter">
                    RAISE CAPITAL QUIETLY  ///  NO ALIASES  ///  PURE ORGANIC TRAFFIC  ///
                </span>
            ))}
        </div>
    </div>
);

const ServiceCard = ({ number, title, desc }) => {
    const [hovered, setHovered] = useState(false);

    return (
        <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="group relative border-b border-[#333] transition-colors duration-300 cursor-crosshair overflow-hidden min-h-[350px] flex items-center"
        >
            {/* Hover Background Grid */}
            <div className={`absolute inset-0 bg-[linear-gradient(rgba(217,255,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(217,255,0,0.05)_1px,transparent_1px)] bg-[size:20px_20px] transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`} />

            {/* Target Corners */}
            <div className={`absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-[#d9ff00] transition-all duration-300 ${hovered ? 'opacity-100 translate-x-0 translate-y-0' : 'opacity-0 translate-x-2 translate-y-2'}`} />
            <div className={`absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-[#d9ff00] transition-all duration-300 ${hovered ? 'opacity-100 translate-x-0 translate-y-0' : 'opacity-0 -translate-x-2 translate-y-2'}`} />
            <div className={`absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-[#d9ff00] transition-all duration-300 ${hovered ? 'opacity-100 translate-x-0 translate-y-0' : 'opacity-0 translate-x-2 -translate-y-2'}`} />
            <div className={`absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-[#d9ff00] transition-all duration-300 ${hovered ? 'opacity-100 translate-x-0 translate-y-0' : 'opacity-0 -translate-x-2 -translate-y-2'}`} />

            {/* Content Container */}
            <div className="max-w-[90rem] mx-auto w-full px-8 flex flex-col md:flex-row gap-4 md:gap-12 relative z-10 items-start md:items-center">
                <div className={`font-mono text-xl transition-colors mt-2 md:mt-0 ${hovered ? 'text-[#d9ff00]' : 'text-[#d9ff00] opacity-50'}`}>
                    {number}
                </div>

                <div className="flex-1 grid grid-cols-1 items-center">
                    {/* Default State: Large Title */}
                    <div className={`col-start-1 row-start-1 transition-all duration-500 ease-in-out transform ${hovered ? 'opacity-0 -translate-y-8 blur-md' : 'opacity-100 translate-y-0 blur-0'}`}>
                        <h3 className="text-5xl md:text-7xl font-bold uppercase text-white group-hover:text-[#d9ff00] transition-colors">
                            {title}
                        </h3>
                    </div>

                    {/* Hover State: Description Text */}
                    <div className={`col-start-1 row-start-1 transition-all duration-500 ease-in-out transform ${hovered ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-8 blur-md'}`}>
                        <p className="font-mono max-w-2xl text-2xl md:text-3xl text-[#d9ff00] leading-tight font-medium">
                            {desc}
                        </p>
                    </div>
                </div>

                {/* Animated Icon */}
                <div className={`hidden md:flex items-center justify-center transition-all duration-500 ${hovered ? 'opacity-100 scale-110 rotate-90' : 'opacity-0 scale-75'}`}>
                    <Crosshair className="w-24 h-24 text-[#d9ff00]" />
                </div>
            </div>
        </div>
    );
};

const Methodology = () => (
    <section id="system" className="bg-black text-white py-20">
        <div className="px-4 mb-20 max-w-[90rem] mx-auto">
            <RevealText>
                <h2 className="text-[#d9ff00] font-mono text-sm mb-4 uppercase tracking-widest">[ The Protocol ]</h2>
            </RevealText>
            <RevealText delay={100}>
                <p className="text-4xl md:text-6xl font-bold max-w-4xl leading-tight">
                    WE OPERATE IN THE <br />
                    <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-b from-gray-500 to-white animate-shadow-drift">
                        SHADOWS.
                    </span> <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-white">
                        YOU TAKE THE STAGE.
                    </span>
                </p>
            </RevealText>
        </div>

        <ServiceCard
            number="01 //"
            title="Private Infrastructure"
            desc="We provision dedicated sending nodes that isolate your domain reputation. To the recipient, it guarantees primary inbox placement."
        />
        <ServiceCard
            number="02 //"
            title="Deep Database Access"
            desc="We leverage our proprietary database of 50,000+ VCs. We filter by thesis, check size, and recent dry powder activity to match your exact requirements."
        />
        <ServiceCard
            number="03 //"
            title="Narrative Calibration"
            desc="Your pitch isn't static. We A/B test your story against live market feedback, iterating the messaging until we find the exact hook that triggers a meeting."
        />
    </section>
);

// --- VISUALIZER SUB-COMPONENTS ---

const LiveMetric = ({ label, value, suffix = "%" }) => {
    const [current, setCurrent] = useState(value);

    useEffect(() => {
        const interval = setInterval(() => {
            // Jitter the value slightly
            const change = (Math.random() - 0.5) * 0.4;
            setCurrent(prev => {
                let next = Number(prev) + change;
                // Clamp value between 0 and 100 if it's a percentage
                if (suffix === "%") {
                    next = Math.min(100, Math.max(0, next));
                }
                return Number(next.toFixed(1));
            });
        }, 1500);
        return () => clearInterval(interval);
    }, [suffix]);

    return (
        <div className="flex justify-between border-b border-[#333] pb-2 font-mono text-sm group hover:bg-[#d9ff00]/5 transition-colors px-2">
            <span className="text-gray-400 group-hover:text-[#d9ff00] transition-colors">{label}</span>
            <span className="text-white tabular-nums group-hover:text-[#d9ff00] transition-colors">{current}{suffix}</span>
        </div>
    );
};

const SystemLog = () => {
    const [logs, setLogs] = useState([
        "Initializing protocol...",
        "Connecting to secure nodes...",
    ]);

    const messages = [
        "Analyzing thesis match...",
        "Scanning portfolio overlap...",
        "Target identified: Series A focus",
        "Filtering by check size > $2M",
        "Dry powder detected",
        "Sentiment analysis: POSITIVE",
        "Email sequence drafted",
        "Optimizing send time...",
        "Encryption keys rotated",
        "Handshake established"
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setLogs(prev => {
                const newLog = messages[Math.floor(Math.random() * messages.length)];
                const newLogs = [...prev, `> ${newLog}`];
                if (newLogs.length > 6) return newLogs.slice(1);
                return newLogs;
            });
        }, 1200);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="font-mono text-xs text-[#d9ff00]/70 h-32 overflow-hidden flex flex-col justify-end">
            {logs.map((log, i) => (
                <div key={i} className="animate-slide-up opacity-0" style={{ animationFillMode: 'forwards' }}>
                    {log}
                </div>
            ))}
        </div>
    );
};

const TitanTerminal = () => {
    const [input, setInput] = useState('');
    const [status, setStatus] = useState('IDLE'); // IDLE, ANALYZING, COMPLETE
    const [result, setResult] = useState(null);
    const [cursorVisible, setCursorVisible] = useState(true);

    // Blinking cursor effect
    useEffect(() => {
        const interval = setInterval(() => setCursorVisible(v => !v), 500);
        return () => clearInterval(interval);
    }, []);

    const analyzePitch = async () => {
        if (!input.trim()) return;
        setStatus('ANALYZING');
        setResult(null);

        const apiKey = ""; // API Key injected by environment
        const systemPrompt = "You are a ruthless Tier-1 VC Analyst. Analyze the user's startup pitch. 1. Give it a 'Fundability Score' (0-100). 2. Rewrite it into a single, high-status, cold-email opening line that uses power words and removes fluff. Output JSON: { score: number, rewrite: string, critique: string }.";

        try {
            const response = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: [{ parts: [{ text: `Pitch: ${input}` }] }],
                        systemInstruction: { parts: [{ text: systemPrompt }] },
                        generationConfig: { responseMimeType: "application/json" }
                    }),
                }
            );

            const data = await response.json();
            const jsonResponse = JSON.parse(data.candidates[0].content.parts[0].text);
            setResult(jsonResponse);
            setStatus('COMPLETE');

        } catch (e) {
            console.error(e);
            setStatus('ERROR');
            setTimeout(() => setStatus('IDLE'), 2000);
        }
    };

    return (
        <div className="relative w-full max-w-lg mx-auto bg-[#0a0a0a] border border-[#333] rounded-lg overflow-hidden shadow-[0_0_50px_-10px_rgba(217,255,0,0.15)] font-mono text-sm">
            {/* Header */}
            <div className="bg-[#111] px-4 py-2 border-b border-[#333] flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-[#d9ff00]" />
                    <span className="text-gray-400 text-xs tracking-widest">TITAN_PROTOCOL_V1.0</span>
                </div>
                <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#333]"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#333]"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#d9ff00]"></div>
                </div>
            </div>

            {/* Screen Content */}
            <div className="p-6 min-h-[300px] flex flex-col relative">
                {/* Scanlines */}
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.3)_50%)] bg-[size:100%_4px] pointer-events-none opacity-20"></div>

                {status === 'IDLE' && (
                    <div className="animate-slide-up">
                        <p className="text-[#d9ff00] mb-4">{'>'}{'>'} ENTER_PITCH_SEQUENCE_</p>
                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="e.g. We are building an AI agent for supply chain logistics..."
                            className="w-full h-32 bg-transparent border border-[#333] p-3 text-white focus:border-[#d9ff00] focus:outline-none resize-none placeholder:text-gray-700"
                        />
                        <button
                            onClick={analyzePitch}
                            className="mt-4 w-full bg-[#d9ff00] hover:bg-white text-black font-bold py-3 uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                        >
                            <Cpu className="w-4 h-4" />
                            Analyze Viability
                        </button>
                    </div>
                )}

                {status === 'ANALYZING' && (
                    <div className="flex-1 flex flex-col items-center justify-center space-y-4 animate-pulse">
                        <Hexagon className="w-12 h-12 text-[#d9ff00] animate-spin-slow" />
                        <p className="text-[#d9ff00]">ACCESSING_PROPRIETARY_DATABASE...</p>
                        <div className="w-48 h-1 bg-[#333] rounded-full overflow-hidden">
                            <div className="h-full bg-[#d9ff00] w-1/2 animate-[marquee_1s_linear_infinite]"></div>
                        </div>
                    </div>
                )}

                {status === 'COMPLETE' && result && (
                    <div className="animate-slide-up space-y-4">
                        <div className="flex items-end justify-between border-b border-[#333] pb-2">
                            <span className="text-gray-500">FUNDABILITY_SCORE</span>
                            <span className={`text-3xl font-bold ${result.score > 70 ? 'text-[#d9ff00]' : 'text-red-500'}`}>
                                {result.score}/100
                            </span>
                        </div>

                        <div>
                            <p className="text-gray-500 text-xs mb-1">CRITIQUE_VECTOR</p>
                            <p className="text-red-400 flex gap-2 items-start">
                                <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                                {result.critique}
                            </p>
                        </div>

                        <div className="bg-[#d9ff00]/10 border border-[#d9ff00]/20 p-4 relative group">
                            <p className="text-gray-500 text-xs mb-2 flex items-center gap-2">
                                <Sparkles className="w-3 h-3 text-[#d9ff00]" />
                                OPTIMIZED_OUTREACH_HOOK
                            </p>
                            <p className="text-white italic">"{result.rewrite}"</p>
                        </div>

                        <button
                            onClick={() => { setStatus('IDLE'); setInput(''); }}
                            className="text-[#d9ff00] text-xs hover:text-white underline decoration-dashed underline-offset-4"
                        >
                            {'>'} RESET_TERMINAL
                        </button>
                    </div>
                )}

                {status === 'ERROR' && (
                    <div className="flex-1 flex items-center justify-center text-red-500">
                        <p>{'>'}{'>'} CONNECTION_FAILURE</p>
                    </div>
                )}
            </div>
        </div>
    );
};

const Visualizer = () => {
    return (
        <section id="targets" className="bg-[#050505] text-[#d9ff00] py-32 overflow-hidden relative border-t border-[#222]">
            {/* Background Tech Mesh */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(217,255,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(217,255,0,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
                <div>
                    <RevealText>
                        <div className="flex items-center gap-2 mb-8 border border-[#d9ff00]/30 bg-[#d9ff00]/5 px-3 py-1 w-fit rounded-full">
                            <Radio className="w-4 h-4 animate-pulse" />
                            <span className="font-mono text-xs font-bold tracking-wider">LIVE_DATA_FEED</span>
                        </div>
                    </RevealText>

                    <RevealText delay={100}>
                        <h3 className="text-6xl font-black uppercase mb-8 leading-[0.9]">
                            QUANTITATIVE <br /> PRECISION
                        </h3>
                    </RevealText>

                    <RevealText delay={200}>
                        <p className="text-gray-400 font-mono mb-8 max-w-md">
                            We track open rates, reply sentiment, and bounce velocity in real-time. If a pitch isn't landing, we rewrite it.
                        </p>
                    </RevealText>

                    <div className="space-y-4 mb-8 bg-[#111] p-6 rounded-lg border border-[#333]">
                        <RevealText delay={300}><LiveMetric label="DELIVERABILITY" value={99.8} /></RevealText>
                        <RevealText delay={400}><LiveMetric label="REPLY_RATE" value={6.8} /></RevealText>
                        <RevealText delay={500}><LiveMetric label="DOMAIN_HEALTH" value={98.2} /></RevealText>
                    </div>

                    <RevealText delay={600}>
                        <SystemLog />
                    </RevealText>
                </div>

                {/* TITAN TERMINAL (Replaces Radar) */}
                <RevealText delay={300} className="relative">
                    <TitanTerminal />

                    {/* Decorative elements around grid */}
                    <div className="absolute -top-10 -right-10 font-mono text-xs text-[#d9ff00]/30 rotate-90 hidden md:block">
                        SYS_ID: VVR_HEX_01
                    </div>
                    <div className="absolute -bottom-10 -left-10 font-mono text-xs text-[#d9ff00]/30 -rotate-90 hidden md:block">
                        LATENCY: 4ms
                    </div>
                </RevealText>
            </div>
        </section>
    );
};

const Footer = () => (
    <footer id="access" className="bg-[#d9ff00] text-black pt-20 pb-10 px-6">
        <div className="max-w-[90rem] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
                <div>
                    <RevealText>
                        <h2 className="text-8xl font-black uppercase tracking-tighter leading-none mb-8">
                            Start <br /> The <br /> Hunt
                        </h2>
                    </RevealText>
                </div>
                <div className="flex flex-col justify-end items-start md:items-end">
                    <RevealText delay={200}>
                        <p className="font-mono font-bold text-xl mb-8 max-w-xs text-left md:text-right">
                            WE CAN ONLY WORK WITH 4 CLIENTS SIMULTANEOUSLY.
                        </p>
                    </RevealText>
                    <button className="bg-black text-white px-12 py-6 text-xl font-bold font-mono uppercase hover:scale-105 transition-transform">
                        Request_Access_//
                    </button>
                </div>
            </div>

            <div className="border-t-4 border-black pt-8 flex flex-col md:flex-row justify-between items-center font-mono text-xs font-bold uppercase">
                <div className="flex gap-4">
                    <span>TWITTER / X</span>
                    <span>LINKEDIN</span>
                </div>
                <div className="mt-4 md:mt-0">
                    VIVEREACH SYSTEMS © 2025
                </div>
            </div>
        </div>
    </footer>
);

const App = () => {
    return (
        <div className="bg-black min-h-screen cursor-none">
            <NoiseOverlay />
            <CustomCursor />
            <Navbar />
            <Hero />
            <Ticker />
            <Methodology />
            <Visualizer />
            <Footer />

            <style>{`
        @keyframes slide-up {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes ping-short {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(3); opacity: 0; }
        }
        @keyframes shadow-drift {
          0%, 100% { text-shadow: 0 0 10px rgba(0,0,0,0.8); }
          50% { text-shadow: 10px 10px 20px rgba(0,0,0,0.5); }
        }
        .animate-shadow-drift {
          animation: shadow-drift 4s ease-in-out infinite;
        }
        .animate-slide-up {
          animation: slide-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
        .animate-spin-slow {
          animation: spin-slow 10s linear infinite;
        }
        .animate-ping-short {
          animation: ping-short 1s cubic-bezier(0, 0, 0.2, 1) forwards;
        }
        .animation-delay-100 {
          animation-delay: 0.1s;
        }
        
        /* Hide default cursor */
        * {
          cursor: none;
        }
        
        /* Mobile overrides */
        @media (max-width: 768px) {
          * {
            cursor: auto;
          }
        }
      `}</style>
        </div>
    );
};

export default App;