import Spinner from '@/components/spinner/spinner';
import SpinnerMin from '@/components/spinner/spinner-min';
import React, { useState, useEffect } from 'react';
import '../../theme.scss';
import '../../globals.css';


const SessionRating = ({ apiData, loading } : {apiData: any, loading: boolean}) => {
    const [ratingsData, setRatingsData] = useState(apiData.result || []);
    const [totalReviews, setTotalReviews] = useState(0);
    const [averageRating, setAverageRating] = useState(0);
    const [maxRating, setMaxRating] = useState(1);

    useEffect(() => {
        if (apiData && apiData.result) {
            // Sort ratings in descending order by rate
            const sortedRatings = [...apiData.result].sort((a, b) => b.rate - a.rate);
            setRatingsData(sortedRatings);

            // Calculate total reviews and average rating
            const total = sortedRatings.reduce((sum: any, item: { count: any }) => sum + item.count, 0);
            setTotalReviews(total);

            const average = sortedRatings.reduce(
                (sum: number, item: { rate: number; count: number }) => sum + item.rate * item.count,
                0
            ) / total;
            setAverageRating(average);

            // Determine max count for bar width scaling
            setMaxRating(Math.max(...sortedRatings.map((item: { count: any }) => item.count)));
        }
    }, [apiData]);

    return (
        <div className='w-full md:w-[33.33%] shadow-xl rounded-md dark-card'>
            <div className='p-3'>
                
                <div className='flex flex-col'>
                    <span className="text-color font-p-large font-bold">Session Rating</span>
                    <span className='font-p-small text-color font-thin'>Star Review</span>
                </div>
            {loading ? (
                <div className="flex justify-center items-center h-[350px]">
                    <Spinner />
                </div>
            ) : (
                <div className='flex w-full'>
                    <div className="mt-4 w-[40%] pt-16">
                        <span className="text-lg text-color">Overall Rating</span>
                        <div className="flex flex-col">
                            <span className="text-color mx-2 text-[14px]">({totalReviews} Reviews)</span>
                            <span className="text-yellow-500 text-[30px]">
                                {'★'.repeat(Math.round(averageRating))}
                                {'☆'.repeat(5 - Math.round(averageRating))}
                            </span>
                        </div>
                    </div>
                    <div className="mt-4 w-[60%]">
                        {ratingsData.map((rating: { rate: number; count: number }, index: React.Key) => (
                            <div key={index} className="flex items-center my-3">
                                <span className="star-color font-extrabold">{rating.rate}</span>
                                <div className="flex-1 h-4 bg-gray-200 rounded mx-2 relative group">
                                    <div
                                        className="h-4 star-color-bg rounded"
                                        style={{ width: `${(rating.count / maxRating) * 100}%` }}
                                    />
                                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 hidden group-hover:block text-[10px] bg-gray-700 text-white px-2 py-1 rounded">
                                        {rating.count} Reviews
                                    </span>
                                </div>
                                <span className="text-color text-sm">{rating.count}</span>
                            </div>
                        ))}
                    </div>

                </div>
                )}
            </div>
        </div>
    );
};

export default SessionRating;
