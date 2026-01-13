import React, { useState } from "react";
import Image from "next/image";
import phoneCall from '../../../assets/callReceived.svg';
import sms from '../../../assets/sms.svg';


interface Session {
    id: string;
    name: string;
    isRated: boolean;
    lastMessage: Message;
    status: string;
    type: string;
    escalated: number;
    active: number;
    feedback: string;
    intent: string;
    issues: string[];
    rate: number;
    startAt: number;
    endAt: number;
    summary: string;
    venueId: string;
    phoneCalls: PhoneCall[];
    reservations: Reservation[];
    venue: Venue;
    messages: Message[];
}

interface PhoneCall {
    id: string;
    customerId: string | null;
    channel: string;
    channelId: string | null;
    lkRoomId: string;
    lkRoom: string;
    phoneFromFormatted: string;
    lastReceivedMsgAt: number;
    phoneTo: string;
    phoneFrom: string;
    status: string | null;
    startAt: string | null;
    endAt: string | null;
    duration: string | null;
    cost: number | null;
    price: number | null;
    active: number;
    currency: string | null;
    createdAt: number;
    updatedAt: number;
    createdAtDate?: string;
    createdAtTime?: string;
    sessionId: string
}

interface Venue {
    id: string;
    name: string | undefined;
    city: string | undefined;
}

interface Message {
    role: string;
    type: string;
    text: string | null;
    timestamp: string;
    createdAtFormatted: string;
}

interface Reservation {
    id: string;
    venueId: string;
    sessionId: string;
    firstname: string;
    lastname: string;
    customerId: string | null;
    status: string;
    partySize: number;
    vip: number;
    duration: number;
    modifyReservationLink: string;
    notes: string;
    phone: string;
    email: string;
    date: string;
    timeSlot: string;
    timeSlotTimestamp: number;
    createdAt: number;
    updatedAt: number;
}


interface Customer {
    id: string;
    firstname: string;
    lastname: string;
    phone: string;
    phoneId: string;
}

interface Phone {
    phoneFrom: string;
    customer: Customer;
    phoneFromFormatted: string;
    lastIntent: string;
    lastCommunicationType: string;
    lastCommunicationAt: number;
    isActiveCall: boolean;
    unreadMsgs: number;
    venueId: string | undefined;
}

interface PhoneListProps {
    phones: Phone[];
    sessions: Session[];
    selectedPhone: Phone;
    handlePhoneClick: (index: number, phone: Phone) => void;
}

const PhoneList: React.FC<PhoneListProps> = ({
    phones,
    sessions,
    selectedPhone,
    handlePhoneClick,
}) => {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 20;

    const totalPages = Math.ceil(phones.length / itemsPerPage);

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    const formatDate = (timestamp: number) => {
        if (!timestamp || timestamp == 0) {
            return '';
        }

        try {
            const date = new Date(timestamp);

            if (isNaN(date.getTime())) {
                console.error('Invalid date from timestamp:', timestamp);
                return '';
            }

            // Format date components
            const month = (date.getMonth() + 1).toString().padStart(2, '0');
            const day = date.getDate().toString().padStart(2, '0');
            const year = date.getFullYear();
            const dateStr = `${month}/${day}/${year}`;

            // Format time components
            let hours = date.getHours();
            const minutes = date.getMinutes().toString().padStart(2, '0');
            const ampm = hours >= 12 ? 'PM' : 'AM';
            hours = hours % 12 || 12;
            const timeStr = `${hours}:${minutes} ${ampm}`;

            // Combine with double spaces
            return dateStr + "   •   " + timeStr;
        } catch (error) {
            console.error('Error formatting date:', error);
            return '';
        }
    };


    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentPhones = phones.slice(startIndex, startIndex + itemsPerPage);

    return (
        <div>
            <div
                className="content"
                style={{
                    maxHeight: window.innerWidth < 768 ? '200px' : "700px",
                    overflowY: "auto",
                }}
            >
                <div className="flex flex-col shadow-xl rounded-md contentScroll">
                    {currentPhones.length > 0 ? (
                        currentPhones.map((phone: Phone, index: number) => (
                            <div
                                className="pl-4 pr-4 pb-3 pt-3 border-b border-[#7E7E7E] cursor-pointer"
                                style={{
                                    backgroundColor:
                                        phone.phoneFrom === selectedPhone?.phoneFrom
                                            ? "var(--dynamic-bg-color)"
                                            : "transparent",
                                }}
                                key={index}
                                onClick={() => handlePhoneClick(index, phone)}
                            >
                                <div className="flex gap-2 items-center">
                                    <div
                                        className={`rounded-md p-2 ${phone.phoneFrom === selectedPhone?.phoneFrom
                                                ? "bg-white dark:bg-white"
                                                : "dark:bg-[#CBE3D6]"
                                            }`}
                                    >
                                        <Image
                                            src={phone.lastCommunicationType === "phoneCall" ? phoneCall : sms}
                                            alt={sms}
                                        />
                                    </div>
                                    <div className="flex flex-col">
                                        <div className="text-[#2B3E50] flex gap-1">
                                            <span
                                                className={`font-p-small ${phone.phoneFrom === selectedPhone?.phoneFrom
                                                        ? "text-[#2B3E50] dark:text-[#2B3E50]"
                                                        : "text-color"
                                                    }`}
                                            >
                                                {phone.customer
                                                    ? phone.customer.firstname + " " + phone.customer.lastname
                                                    : "No Name"}
                                            </span>
                                            <span
                                                className={`font-p-small ${phone.phoneFrom === selectedPhone?.phoneFrom
                                                        ? "text-[#2B3E50] dark:text-[#2B3E50]"
                                                        : "text-color"
                                                    }`}
                                            >
                                                •
                                            </span>
                                            <span
                                                className={`font-p-small ${phone.phoneFrom === selectedPhone?.phoneFrom
                                                        ? "text-[#2B3E50] dark:text-[#2B3E50]"
                                                        : "text-color"
                                                    }`}
                                            >
                                                {phone.phoneFromFormatted || "No Phone #"}
                                            </span>
                                            {selectedPhone?.phoneFrom !== phone.phoneFrom &&
                                                phone.isActiveCall && (
                                                    <span className="object-contain font-p-small flex justify-center bg-[#00FF00] w-[5px] h-[5px] inline-block rounded-full ml-2" />
                                                )}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-3 items-center mt-2">
                                    <div className="flex flex-row">
                                        <span
                                            className={`font-p-small font-[600] ${phone.phoneFrom === selectedPhone?.phoneFrom
                                                    ? "text-[#2B3E50] dark:text-[#2B3E50]"
                                                    : "text-color"
                                                }`}
                                        >
                                            {sessions[0]?.venue?.name + ", " + sessions[0]?.venue?.city}
                                        </span>
                                        <span
                                            className={`font-p-small gap-1 pl-8 flex ${phone.phoneFrom === selectedPhone?.phoneFrom
                                                    ? "text-[#2B3E50] dark:text-[#2B3E50]"
                                                    : "text-color"
                                                }`}
                                        >
                                            {selectedPhone?.phoneFrom !== phone.phoneFrom &&
                                                phone.unreadMsgs > 0
                                                ? `${phone.unreadMsgs} new messages`
                                                : formatDate(phone.lastCommunicationAt)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="flex gap-2 items-center">
                            <span className="text-[14px] text-color font-p-small text-[#2B3E50] font-bold">
                                No Recent Interactions
                            </span>
                        </div>
                    )}
                </div>
            </div>

            {/* Pagination */}
            {totalPages > 0 && (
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
            )}
        </div>
    );
};

export default PhoneList;
