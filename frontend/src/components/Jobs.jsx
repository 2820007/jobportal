import React, { useEffect, useState } from 'react'
import Navbar from './shared/Navbar'
import FilterCard from './FilterCard'
import Job from './Job';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { SearchX } from 'lucide-react';
import useGetAllJobs from '@/hooks/useGetAllJobs';

const Jobs = () => {
    useGetAllJobs();
    const { allJobs, searchedQuery } = useSelector(store => store.job);
    const [filterJobs, setFilterJobs] = useState(allJobs);

    useEffect(() => {
        if (searchedQuery) {
            const filteredJobs = allJobs.filter((job) => {
                return job.title.toLowerCase().includes(searchedQuery.toLowerCase()) ||
                    job.description.toLowerCase().includes(searchedQuery.toLowerCase()) ||
                    job.location.toLowerCase().includes(searchedQuery.toLowerCase())
            })
            setFilterJobs(filteredJobs)
        } else {
            setFilterJobs(allJobs)
        }
    }, [allJobs, searchedQuery]);

    return (
        <div className='bg-gray-50/50 min-h-screen'>
            <Navbar />
            <div className='max-w-7xl mx-auto px-4 pt-8'>
                <div className='flex flex-col lg:flex-row gap-6'>
                    <div className='lg:w-72 shrink-0'>
                        <div className='lg:sticky lg:top-24'>
                            <FilterCard />
                        </div>
                    </div>
                    {
                        filterJobs.length <= 0 ? (
                            <div className='flex-1 flex flex-col items-center justify-center py-24 text-gray-400 gap-3'>
                                <SearchX className='h-10 w-10' />
                                <p className='font-medium'>No jobs match your filters</p>
                                <p className='text-sm'>Try adjusting or clearing your filters.</p>
                            </div>
                        ) : (
                            <div className='flex-1 h-[calc(100vh-7rem)] overflow-y-auto scrollbar-thin pb-8 pr-1'>
                                <p className='text-sm text-gray-500 mb-4'>{filterJobs.length} jobs found</p>
                                <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5'>
                                    {
                                        filterJobs.map((job) => (
                                            <motion.div
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -20 }}
                                                transition={{ duration: 0.3 }}
                                                key={job?._id}>
                                                <Job job={job} />
                                            </motion.div>
                                        ))
                                    }
                                </div>
                            </div>
                        )
                    }
                </div>
            </div>
        </div>
    )
}

export default Jobs
