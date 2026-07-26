import React, { useEffect } from 'react'
import Navbar from './shared/Navbar'
import Job from './Job';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import useGetAllJobs from '@/hooks/useGetAllJobs';
import { SearchX } from 'lucide-react';

const Browse = () => {
    useGetAllJobs();
    const { allJobs, searchedQuery } = useSelector(store => store.job);
    const dispatch = useDispatch();
    useEffect(() => {
        return () => {
            dispatch(setSearchedQuery(""));
        }
    }, [])
    return (
        <div className='bg-gray-50/50 min-h-screen'>
            <Navbar />
            <div className='max-w-7xl mx-auto px-4 py-10'>
                <div className='flex items-center justify-between mb-8'>
                    <div>
                        <h1 className='font-display font-bold text-2xl'>Search Results</h1>
                        {searchedQuery && <p className='text-sm text-gray-500 mt-1'>Showing results for "{searchedQuery}"</p>}
                    </div>
                    <span className='text-sm font-medium bg-brand-50 text-brand-700 px-3 py-1.5 rounded-full'>{allJobs.length} jobs</span>
                </div>
                {
                    allJobs.length <= 0 ? (
                        <div className='flex flex-col items-center justify-center py-24 text-gray-400 gap-3'>
                            <SearchX className='h-10 w-10' />
                            <p className='font-medium'>No jobs found</p>
                            <p className='text-sm'>Try a different search term.</p>
                        </div>
                    ) : (
                        <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5'>
                            {
                                allJobs.map((job) => <Job key={job._id} job={job} />)
                            }
                        </div>
                    )
                }
            </div>
        </div>
    )
}

export default Browse
