import React, { useState } from 'react';
import Image from 'next/image';
import calendar_tick from '../../../assets/calendar-tick.svg';
import moreGreen from '../../../assets/sessionMessageGreenWithoutBG.svg';

interface PaginatedListProps {
    selectedOption: string;
    data: any[];
}

const PaginatedList: React.FC<PaginatedListProps> = ({
    selectedOption,
    data})  => {
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 6; // Page size is 5

    function formatPhoneNumber(phone: string) {
        if(!phone) return ""
        // Remove the leading +1 (country code) if present
        const cleaned = phone.replace('+1', '').trim();
        
        // Extract area code, first 3 digits, and last 4 digits
        const match = cleaned.match(/(\d{3})(\d{3})(\d{4})/);
        if (match) {
            return `(${match[1]}) ${match[2]}-${match[3]}`;
        }
        
        // If not a valid number, return the original
        return phone;
    }

    const truncateText = (text: string | null = "", maxLength = 65) => {
        if (!text) {
            return '';
        }
        // Check if the text length is greater than maxLength
        if (text.length > maxLength) {
            // Truncate the text to maxLength characters and append "..."
            return text.substring(0, maxLength) + '...';
        }
    
        // If text length is within maxLength, return it as is
        return text;
    }

    const formatTime = (timeStr: string) => {
        const [hours, minutes, seconds] = timeStr.split(':');
    
        // Create a new Date object with today's date and the specified time
        const date = new Date();
        date.setHours(hours ? parseInt(hours) : 0);
        date.setMinutes(minutes ? parseInt(minutes) : 0);
        date.setSeconds(seconds ? parseInt(seconds) : 0);
    
        // Format the date to the desired time format using Intl.DateTimeFormat
        return new Intl.DateTimeFormat('en-US', {
            hour: 'numeric',
            minute: 'numeric',
            hour12: true
        }).format(date);
    }

    const formatDate1 = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric'
        });
    }

    const getBackgroundColor = (option: string) => {
        switch (option) {
            case 'Reservations':
                return 'rgba(0, 123, 62, 0.2)'; // 20% opacity green
            case 'Events':
                return 'rgba(239, 108, 0, 0.2)'; // 20% opacity orange
            case 'Operations':
                return 'rgba(211, 47, 47, 0.2)'; // 20% opacity red
            default:
                return 'rgba(150, 150, 150, 0.2)'; // 20% opacity gray
        }
    };

    const allData = [...data];
    const totalPages = Math.ceil(allData.length / pageSize);

    // Calculate the data to display for the current page
    const paginatedData = allData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    return (
        <div className="p-[10px] gap-[20px]">
            {paginatedData.map((data: any, index: number) => (
                <div key={index} className="flex pt-[15px] gap-[10px] pb-[15px] items-start" style={{ borderBottom: '2px solid lightGray' }}>
                    <div className='flex-shrink-0' style={{ width: '40px', height: '40px' }}>
                        <div className='w-full h-full flex items-center justify-center rounded p-2' style={{ backgroundColor: getBackgroundColor(selectedOption) }}>
                            <Image src={selectedOption == 'Events' ? calendar_tick : moreGreen} alt={data.name} width={24} height={24} />
                        </div>
                    </div>
                    <div className="flex flex-col ml-[5px]">
                        <div className='flex gap-[5px]'>
                            <span className="text-color font-p-small font-normal">{data.firstName + " " + data.lastName + " " + formatPhoneNumber(data.phone)}</span>
                        </div>
                        {selectedOption == 'Events' && (<div className='flex gap-[5px]'>
                            <span className="text-color font-p-small font-normal">{formatDate1(data.date)} {formatTime(data.timeSlot)}</span>
                        </div>)}
                        {data.description && (<div className='flex flex-col'>
                            <span className="text-[#7E7E7E] text-[11px] font-normal">{data.description}</span>
                        </div>)}
                        {selectedOption == 'Operations' && (
                            <>
                                {data.item && (<div className='flex gap-[5px]'>
                                    <span className="text-color font-p-small font-normal">{truncateText(data.item)}</span>
                                </div>)}
                            </>
                        )}
                        {selectedOption == 'Events' && (
                            <>
                                {data.partySize && (<div className='flex gap-[5px]'>
                                    <span className="text-color font-p-small font-normal">Party Size - {data.partySize}</span>
                                </div>)}
                            </>
                        )}
                        {data.venue && (<div className='flex flex-col'>
                            <span className="text-[#7E7E7E] font-p-small font-normal">{data.venue.name}</span>
                        </div>)}
                    </div>
                </div>
            ))}

            {/* Pagination Controls */}
            <div className="flex justify-center items-center mt-4 gap-1">
                    <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className={`px-2 py-1 rounded-md text-[10px] ${currentPage === 1
                                ? "bg-[#EDE9E7] text-gray-500 cursor-not-allowed"
                                : "bg-[#FFB2A4] text-white hover:bg-[#FCA5A5]"
                            }`}
                    >
                        Previous
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                            key={page}
                            onClick={() => handlePageChange(page)}
                            className={`px-2 py-1 text-[10px] rounded-md ${currentPage === page
                                    ? "bg-[#FCA5A5] text-white"
                                    : "bg-[#EDE9E7] text-gray-700 hover:bg-[#FFB2A4]"
                                }`}
                        >
                            {page}
                        </button>
                    ))}
                    <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className={`px-2 py-1 rounded-md text-[10px] ${currentPage === totalPages
                                ? "bg-[#EDE9E7] text-gray-500 cursor-not-allowed"
                                : "bg-[#FFB2A4] text-white hover:bg-[#FCA5A5]"
                            }`}
                    >
                        Next
                    </button>
                </div>
        </div>
    );
};

export default PaginatedList;
