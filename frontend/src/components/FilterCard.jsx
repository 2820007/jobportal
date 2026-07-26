import React, { useEffect, useState } from 'react'
import { RadioGroup, RadioGroupItem } from './ui/radio-group'
import { Label } from './ui/label'
import { useDispatch } from 'react-redux'
import { setSearchedQuery } from '@/redux/jobSlice'
import { SlidersHorizontal, X } from 'lucide-react'

const filterData = [
    {
        filterType: "Location",
        array: ["Delhi NCR", "Bangalore", "Hyderabad", "Pune", "Mumbai"]
    },
    {
        filterType: "Industry",
        array: ["Frontend Developer", "Backend Developer", "FullStack Developer"]
    },
    {
        filterType: "Salary",
        array: ["0-40k", "42-1lakh", "1lakh to 5lakh"]
    },
]

const FilterCard = () => {
    const [selectedValue, setSelectedValue] = useState('');
    const dispatch = useDispatch();
    const changeHandler = (value) => {
        setSelectedValue(value);
    }
    const clearFilter = () => {
        setSelectedValue('');
    }
    useEffect(() => {
        dispatch(setSearchedQuery(selectedValue));
    }, [selectedValue]);

    return (
        <div className='w-full bg-white p-5 rounded-2xl border border-gray-100 shadow-card'>
            <div className='flex items-center justify-between'>
                <h1 className='font-semibold text-lg flex items-center gap-2'>
                    <SlidersHorizontal className='h-4 w-4 text-brand-600' /> Filter Jobs
                </h1>
                {selectedValue && (
                    <button onClick={clearFilter} className='text-xs text-gray-400 hover:text-coral flex items-center gap-1 transition-colors'>
                        <X className='h-3 w-3' /> Clear
                    </button>
                )}
            </div>
            <RadioGroup value={selectedValue} onValueChange={changeHandler}>
                {
                    filterData.map((data, index) => (
                        <div key={data.filterType} className={index > 0 ? 'mt-4 pt-4 border-t border-gray-100' : 'mt-4'}>
                            <h1 className='font-medium text-sm text-gray-500 uppercase tracking-wide mb-2'>{data.filterType}</h1>
                            {
                                data.array.map((item, idx) => {
                                    const itemId = `id${index}-${idx}`
                                    return (
                                        <div key={itemId} className='flex items-center space-x-2 my-2'>
                                            <RadioGroupItem value={item} id={itemId} className="text-brand-600 border-gray-300" />
                                            <Label htmlFor={itemId} className="text-sm text-gray-700 cursor-pointer">{item}</Label>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    ))
                }
            </RadioGroup>
        </div>
    )
}

export default FilterCard
