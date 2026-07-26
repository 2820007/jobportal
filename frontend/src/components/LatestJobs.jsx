import React from 'react'
import LatestJobCards from './LatestJobCards';
import { useSelector } from 'react-redux';
import { SearchX } from 'lucide-react';

const LatestJobs = () => {
    const { allJobs } = useSelector(store => store.job);

    return (
        <div className='max-w-7xl mx-auto my-16 md:my-20 px-4'>
            <div className='text-center max-w-xl mx-auto mb-10'>
                <h1 className='text-3xl md:text-4xl font-display font-bold'>
                    <span className='text-brand-600'>Latest & Top</span> Job Openings
                </h1>
                <p className='text-gray-500 mt-2'>Hand-picked roles from companies hiring right now.</p>
            </div>
            {
                allJobs.length <= 0 ? (
                    <div className='flex flex-col items-center justify-center py-16 text-gray-400 gap-3'>
                        <SearchX className='h-10 w-10' />
                        <p className='font-medium'>No jobs available right now</p>
                        <p className='text-sm'>Check back soon, or try a different search.</p>
                    </div>
                ) : (
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'>
                        {allJobs?.slice(0, 6).map((job) => <LatestJobCards key={job._id} job={job} />)}
                    </div>
                )
            }
        </div>
    )
}

export default LatestJobs
