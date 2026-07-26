import { setAllJobs } from '@/redux/jobSlice'
import { JOB_API_END_POINT } from '@/utils/constant'
import axios from 'axios'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

const useGetAllJobs = () => {
    const dispatch = useDispatch();
    const {searchedQuery} = useSelector(store=>store.job);
    useEffect(()=>{
        const fetchAllJobs = async () => {
            try {
                const res = await axios.get(`${JOB_API_END_POINT}/get?keyword=${searchedQuery}`,{withCredentials:true});
                if(res.data.success){
                    dispatch(setAllJobs(res.data.jobs));
                }
            } catch (error) {
                // Job listings are public, so a 401 just means the visitor
                // isn't logged in yet - don't treat it as a fatal error.
                if (error?.response?.status === 401) {
                    dispatch(setAllJobs([]));
                } else {
                    console.error("Failed to fetch jobs:", error);
                }
            }
        }
        fetchAllJobs();
    },[searchedQuery])
}

export default useGetAllJobs