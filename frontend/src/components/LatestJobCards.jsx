import React from 'react'
import { Badge } from './ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar'
import { MapPin, Wallet, Users } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const LatestJobCards = ({ job }) => {
    const navigate = useNavigate();
    return (
        <div
            onClick={() => navigate(`/description/${job._id}`)}
            className='group p-5 rounded-2xl bg-white border border-gray-100 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 cursor-pointer'
        >
            <div className='flex items-center gap-3'>
                <Avatar className="h-11 w-11 rounded-lg border border-gray-100">
                    <AvatarImage src={job?.company?.logo} className="object-contain" />
                    <AvatarFallback className="rounded-lg bg-brand-50 text-brand-700 font-semibold">
                        {job?.company?.name?.charAt(0)?.toUpperCase() || "C"}
                    </AvatarFallback>
                </Avatar>
                <div>
                    <h1 className='font-semibold group-hover:text-brand-600 transition-colors'>{job?.company?.name}</h1>
                    <p className='text-xs text-gray-500 flex items-center gap-1'>
                        <MapPin className='h-3 w-3' /> {job?.location || "Location not specified"}
                    </p>
                </div>
            </div>

            <div className='mt-3'>
                <h1 className='font-bold text-lg text-ink'>{job?.title}</h1>
                <p className='text-sm text-gray-500 mt-1 line-clamp-2'>{job?.description}</p>
            </div>
            <div className='flex items-center flex-wrap gap-2 mt-4'>
                <Badge className='text-brand-700 bg-brand-50 font-medium border-0 gap-1' variant="outline">
                    <Users className='h-3 w-3' /> {job?.position} Positions
                </Badge>
                <Badge className='text-coral bg-coral-50 font-medium border-0' variant="outline">{job?.jobType}</Badge>
                <Badge className='text-emerald-700 bg-emerald-50 font-medium border-0 gap-1' variant="outline">
                    <Wallet className='h-3 w-3' /> {job?.salary} LPA
                </Badge>
            </div>
        </div>
    )
}

export default LatestJobCards
