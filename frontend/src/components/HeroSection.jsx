import React, { useState } from 'react'
import { Button } from './ui/button'
import { Search, Sparkles } from 'lucide-react'
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
    const [query, setQuery] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = () => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    }

    return (
        <div className='relative overflow-hidden bg-aurora'>
            <div className='text-center px-4'>
                <div className='flex flex-col gap-5 my-16 md:my-24 max-w-3xl mx-auto'>
                    <span className='mx-auto flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-brand-50 text-brand-700 font-medium text-sm border border-brand-100'>
                        <Sparkles className='h-3.5 w-3.5' />
                        No. 1 Job Hunt Website
                    </span>
                    <h1 className='text-4xl sm:text-5xl md:text-6xl font-display font-bold leading-tight tracking-tight'>
                        Search, Apply &<br /> Get Your <span className='text-gradient-brand'>Dream Job</span>
                    </h1>
                    <p className='text-gray-500 text-base md:text-lg max-w-xl mx-auto'>
                        Discover thousands of curated openings from companies actively hiring — filtered, fresh, and matched to what you're looking for.
                    </p>
                    <div className='flex w-full sm:w-[32rem] shadow-card border border-gray-200 pl-5 rounded-full items-center gap-4 mx-auto bg-white'>
                        <Search className='h-5 w-5 text-gray-400 shrink-0' />
                        <input
                            type="text"
                            placeholder='Job title, keyword, or company'
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && searchJobHandler()}
                            className='outline-none border-none w-full bg-transparent py-3 text-sm placeholder:text-gray-400'
                        />
                        <Button onClick={searchJobHandler} className="rounded-full bg-brand-gradient hover:opacity-90 shrink-0 px-6">
                            <Search className='h-4 w-4' />
                            <span className='hidden sm:inline'>Search</span>
                        </Button>
                    </div>
                    <div className='flex flex-wrap items-center justify-center gap-x-8 gap-y-2 mt-6 text-sm text-gray-500'>
                        <span><span className='font-semibold text-ink font-display'>12,800+</span> Live jobs</span>
                        <span className='h-1 w-1 rounded-full bg-gray-300 hidden sm:block' />
                        <span><span className='font-semibold text-ink font-display'>1,200+</span> Companies hiring</span>
                        <span className='h-1 w-1 rounded-full bg-gray-300 hidden sm:block' />
                        <span><span className='font-semibold text-ink font-display'>48,000+</span> Candidates placed</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HeroSection
