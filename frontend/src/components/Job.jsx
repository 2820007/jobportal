import React from 'react'
import { Button } from './ui/button'
import { Bookmark, MapPin, Users, Wallet } from 'lucide-react'
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar'
import { Badge } from './ui/badge'
import { useNavigate } from 'react-router-dom'

const Job = ({ job }) => {
    const navigate = useNavigate();

    const daysAgoFunction = (mongodbTime) => {
        const createdAt = new Date(mongodbTime);
        const currentTime = new Date();
        const timeDifference = currentTime - createdAt;
        return Math.floor(timeDifference / (1000 * 24 * 60 * 60));
    }

    return (
        <div className='group p-5 rounded-2xl bg-white border border-gray-100 shadow-card hover:shadow-card-hover transition-all duration-300'>
            <div className='flex items-center justify-between'>
                <p className='text-xs font-medium text-gray-400'>
                    {daysAgoFunction(job?.createdAt) === 0 ? "Posted today" : `${daysAgoFunction(job?.createdAt)} days ago`}
                </p>
                <Button variant="outline" className="rounded-full hover:bg-brand-50 hover:text-brand-700 hover:border-brand-200" size="icon">
                    <Bookmark className='h-4 w-4' />
                </Button>
            </div>

            <div onClick={() => navigate(`/description/${job?._id}`)} className='flex items-center gap-3 my-3 cursor-pointer'>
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

            <div>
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
            <div className='flex items-center gap-3 mt-5'>
                <Button onClick={() => navigate(`/description/${job?._id}`)} variant="outline" className="flex-1 rounded-full">
                    Details
                </Button>
                <Button className="flex-1 rounded-full bg-brand-gradient hover:opacity-90">
                    Save for later
                </Button>
            </div>
        </div>
    )
}

export default Job
