'use client';

import { useState } from 'react';
import { Search, MapPin, Building2, Globe, Phone, Mail, ArrowRight, Sparkles, Loader2, Check } from 'lucide-react';
import { searchLeadsAction } from '@/actions/search-leads';
import { saveLeadAction } from '@/actions/save-lead';

interface Lead {
    id: number;
    name: string;
    formatted_address: string;
    phone: string | null;
    email: string | null;
    has_website: boolean;
}

export default function DashboardPage() {
    const [industry, setIndustry] = useState('');
    const [region, setRegion] = useState('');
    const [isSearching, setIsSearching] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);
    const [leads, setLeads] = useState<Lead[]>([]);
    const [error, setError] = useState<string | null>(null);

    // Track which leads are currently saving or successfully saved
    const [savingStates, setSavingStates] = useState<Record<number, 'idle' | 'saving' | 'saved'>>({});

    const handleSearch = async () => {
        if (!industry || !region) {
            setError('Please enter both an industry and a region.');
            return;
        }

        setIsSearching(true);
        setError(null);
        setHasSearched(true);

        try {
            const result = await searchLeadsAction(industry, region);
            if (result.error) {
                setError(result.error);
                setLeads([]);
            } else {
                setLeads(result.leads || []);
                // Reset saving states on new search
                setSavingStates({});
            }
        } catch (err) {
            setError('Failed to fetch leads. Please try again.');
        } finally {
            setIsSearching(false);
        }
    };

    const handleSaveLead = async (lead: Lead) => {
        setSavingStates(prev => ({ ...prev, [lead.id]: 'saving' }));

        try {
            const result = await saveLeadAction({
                name: lead.name,
                formatted_address: lead.formatted_address,
                phone: lead.phone,
                email: lead.email
            });

            if (result.error) {
                console.error("Failed to save:", result.error);
                setSavingStates(prev => ({ ...prev, [lead.id]: 'idle' }));
            } else {
                setSavingStates(prev => ({ ...prev, [lead.id]: 'saved' }));
            }
        } catch (err) {
            console.error(err);
            setSavingStates(prev => ({ ...prev, [lead.id]: 'idle' }));
        }
    };

    return (
        <div className="min-h-[92vh] bg-[#05050B] text-white relative overflow-hidden font-sans selection:bg-indigo-500/30">
            {/* Elegant Background Glows */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-600/20 blur-[120px] rounded-[100%] pointer-events-none -z-10" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-fuchsia-600/10 blur-[120px] rounded-[100%] pointer-events-none -z-10" />
            <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-[100%] pointer-events-none -z-10" />

            <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24 flex flex-col gap-16 relative z-10">

                {/* Hero Section */}
                <div className="flex flex-col items-center text-center gap-6 max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl">
                        <Sparkles size={16} className="text-indigo-400" />
                        <span className="text-sm font-medium tracking-wide text-indigo-100 uppercase">Next-Gen B2B Lead Intelligence</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 drop-shadow-sm">
                        Uncover hidden <br className="hidden md:block" />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-rose-400">market opportunities.</span>
                    </h1>

                    <p className="text-xl text-white/50 leading-relaxed max-w-2xl font-light">
                        Deploy our advanced AI engine to instantly map your operational area and identify high-value businesses lacking a digital footprint.
                    </p>
                </div>

                {/* Premium Glassmorphism Search Console */}
                <div className="w-full max-w-5xl mx-auto rounded-[2.5rem] p-1.5 bg-gradient-to-b from-white/10 to-transparent shadow-2xl backdrop-blur-3xl">
                    <div className="bg-[#0A0A14]/80 backdrop-blur-xl rounded-[2.25rem] p-6 md:p-10 flex flex-col md:flex-row gap-6 items-center shadow-inner border border-white/5">

                        <div className="flex-1 w-full relative group">
                            <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
                                <Search className="text-white/30 group-focus-within:text-indigo-400 transition-colors" size={22} />
                            </div>
                            <input
                                type="text"
                                placeholder="Industry (e.g. Lawyers)"
                                value={industry}
                                onChange={(e) => setIndustry(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                                className="w-full pl-16 pr-6 h-16 bg-white/5 hover:bg-white/10 focus:bg-white/10 border border-white/10 focus:border-indigo-500/50 rounded-2xl text-lg text-white placeholder:text-white/30 outline-none transition-all outline-0 shadow-inner font-medium"
                            />
                        </div>

                        <div className="flex-1 w-full relative group">
                            <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
                                <MapPin className="text-white/30 group-focus-within:text-fuchsia-400 transition-colors" size={22} />
                            </div>
                            <input
                                type="text"
                                placeholder="Region (e.g. New York, USA)"
                                value={region}
                                onChange={(e) => setRegion(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                                className="w-full pl-16 pr-6 h-16 bg-white/5 hover:bg-white/10 focus:bg-white/10 border border-white/10 focus:border-fuchsia-500/50 rounded-2xl text-lg text-white placeholder:text-white/30 outline-none transition-all outline-0 shadow-inner font-medium"
                            />
                        </div>

                        <button
                            className="w-full md:w-auto h-16 px-10 rounded-2xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 hover:from-indigo-400 hover:to-fuchsia-400 text-white font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-[0_0_40px_-10px_rgba(99,102,241,0.5)] hover:shadow-[0_0_60px_-15px_rgba(168,85,247,0.6)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:pointer-events-none"
                            onClick={handleSearch}
                            disabled={isSearching}
                        >
                            {isSearching ? (
                                <>
                                    <Loader2 size={22} className="animate-spin" />
                                    Scanning...
                                </>
                            ) : (
                                <>
                                    Initialize Engine
                                    <ArrowRight size={22} />
                                </>
                            )}
                        </button>

                    </div>
                    {error && (
                        <div className="text-center mt-4 mb-2 text-rose-400 font-medium">
                            {error}
                        </div>
                    )}
                </div>

                {/* Results Section */}
                {hasSearched ? (
                    leads.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10 animate-in fade-in slide-in-from-bottom-12 duration-1000">
                            {leads.map((lead) => {
                                const saveState = savingStates[lead.id] || 'idle';

                                return (
                                    <div key={lead.id} className="group relative p-px rounded-[2rem] bg-gradient-to-b from-white/10 to-transparent hover:from-indigo-500/50 hover:to-fuchsia-500/50 transition-all duration-500">
                                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-fuchsia-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 rounded-[2rem]" />
                                        <div className="bg-[#0D0E15] rounded-[1.9rem] h-full flex flex-col overflow-hidden border border-white/5">
                                            <div className="p-8 pb-6 flex-grow">
                                                <div className="flex justify-between items-start mb-6">
                                                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shadow-inner">
                                                        <Building2 size={24} strokeWidth={1.5} />
                                                    </div>
                                                    <div className="px-3 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-bold uppercase tracking-widest shadow-[0_0_20px_-5px_var(--tw-shadow-color)] shadow-rose-500/20">
                                                        No Web Presence
                                                    </div>
                                                </div>
                                                <h3 className="text-2xl font-bold tracking-tight text-white/90 group-hover:text-white transition-colors">{lead.name}</h3>
                                                <div className="flex items-center gap-2 mt-3 text-white/40">
                                                    <MapPin size={16} className="flex-shrink-0" />
                                                    <span className="font-medium text-sm truncate">{lead.formatted_address || 'Address Hidden'}</span>
                                                </div>

                                                <div className="mt-8 flex flex-col gap-3">
                                                    <div className="flex items-center gap-4 text-white/70 bg-white/5 p-4 rounded-2xl border border-white/5">
                                                        <Phone size={18} className="text-indigo-400 flex-shrink-0" />
                                                        <span className="font-semibold tracking-wide">{lead.phone || 'No Phone Listed'}</span>
                                                    </div>
                                                    <div className="flex items-center gap-4 text-white/70 bg-white/5 p-4 rounded-2xl border border-white/5">
                                                        <Mail size={18} className="text-rose-400 flex-shrink-0" />
                                                        <span className="font-semibold tracking-wide truncate">{lead.email || 'No Email Listed'}</span>
                                                    </div>
                                                    <div className="flex items-center gap-4 text-white/40 bg-white/5 p-4 rounded-2xl border border-dashed border-white/10">
                                                        <Globe size={18} className="flex-shrink-0" />
                                                        <span className="italic text-sm line-clamp-1">Unclaimed Digital Footprint</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="p-4 pt-0">
                                                <button
                                                    onClick={() => handleSaveLead(lead)}
                                                    disabled={saveState !== 'idle'}
                                                    className={`w-full py-4 text-sm font-bold rounded-xl transition-all shadow-inner flex items-center justify-center gap-2
                                                    ${saveState === 'saved'
                                                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/20'
                                                            : saveState === 'saving'
                                                                ? 'bg-indigo-500/20 text-indigo-400 cursor-wait border border-transparent'
                                                                : 'text-white/70 hover:text-white bg-white/5 hover:bg-white/10 border border-transparent hover:border-white/10'
                                                        }`}
                                                >
                                                    {saveState === 'saving' && <Loader2 size={16} className="animate-spin" />}
                                                    {saveState === 'saved' && <Check size={16} />}
                                                    {saveState === 'idle' ? 'Capture Lead Data' : saveState === 'saving' ? 'Processing...' : 'Lead Captured'}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    ) : (
                        !isSearching && (
                            <div className="min-h-[350px] flex flex-col items-center justify-center text-center mt-4 pb-12 animate-in fade-in zoom-in-95">
                                <div className="w-24 h-24 rounded-full bg-white/5 border-2 border-dashed border-white/10 flex items-center justify-center mb-8">
                                    <Search size={36} className="text-white/30" strokeWidth={1} />
                                </div>
                                <h3 className="text-2xl font-light text-white/50 mb-2">No Local Leads Found</h3>
                                <p className="text-white/30 max-w-md font-light">Try expanding your search region or using a broader industry keyword.</p>
                            </div>
                        )
                    )
                ) : (
                    <div className="min-h-[350px] flex flex-col items-center justify-center text-center mt-4 pb-12">
                        <div className="w-24 h-24 rounded-full bg-white/5 border-2 border-dashed border-white/10 flex items-center justify-center mb-8 relative">
                            {isSearching && (
                                <div className="absolute inset-0 bg-indigo-500/20 blur-xl rounded-full animate-pulse" />
                            )}
                            {isSearching ? <Loader2 size={36} className="text-indigo-400 animate-spin" strokeWidth={1} /> : <Search size={36} className="text-white/30" strokeWidth={1} />}
                        </div>
                        <h3 className="text-2xl font-light text-white/50 mb-2">{isSearching ? 'Mapping Coordinates...' : 'Awaiting Parameters'}</h3>
                        <p className="text-white/30 max-w-md font-light">
                            {isSearching ? 'The AI engine is currently deep-scanning standard business registries and cross-referencing web presences.' : 'Enter an industry and location above to run the analysis.'}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
