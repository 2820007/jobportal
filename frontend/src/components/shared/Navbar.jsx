import React from 'react'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Button } from '../ui/button'
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar'
import { Briefcase, LogOut, User2 } from 'lucide-react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { setUser } from '@/redux/authSlice'
import { toast } from 'sonner'

const navLinkClass = ({ isActive }) =>
    `relative py-1 transition-colors hover:text-brand-500 ${isActive ? 'text-brand-500' : 'text-gray-700'
    } after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:rounded-full after:bg-brand-500 after:transition-all ${isActive ? 'after:w-full' : 'after:w-0 hover:after:w-full'
    }`

const Navbar = () => {
    const { user } = useSelector(store => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const logoutHandler = async () => {
        try {
            const res = await axios.get(`${USER_API_END_POINT}/logout`, { withCredentials: true });
            if (res.data.success) {
                dispatch(setUser(null));
                navigate("/");
                toast.success(res.data.message);
            }
        } catch (error) {
            console.error(error);
            toast.error(error?.response?.data?.message || "Something went wrong while logging out");
        }
    }
    return (
        <header className='sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100'>
            <div className='flex items-center justify-between mx-auto max-w-7xl h-16 px-4'>
                <Link to="/" className='flex items-center gap-2'>
                    <span className='flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-soft'>
                        <Briefcase size={18} />
                    </span>
                    <h1 className='text-xl font-display font-bold tracking-tight'>Job<span className='text-coral'>Portal</span></h1>
                </Link>
                <div className='flex items-center gap-10'>
                    <ul className='hidden md:flex font-medium items-center gap-7 text-sm'>
                        {
                            user && user.role === 'recruiter' ? (
                                <>
                                    <li><NavLink to="/admin/companies" className={navLinkClass}>Companies</NavLink></li>
                                    <li><NavLink to="/admin/jobs" className={navLinkClass}>Jobs</NavLink></li>
                                </>
                            ) : (
                                <>
                                    <li><NavLink to="/" end className={navLinkClass}>Home</NavLink></li>
                                    <li><NavLink to="/jobs" className={navLinkClass}>Jobs</NavLink></li>
                                    <li><NavLink to="/browse" className={navLinkClass}>Browse</NavLink></li>
                                </>
                            )
                        }
                    </ul>
                    {
                        !user ? (
                            <div className='flex items-center gap-2'>
                                <Link to="/login"><Button variant="outline" className="rounded-full">Login</Button></Link>
                                <Link to="/signup"><Button className="rounded-full bg-brand-gradient hover:opacity-90 shadow-soft">Signup</Button></Link>
                            </div>
                        ) : (
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Avatar className="cursor-pointer ring-2 ring-brand-100 hover:ring-brand-300 transition-all">
                                        <AvatarImage src={user?.profile?.profilePhoto} alt={user?.fullname} />
                                        <AvatarFallback className="bg-brand-100 text-brand-700 font-semibold">
                                            {user?.fullname?.charAt(0)?.toUpperCase()}
                                        </AvatarFallback>
                                    </Avatar>
                                </PopoverTrigger>
                                <PopoverContent className="w-80 border-gray-100 shadow-card">
                                    <div>
                                        <div className='flex gap-3 items-center'>
                                            <Avatar className="h-11 w-11">
                                                <AvatarImage src={user?.profile?.profilePhoto} alt={user?.fullname} />
                                                <AvatarFallback className="bg-brand-100 text-brand-700 font-semibold">
                                                    {user?.fullname?.charAt(0)?.toUpperCase()}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <h4 className='font-semibold'>{user?.fullname}</h4>
                                                <p className='text-sm text-muted-foreground line-clamp-1'>{user?.profile?.bio || "No bio added yet"}</p>
                                            </div>
                                        </div>
                                        <div className='flex flex-col mt-3 pt-3 border-t border-gray-100 text-gray-600 gap-1'>
                                            {
                                                user && user.role === 'student' && (
                                                    <Link to="/profile" className='flex items-center gap-2 rounded-md px-2 py-2 hover:bg-brand-50 hover:text-brand-700 transition-colors cursor-pointer'>
                                                        <User2 className='h-4 w-4' />
                                                        <span className='text-sm font-medium'>View Profile</span>
                                                    </Link>
                                                )
                                            }
                                            <button onClick={logoutHandler} className='flex items-center gap-2 rounded-md px-2 py-2 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer text-left'>
                                                <LogOut className='h-4 w-4' />
                                                <span className='text-sm font-medium'>Logout</span>
                                            </button>
                                        </div>
                                    </div>
                                </PopoverContent>
                            </Popover>
                        )
                    }
                </div>
            </div>
        </header>
    )
}

export default Navbar
