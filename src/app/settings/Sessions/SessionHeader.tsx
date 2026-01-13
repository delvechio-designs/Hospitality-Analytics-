import SpinnerMin from "@/components/spinner/spinner-min";
import React, { useEffect, useState } from "react";

interface Booking {
    id: string;
    venueId: string;
    sessionId: string;
    firstname: string;
    lastname: string;
    date: string;
    timeSlot: string;
    partySize: number;
}

const getAmericanSpokenTime = (timeStr: string): string => {
    const [hours, minutes] = timeStr.split(":").map(Number);
    let period = "AM";
    let hour = hours;

    if (hours === 0) {
        hour = 12;
    } else if (hours >= 12) {
        period = "PM";
        if (hours > 12) {
            hour = hours - 12;
        }
    }

    return minutes === 0 ? `${hour} ${period}` : `${hour} ${minutes} ${period}`;
};

const getAmericanSpokenDate = (dateStr: string): string => {
    const dateObj = new Date(dateStr);
    const today = new Date();
    const dayDifference = (dateObj.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);

    const weekday = dateObj.toLocaleDateString("en-US", { weekday: "long" });
    const day = dateObj.getDate();
    const month = dateObj.toLocaleDateString("en-US", { month: "long" });

    const getDaySuffix = (day: number): string => {
        if ([1, 21, 31].includes(day)) return "st";
        if ([2, 22].includes(day)) return "nd";
        if ([3, 23].includes(day)) return "rd";
        return "th";
    };

    if (dayDifference <= 3 && dayDifference >= 0) {
        return weekday;
    }

    if (dateObj.getMonth() === today.getMonth()) {
        return `${weekday} the ${day}${getDaySuffix(day)}`;
    }

    return `${month} ${day}${getDaySuffix(day)}`;
};

const getNextBooking = (bookings: Booking[], customerName: string): Booking | null => {
    const futureBookings = bookings.filter(b => 
        new Date(b.date) >= new Date() &&
        `${b.firstname} ${b.lastname}` === customerName
    );
    futureBookings.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    if (futureBookings.length === 0) return null;

    return futureBookings[0];
};

interface SessionHeaderComponentProps {
    bookings: Booking[];
    selectedPhone: { customer?: { firstname: string; lastname: string }; phoneFromFormatted?: string };
    sessionsRefreshing: boolean;
    sessionRefreshVisible: boolean;
    sessionsRefreshingMsg: string;
    isHeartbeat: boolean;
}

const SessionHeaderComponent: React.FC<SessionHeaderComponentProps> = ({ 
    bookings, 
    selectedPhone, 
    sessionsRefreshing, 
    sessionRefreshVisible, 
    sessionsRefreshingMsg, 
    isHeartbeat 
}) => {
    const [nextBooking, setNextBooking] = useState<Booking | null>(null);

    useEffect(() => {
        if (selectedPhone.customer) {
            setNextBooking(getNextBooking(bookings, `${selectedPhone.customer.firstname} ${selectedPhone.customer.lastname}`));
        }
    }, [bookings, selectedPhone]);

    return (
        <div className="flex flex-col gap-1">
            <div className="flex flex-row flex-wrap items-center gap-2">
                <span className="text-[14px] text-[#3D475C] font-semibold truncate">
                    {selectedPhone.customer
                        ? `${selectedPhone.customer.firstname} ${selectedPhone.customer.lastname}`
                        : 'No Name'}
                </span>
                <span className="text-[14px] text-[#3D475C] font-semibold">•</span>
                <span className="text-[14px] text-[#3D475C] font-semibold truncate">
                    {selectedPhone.phoneFromFormatted || 'No Phone #'}
                </span>
                {nextBooking && (
                    <span className="text-[14px] text-[#3D475C] font-semibold truncate">
                        • Next Reservation: {getAmericanSpokenDate(nextBooking.date)} at {getAmericanSpokenTime(nextBooking.timeSlot)} {nextBooking.partySize} Guests
                    </span>
                )}
            </div>
            {sessionsRefreshing && (
                <div className="text-[12px] flex items-center gap-1">
                    <SpinnerMin />
                </div>
            )}
            {sessionRefreshVisible && (
                <div
                    className={`text-[12px] text-green-600 transition-opacity duration-1000 ${
                        sessionRefreshVisible ? 'opacity-100' : 'opacity-0'
                    } ${isHeartbeat ? 'heartbeat' : ''}`}
                >
                    {sessionsRefreshingMsg}
                </div>
            )}
        </div>
    );
};

export default SessionHeaderComponent;
