'use client'

import Spinner from '../../../components/spinner/spinner';
import SpinnerMin from '../../../components/spinner/spinner-min';
import { SetStateAction, useEffect, useRef, useState } from "react";
import Image from "next/image";
import moreRed from '../../../assets/sessionMessageRed_no_bg.svg';
import calendar_tick from '../../../assets/calendar-tick.svg';
import phoneCall from '../../../assets/callReceived.svg';
import sms from '../../../assets/sms.svg';
import moreGreen from '../../../assets/sessionMessageGreenWithoutBG.svg';
import moreYellow from '../../../assets/sessionMoreYellow.svg';
import callGreen from '../../../assets/sessionCallGreen.svg';
import messageGreen from '../../../assets/sessionMessageGreen.svg';
import messageYellow from '../../../assets/sessionMessageYellow.svg';
import reservation from '../../../assets/recentReservationWithoutBG.svg';
import failedCall from '../../../assets/Exclamation _Icon_UIA.svg';
import information from '../../../assets/Question_Mark_Icon_UIA.svg';
import champagne from '../../../assets/champagne.svg';
import order from '../../../assets/order.svg';
import deliveries from '../../../assets/delivery.svg';
import { ApexOptions } from 'apexcharts';
import dynamic from 'next/dynamic';
const DynamicReactApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });
const rated_svg = 'https://cdn.builder.io/api/v1/image/assets%2F30d4beefa4e34f04b1c767f4598e057f%2F6f37b0238f2048c8b6aa997e320d166e';
const unrated_svg = 'https://cdn.builder.io/api/v1/image/assets%2F30d4beefa4e34f04b1c767f4598e057f%2Fb3ecd7d0314d45718c5da7f2a1406718';
const dark_rated_svg = 'https://cdn.builder.io/api/v1/image/assets%2F30d4beefa4e34f04b1c767f4598e057f%2Fc1ae49560ec5431aadbf2fe6255511b6';
const dark_unrated_svg = 'https://cdn.builder.io/api/v1/image/assets%2F30d4beefa4e34f04b1c767f4598e057f%2Ff0183e4b0d974e2e9f40b59af4195f5c';
import axiosInterceptor from '@/interceptors/axiosInterceptor';
import { log } from 'console';
import './Sessions.css';
import { useRouter, useSearchParams } from "next/navigation";
import { io, Socket } from 'socket.io-client';
import Messages from './Messages';
import '../../globals.css';
import '../../theme.scss';
import '../../custom_theme.scss';
import SessionRating from './SessionRatings';
import PhoneList from './phoneList';

interface SupportTicket {
    closed: number;
    code: string;
    createdAt: number;
    description: string;
    email: string;
    issueType: string;
    name: string;
    phoneNumber: string;
    priorityLevel: string;
    title: string;
    sessionId: string;
    accountId: string;
    id: string;
    venueId: string;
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

interface CallData {
    id: string;
    customerId: string | null;
    channel: string;
    channelId: string | null;
    lkRoomId: string;
    lkRoom: string;
    phoneFrom: string;
    phoneTo: string;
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
}

interface SessionRating {
    rate: number;
    feedback: string;
    issues: string[];
}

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


export default function Page() {

    const router = useRouter();
    const session_data_key = 'session_data_';
    const supporttickets_data_key = 'supporttickets_data';
    const bookings_data_key = 'bookings_data_';
    const phones_data_key = 'phones_data';
    const selected_phone_key = 'selected_phone';
    //const selected_session_index_key = 'selected_session_index_key';
    const [sessions, setSessions] = useState<Session[]>([])
    //const [recentSessionsAll, setSessionsAll] = useState<Session[]>([])
    //const recentInteractionsName = ['All', 'Reservations', 'Events', 'Other'];
    const [loading, setLoading] = useState(false);
    const [phonesRefreshing, setPhonesRefreshing] = useState(false);
    const [phonesRefreshMsg, setPhonesRefreshMsg] = useState('Refreshing');
    const [sessionsRefreshing, setSessionsRefreshing] = useState(false);
    const [sessionsRefreshingMsg, setSessionsRefreshingMsg] = useState('Refreshing');
    const [sessionRefreshVisible, setSessionRefreshVisible] = useState(false);
    const [bookingsRefreshing, setBookingsRefreshing] = useState(false);
    const [bookingsRefreshingMsg, setBookingsRefreshingMsg] = useState('Refreshing');
    const [bookingsRefreshVisible, setBookingsRefreshVisible] = useState(false);
    const [isHeartbeat, setIsHeartbeat] = useState(true);
    const [phoesRefreshVisible, setPhoesRefreshVisible] = useState(false);
    const [isMsgsLoading, setIsMsgsLoading] = useState(false);
    const [bookingsLoading, setBookingsLoading] = useState(false);
    //const [isSupportTicketsLoading, setSupportTicketsLoading] = useState(false);
    const [supportTickets, setSupportTickets] = useState<SupportTicket[]>([]);
    const [checkedIssues, setCheckedIssues] = useState<string[]>([]);
    const [ratingInProgress, setRatingInProgress] = useState<string>('');
    const [phones, setPhones] = useState<Phone[]>([])
    const [selectedPhone, setSelectedPhone] = useState<Phone>();
    const [sessionRatings, setSessionRatings] = useState<SessionRating>({ rate: 0, issues: [], feedback: '' });
    // Dropdown
    const [selectedLocation, setSelectedLocation] = useState<string | undefined>();
    const [venues, setVenues] = useState<Venue[]>([{ id: '', name: 'All', city: '' }]);
    const [isOpenDropDown, setIsOpenDropDown] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const [reservationsDetails, setReservationsDetails] = useState<Reservation[]>([]);
    const [expandedConcept, setExpandedConcept] = useState(null);
    const [expandedSession, setExpandedSession] = useState(0);
    const [sessionToViewRatings, setSessionToViewRatings] = useState<string | null>(null);
    const [subscribedSessions, setSubscribedSessions] = useState<string[]>([]);
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [currentPage, setCurrentPage] = useState(1);
    const [isSessionRatingVisible, setIsSessionRatingVisible] = useState(false);
    const ratingSectionRef = useRef<HTMLDivElement | null>(null);
    useEffect(() => {
        setSessionToViewRatings(null); // Reset ratings view when page changes
    }, [currentPage]);

    const toggleSessionRating = (sessionId: string) => {
        if (sessionToViewRatings === sessionId) {
            // Toggle visibility for the same session
            setIsSessionRatingVisible((prev) => !prev);
        } else {
            // Switch to a different session and ensure visibility is true
            setIsSessionRatingVisible(true);
            setSessionToViewRatings(sessionId);
        }
    };


    const sessionsPerPage = 5;

    // Calculate total pages
    const totalPages = Math.ceil(sessions.length / sessionsPerPage);

    // Get current sessions for the page
    const paginatedSessions = sessions.slice(
        (currentPage - 1) * sessionsPerPage,
        currentPage * sessionsPerPage
    );

    const handlePageChange = (pageNumber: SetStateAction<number>) => {
        setCurrentPage(pageNumber);
    };

    const filteredPhones = phones.filter((phone) => {
        return (
            phone.customer?.firstname?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            phone.customer?.lastname?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            phone.phoneFrom?.toLowerCase().includes(searchTerm)
        );
    });

    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(event.target.value);
    };

    let be = localStorage.getItem('be');
    if (!be) {
        be = 'https://sandbox.meetjinni.com/'
    }

    const socket: Socket = io(be, {
        transports: ["websocket"],
        auth: {
            authorization: localStorage.getItem('token'),
            betoken: localStorage.getItem('beToken')
        },
        extraHeaders: {
        }
    });

    const getDynamicBgColor = (isDarkMode: boolean) => {
        return isDarkMode ? '#000000' : '#B5D7D1';
    };

    const initSessionRatingPayload = (session: Session | undefined) => {
        const ratings: SessionRating = { rate: 0, issues: [], feedback: '' }
        if (session?.rate) {
            ratings.rate = session.rate;
            ratings.feedback = session.feedback;
            ratings.issues = session.issues;
            setCheckedIssues(session.issues)
        }

        setSessionRatings(ratings);
    }

    const handleCheckboxChange = (event: any) => {
        const { checked, nextSibling } = event.target;
        const label = nextSibling.innerText;

        if (checked) {
            // Add the label to the checkedIssues array
            setCheckedIssues((prev) => [...prev, label]);
        } else {
            // Remove the label from the checkedIssues array
            setCheckedIssues((prev) => prev.filter((issue) => issue !== label));
        }

        setSessionRatings((prevState) => ({
            ...prevState, // Spread the previous state
            issues: checkedIssues // Update the rate property
        }));
    };

    const setRatings = (session: Session, rating: number) => {
        // Update the local state
        const updatedSessions = sessions.map(s =>
            s.id === session.id ? { ...s, rate: rating, isRated: true } : s
        );
        setSessions(updatedSessions);
        submitRatings(session, rating);
    }
    async function submitRatings(session: Session, rating: number) {
        setRatingInProgress(session.id);
        sessionRatings.issues = checkedIssues;
        try {
            await axiosInterceptor.post(
                `accounts/${localStorage.getItem("accountId")}/sessions/${session.id}/rate`,
                {
                    rate: rating,
                    feedback: '',
                    issues: []
                }
            );
            setRatingInProgress('');
            setIsSessionRatingVisible(false)
        } catch (error) {
            setRatingInProgress('');
        }
    }
    const handleFeedbackChange = (event: any) => {
        setSessionRatings((prevState) => ({
            ...prevState, // Spread the previous state
            feedback: event.target.value // Update the rate property
        }));
    };

    const getSessionIcon = (intent: string) => {
        if (intent) {
            if (intent.toLowerCase() === 'reservations') {
                return reservation;
            }
            if (intent.toLowerCase().includes('party')) {
                return champagne;
            }
            if (intent.toLowerCase().includes('order')) {
                return order;
            }
            if (intent.toLowerCase().includes('deliveries')) {
                return deliveries;
            }
            if (intent.toLowerCase().includes('event')) {
                return calendar_tick;
            }
            if (intent.toLowerCase().includes('issue')) {
                return moreRed;
            }
            if (intent.toLowerCase().includes('failed') ||
                intent.toLowerCase() === 'failedcall' ||
                intent.toLowerCase() === 'failed calls') {
                return failedCall;
            }
            if (intent.toLowerCase().includes('information')) {
                return information;
            }
            // Removed the empty string check that was causing the issue
            return intent.toLowerCase() === 'spam' ? moreRed : moreGreen
        } else {
            return moreGreen
        }
    }

    const formatDate1 = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric'
        });
    }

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

    function capitalizeFirstLetters(str: string) {
        if (!str) {
            return '.'
        }
        return str
            .split(' ') // Split the string by spaces to get each word
            .map(word => word.charAt(0).toUpperCase() + word.slice(1)) // Capitalize the first letter of each word
            .join(' '); // Join the array of words back into a single string
    }

    const handlePhoneClick = (index: any, phone: Phone) => {
        phone.unreadMsgs = 0;
        phone.isActiveCall = false;
        setSelectedPhone(phone);
        localStorage.setItem(selected_phone_key, JSON.stringify(phone));
        initializeSessions(phone);
        //getSupportTicketsForSessions(session.id);
        /* if (selectedItemIndex === index) {
            setShowDetails(!showDetails);
        } else {
            setSelectedItemIndex(index);
            setShowDetails(true);
         }*/
        //sendSessionUpdateMessage();
    };

    const toggleDropdownBilling = () => {
        setIsOpenDropDown(!isOpenDropDown);
    };

    const handleOptionClickDropDown = (value: any) => {
        setSelectedLocation(value.name);
        //loadSessions(value.id);
        setIsOpenDropDown(false);
    };
    function subscribeSessions() {
        socket.emit('subscribe', `sessions`);
        console.log(`subscribed topic 'sessions'`)
    }

    function unsubscribeSessions() {
        socket.emit('unsubscribe', `sessions`);
        console.log(`unsubscribed topic 'sessions'`)
    }

    function subscribeSession(sessionId: string) {
        socket.emit('subscribe', `sessions/${sessionId}`);
        if (!subscribedSessions.includes(sessionId)) {
            subscribedSessions.push(sessionId)
        }
        console.log(`subscribed topic 'sessions/${sessionId}'`)
    }

    socket.on('session', (data) => {
        if (data.type === 'newSession') {
            subscribeSession(data.session.id);
        } else if (data.type === 'updateSession') {
            handleUpdateSession(data);
        } else if (data.type === 'newSessionMessage') {
            handleNewMessage(data);
        }
        console.log('session => ' + JSON.stringify(data))
    });

    function handleUpdateSession(data: any) {
        const phoneCalls: PhoneCall[] = data.session.phoneCalls;
        if (phoneCalls && phoneCalls.length > 0) {
            const phoneCall = phoneCalls[0];
            /*const storedPhones = localStorage.getItem(phones_data_key);
            let phones: Phone[] = [];
            if (storedPhones) {
                phones = JSON.parse(storedPhones);
            }*/

            setPhones(prevPhones => {
                const existingIndex = prevPhones.findIndex(phone => phoneCall.phoneFrom === phone.phoneFrom);
                const updatedPhones = [...prevPhones]; // Create a copy of the current phones array
                if (existingIndex > -1) {
                    // If phone exists, bring it to the top by removing and re-adding it
                    const existingPhone = updatedPhones.splice(existingIndex, 1);
                    updatedPhones.unshift(existingPhone[0]); // Add it to the top

                } else {
                    // If phone does not exist, add it to the top
                    const phone: Phone = {
                        phoneFrom: phoneCall.phoneFrom,
                        customer: {
                            id: phoneCall.customerId ? phoneCall.customerId : '',
                            firstname: 'No',
                            lastname: 'Name',
                            phone: phoneCall.phoneFrom,
                            phoneId: ''
                        },
                        phoneFromFormatted: phoneCall.phoneFrom,
                        lastIntent: data.session.intent,
                        lastCommunicationType: data.session.type,
                        lastCommunicationAt: phoneCall.lastReceivedMsgAt,
                        isActiveCall: data.session.active == 1,
                        unreadMsgs: 0,
                        venueId: undefined
                    };
                    updatedPhones.unshift(phone);
                }
                const selectedPhoneStr = localStorage.getItem(selected_phone_key);
                if (selectedPhoneStr) {
                    const selectedPhone = JSON.parse(selectedPhoneStr);
                    if (selectedPhone?.phoneFrom == phoneCall.phoneFrom) {
                        refreshSessions(selectedPhone)
                    }
                }
                //localStorage.setItem(phones_data_key, JSON.stringify(updatedPhones));
                return updatedPhones;
            });

        }
    }

    function handleNewMessage(data: any) {
        const phoneCall: PhoneCall = data.sessionMessage.phoneCall;
        if (phoneCall) {
            /*const storedPhones = localStorage.getItem(phones_data_key);
            let phones: Phone[] = [];
            if (storedPhones) {
                phones = JSON.parse(storedPhones);
            }*/
            let selectedPhone: Phone;
            const selectedPhoneStr = localStorage.getItem(selected_phone_key);
            if (selectedPhoneStr) {
                selectedPhone = JSON.parse(selectedPhoneStr);
            }
            setPhones(prevPhones => {
                const existingIndex = prevPhones.findIndex(phone => phoneCall.phoneFrom === phone.phoneFrom);
                const updatedPhones = [...prevPhones]; // Create a copy of the current phones array
                if (existingIndex > -1) {
                    // If phone exists, bring it to the top by removing and re-adding it
                    const existingPhone = updatedPhones.splice(existingIndex, 1);
                    existingPhone[0].isActiveCall = true;
                    updatedPhones.unshift(existingPhone[0]); // Add it to the top
                    updatedPhones[0].lastCommunicationType = 'phoneCall';
                    //refreshSessions(existingPhone[0])
                } else {
                    // If phone does not exist, add it to the top
                    /*const phone: Phone = {
                        phoneFrom: phoneCall.phoneFrom,
                        customer: {
                            id: phoneCall.customerId ? phoneCall.customerId : '',
                            firstname: 'No',
                            lastname: 'Name',
                            phone: phoneCall.phoneFrom,
                            phoneId: ''
                        },
                        phoneFromFormatted: phoneCall.phoneFrom,
                        lastIntent: data.session.intent,
                        lastCommunicationType: data.session.type,
                        lastCommunicationAt: phoneCall.lastReceivedMsgAt,
                        isActiveCall: data.session.active == 1,
                        unreadMsgs: 0
                    };*/
                    refreshPhonesData();
                    //updatedPhones.unshift(phone);
                }
                //localStorage.setItem(phones_data_key, JSON.stringify(updatedPhones));
                const storedSessions = localStorage.getItem(session_data_key + phoneCall.customerId);
                if (selectedPhone?.phoneFrom == phoneCall.phoneFrom && storedSessions) {
                    const sessions: Session[] = JSON.parse(storedSessions);
                    const existingIndex = sessions.findIndex(session => session.id === phoneCall.sessionId);
                    if (existingIndex > -1 && data.sessionMessage) {
                        //const session = sessions[existingIndex];
                        const date = new Date(data.sessionMessage.createdAt);
                        const formattedDate = date.toLocaleString('en-US', {
                            month: 'numeric',
                            day: 'numeric',
                            year: 'numeric',
                            hour: 'numeric',
                            minute: 'numeric',
                            second: 'numeric',
                            hour12: true
                        });

                        sessions[existingIndex].messages.push({
                            role: data.sessionMessage.role,
                            type: data.sessionMessage.type,
                            text: data.sessionMessage.text,
                            timestamp: date.getMilliseconds().toString(),
                            createdAtFormatted: formattedDate
                        });
                        //console.log(sessions[existingIndex].messages);
                        localStorage.setItem(session_data_key + phoneCall.customerId, JSON.stringify(sessions));
                        setSessions(prevSessions => {
                            const updatedSessions = [...sessions];
                            updatedSessions[existingIndex] = sessions[existingIndex];
                            const existingSession = updatedSessions.splice(existingIndex, 1);
                            updatedSessions.unshift(existingSession[0]); // Add it to the top
                            return updatedSessions;
                        });
                    } else {
                        refreshSessions(updatedPhones[0]);
                    }
                } else if (selectedPhone?.phoneFrom == phoneCall.phoneFrom && !storedSessions) {
                    refreshSessions(updatedPhones[0]);
                } else if (selectedPhone?.phoneFrom != phoneCall.phoneFrom) {
                    let totalmsgs = updatedPhones[0].unreadMsgs ? updatedPhones[0].unreadMsgs : 0;
                    totalmsgs = totalmsgs + 1;
                    updatedPhones[0].unreadMsgs = totalmsgs;
                }
                return updatedPhones;
            });
        }
    }

    function unsubscribeAllSessions() {
        subscribedSessions.forEach(session => {
            socket.emit('unsubscribe', `sessions/${session}`);
        });
    }

    async function refreshSessions(phone: Phone | undefined) {
        //setIsMsgsLoading(true);
        //setBookingsLoading(true);
        const storedSessions = localStorage.getItem(session_data_key + phone?.customer?.id);
        setSessionsRefreshing(true);
        setIsHeartbeat(true);
        setSessionRefreshVisible(true);
        if (storedSessions) {
            setSessionsRefreshingMsg('Refreshing');
        } else {
            setSessionsRefreshingMsg('Loading');
            setIsMsgsLoading(true);
        }
        const sessions_res = await axiosInterceptor(`accounts/${localStorage.getItem("accountId")}/phones/` + phone?.phoneFrom);
        setIsMsgsLoading(false);
        if (sessions_res && sessions_res.data && sessions_res.data.length > 0) {
            const updatedSessions = sessions_res.data.map((session: { rate: number; }) => ({
                ...session,
                isRated: session.rate > 0, // Initialize isRated flag based on the rate
            }));
            setSessions(updatedSessions);
            if (phone?.customer) {

                if (storedSessions) {
                    const sessions = JSON.parse(storedSessions);
                    if (sessions.length == updatedSessions.length) {
                        setSessionsRefreshingMsg('Everything is up to date');
                    } else {
                        setSessionsRefreshingMsg(`${updatedSessions.length - sessions.length} new sessions found`);
                    }
                } else {
                    setSessionsRefreshingMsg(`Loading Complete, ${updatedSessions.length} sessions found`);
                }
                localStorage.setItem(session_data_key + phone.customer.id, JSON.stringify(updatedSessions));
            } else {
                setSessionsRefreshingMsg(`Loading Complete, ${updatedSessions.length} sessions found`);
            }
            //const selected_session_index = localStorage.getItem(selected_session_index_key);
            //if(!selected_session_index) {
            setExpandedSession(0)
            //}
            setSessionsRefreshing(false);
            const fadeOutTimer = setTimeout(() => {
                setSessionRefreshVisible(false);
                initializeBookings(phone, sessions_res.data);
            }, 1000);
            setIsHeartbeat(false);
            //setReservationsDetails(session.reservations ? session.reservations : []);
            //getSupportTicketsForSessions(sessions_res.data.sessions[0].id)
            return () => {
                clearTimeout(fadeOutTimer);
            };
        } else {
            setSessionsRefreshingMsg('Loading Complete, No sessions found');
            setSessions([]);
            setSupportTickets([]);
            setReservationsDetails([]);
            //setBookingsLoading(false);
            setSessionsRefreshing(false);
            const fadeOutTimer = setTimeout(() => {
                setSessionRefreshVisible(false);
                //initializeBookings(phone, sessions_res.data);
            }, 1000);
            setIsHeartbeat(false);
            return () => {
                clearTimeout(fadeOutTimer);
            };
        }
        //setIsMsgsLoading(false);
    }

    async function refreshBookings(phone: Phone | undefined, sessions: Session[]) {
        //setBookingsLoading(true)
        setBookingsRefreshing(true);
        setIsHeartbeat(true);
        setBookingsRefreshVisible(true);
        const storedBookings = localStorage.getItem(bookings_data_key + phone?.customer?.id);
        if (storedBookings) {
            setBookingsRefreshingMsg('Refreshing');
        } else {
            setBookingsRefreshingMsg('Loading');
            setBookingsLoading(true);
        }
        const sessions_ids: string[] = [];
        sessions.forEach(session => {
            sessions_ids.push(session.id);
        });
        const reservation_data = await axiosInterceptor.post(
            `accounts/${localStorage.getItem("accountId")}/sessions/reservations/all`,
            sessions_ids
        );
        if (phone?.customer) {
            if (storedBookings) {
                const bookings = JSON.parse(storedBookings);
                if (bookings.length == reservation_data.data.length) {
                    setBookingsRefreshingMsg('Everything upto date');
                } else {
                    setBookingsRefreshingMsg(`${reservation_data.data.length - bookings.length} new Bookings found`);
                }
            }
            localStorage.setItem(bookings_data_key + phone.customer.id, JSON.stringify(reservation_data.data));
        }
        setReservationsDetails(reservation_data.data);
        if (reservation_data.data.length == 0) {
            setBookingsRefreshingMsg('Loading Complete, No Bookings found');
            setBookingsLoading(false);
        } else {
            setBookingsRefreshingMsg(`Loading Complete, ${reservation_data.data.length} Bookings found`);
            setBookingsLoading(false);
        }
        //setBookingsLoading(false)
        setBookingsRefreshing(false);
        const fadeOutTimer = setTimeout(() => {
            setBookingsRefreshVisible(false);
        }, 1000);
        setIsHeartbeat(false);
        return () => {
            setBookingsLoading(false);
            clearTimeout(fadeOutTimer);
        };
    }

    const initializeBookings = (phone: Phone | undefined, sessions: Session[]) => {
        const storedBookings = localStorage.getItem(bookings_data_key);
        if (storedBookings) {
            setReservationsDetails(JSON.parse(storedBookings));
        }
        refreshBookings(phone, sessions);
    };

    async function refreshPhonesData() {
        //setLoading(true);
        setPhonesRefreshing(true);
        setPhoesRefreshVisible(true);
        const storedPhones = localStorage.getItem(phones_data_key);
        if (storedPhones) {
            setPhonesRefreshMsg('Refreshing');
        } else {
            setPhonesRefreshMsg('Loading');
        }
        const phones_res = await axiosInterceptor(`accounts/${localStorage.getItem("accountId")}/phones`);
        if (phones_res && phones_res.data && phones_res.data.length > 0) {
            setPhones(phones_res.data);
            if (storedPhones) {
                const phones = JSON.parse(storedPhones);
                if (phones.length == phones_res.data.length) {
                    setPhonesRefreshMsg('Everything is up to date');
                } else {
                    setPhonesRefreshMsg(`${phones_res.data.length - phones.length} new interactions found`);
                }
            } else {
                setPhonesRefreshMsg('Loading Complete');
            }
            localStorage.setItem(phones_data_key, JSON.stringify(phones_res.data));
            const phone = phones_res.data[0];
            const storedSelectedPhone = localStorage.getItem(selected_phone_key);
            if (!storedSelectedPhone) {
                setSelectedPhone(phone)
                localStorage.setItem(selected_phone_key, JSON.stringify(phone))
            } else {
                setSelectedPhone(JSON.parse(storedSelectedPhone))
            }
            /*phones_res.data.forEach((phone: Phone) => {
                subscribePhoneSessions(phone.phoneFrom)
            });*/
        }
        setPhonesRefreshing(false);
        const fadeOutTimer = setTimeout(() => {
            setPhoesRefreshVisible(false);
            const storedSelectedPhone = localStorage.getItem(selected_phone_key);
            if (storedSelectedPhone) {
                initializeSessions(JSON.parse(storedSelectedPhone));
            }
        }, 1000);
        setIsHeartbeat(false);
        return () => {
            clearTimeout(fadeOutTimer);
        };
    }

    async function getSupportTickets() {
        const support_ticket_res = await axiosInterceptor(`accounts/${localStorage.getItem("accountId")}/supportTickets`);
        setSupportTickets(support_ticket_res.data.supportTickets);
        localStorage.setItem(supporttickets_data_key, JSON.stringify(support_ticket_res.data.supportTickets));
    }

    async function getSupportTicketsForSessions(sessionId: string) {
        /*setSupportTicketsLoading(true);
        const support_ticket_res = await axiosInterceptor(`accounts/01J240M64245PNY1YZPTYCM0SV/sessions/${sessionId}/supportTickets`);
        setSupportTickets(support_ticket_res.data);*/
        //setSupportTicketsLoading(false);
    }

    const truncateText = (text: string | null = "", maxLength = 36) => {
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

    const getIsReservation = (booking: Reservation) => {
        // Combine the date and timeSlot into a single Date object
        const bookingDateTime = new Date(`${booking.date}T${booking.timeSlot}`);

        // Get the current date and time
        const currentDateTime = new Date();

        // Compare the booking time with the current time
        if (bookingDateTime > currentDateTime) {
            return " - Reservation";
        }

        return "";
    }

    const getName = (booking: Reservation) => {
        // Construct the full name from the booking object
        const phones_filtered = phones.filter(item => item.phoneFrom === booking.phone);
        const bookingName = `${booking.firstname} ${booking.lastname}`.trim();
        if (!phones_filtered || phones_filtered.length == 0) {
            return bookingName;
        }
        let customer_name = '';
        const customer: Customer = phones_filtered[0].customer;
        if (customer) {
            customer_name = `${customer.firstname} ${customer.lastname}`.trim();
        }
        // Compare the session name with the booking name
        if (bookingName !== customer_name) {
            return bookingName;
        }

        return ""; // Return an empty string if the names match
    };


    const getVenueName = (venueId: any) => {
        const venue = venues.filter(item => item.id === venueId);
        if (venue && venue.length > 0) {
            return venue[0].name;
        }
        return venueId + " Not Found";
    }

    const getSummary = (sessionId: any) => {
        const session = sessions.filter(item => item.id === sessionId);
        if (session && session.length > 0) {
            return session[0].summary;
        }
        return ''
    }

    const getSupportTicketId = (sessionId: any) => {
        const filtered_data = supportTickets.filter(item => item.sessionId === sessionId);
        if (filtered_data && filtered_data.length > 0) {
            return filtered_data[0].id;
        }
        return "";
    }

    const initializeSessions = (phone: Phone | undefined) => {
        if (phone?.customer) {
            const storedSessions = localStorage.getItem(session_data_key + phone.customer.id);
            if (storedSessions) {
                setSessions(JSON.parse(storedSessions));
            }
        }
        refreshSessions(phone);
    };

    const initializePhones = () => {
        const storedPhones = localStorage.getItem(phones_data_key);
        if (storedPhones) {
            setPhones(JSON.parse(storedPhones));
            const storedSelectedPhone = localStorage.getItem(selected_phone_key);
            if (storedSelectedPhone) {
                const phone: Phone = JSON.parse(storedSelectedPhone);
                setSelectedPhone(phone);
                if (phone.customer) {
                    const storedSessions = localStorage.getItem(session_data_key + phone.customer.id);
                    if (storedSessions) {
                        setSessions(JSON.parse(storedSessions));
                    }
                }
            } else {
                const phone: Phone = phones[0];
                setSelectedPhone(phone);
                localStorage.setItem(selected_phone_key, JSON.stringify(phone));
                if (phone.customer) {
                    const storedSessions = localStorage.getItem(session_data_key + phone.customer.id);
                    if (storedSessions) {
                        setSessions(JSON.parse(storedSessions));
                    }
                }
            }
        }
        refreshPhonesData();
    };

    const initializeSupportTickets = () => {
        const storedSupportTickets = localStorage.getItem(supporttickets_data_key);
        if (storedSupportTickets) {
            setSupportTickets(JSON.parse(storedSupportTickets));
        }
        getSupportTickets();
    };

    async function initialize() {
        initializeSupportTickets();
        setNewTextSessionValue('')
        setRatingInProgress('');
        setExpandedSession(0);
        setCheckedIssues([]);
        initializePhones();
        setSelectedLocation('All Locations');
        const venues_res = await axiosInterceptor(`accounts/${localStorage.getItem("accountId")}/venues?All=true`);
        setVenues(venues_res.data)
    }

    useEffect(() => {
        initialize();
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpenDropDown(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);

        function logMessage(msg: any) {
            console.log(msg)
        }

        socket.on('connect', () => {
            logMessage("socket connected")
            //subscribeActiveCalls();
            subscribeSessions();
        })

        socket.on('disconnect', () => {
            socket.off('connect');
            socket.off('disconnect');
            //socket.off('activePhoneCalls');
            unsubscribeSessions();
            unsubscribeAllSessions();
            //unsubscribeActiveCalls();
            //unsubscribePhoneSessions();
            logMessage("socket disconnected")
        })

        /*socket.on('activePhoneCalls', (data: any) => {
            const activePhoneCalls = data.activePhoneCalls.map((call: CallData) => ({
                phoneFrom: call.phoneFrom,
                customer: {
                    id: call.customerId
                },
                phoneFromFormatted: call.phoneFrom,
                lastIntent: '',
                lastCommunicationType: '',
                lastCommunicationAt: call.createdAt,
                isActiveCall: true
            }));
            logMessage('activePhoneCalls');
            console.log(activePhoneCalls);
            setPhones(prevPhones => {
                const updatedPhones = [...prevPhones]; // Create a copy of the current phones array
        
                activePhoneCalls.forEach((activeCall: Phone) => {
                    const existingIndex = updatedPhones.findIndex(phone => phone.phoneFrom === activeCall.phoneFrom);
        
                    if (existingIndex > -1) {
                        // If phone exists, bring it to the top by removing and re-adding it
                        const [existingPhone] = updatedPhones.splice(existingIndex, 1);
                        updatedPhones.unshift(existingPhone); // Add it to the top
                    } else {
                        // If phone does not exist, add it to the top
                        updatedPhones.unshift(activeCall);
                    }
                });
        
                return updatedPhones; // Return the updated list
            });
            setTimeout(() => {
                refreshSessions(activePhoneCalls[0]);
            }, 3000);
            
        });*/

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            socket.off('connect');
            socket.off('disconnect');
            //unsubscribeSessions();
            //unsubscribeAllSessions();
        };
    }, []);



    const handleDropdownClick = (index: any) => {
        if (expandedConcept === index) {
            setExpandedConcept(null);
        } else {
            setExpandedConcept(index);
        }
    };

    const handleSessionDropdownClick = (session: Session | undefined, index: any) => {
        if (expandedSession === index) {
            setExpandedSession(-1);
        } else {
            setExpandedSession(index);
        }
        //localStorage.setItem(selected_session_index_key, index);
        //setIsSessionRatingVisible(false);
        initSessionRatingPayload(session);
    };

    const [isstartTextSession, setstartTextSession] = useState(false);
    const [newTextSessionValue, setNewTextSessionValue] = useState('');
    const [newTextMessage, setNewTextMessage] = useState('');

    const startTextSession = () => {
        setstartTextSession(true)
    }
    const concepts = [
        {
            "name": "Toca Madera",
            "brandInformation": "Toca Madera is a modern Mexican steakhouse...",
            "primaryLanguage": "English",
            "links": {
                "billing": "Link to Billing System",
                "voices": "Link to Brand Voice Guidelines",
                "personalities": "Link to Key Personalities"
            }
        },
        {
            "name": "Casa Madera",
            "brandInformation": "Casa Madera offers a coastal Mexican dining experience...",
            "primaryLanguage": "English",
            "links": {
                "billing": "Link to Billing System",
                "voices": "Link to Brand Voice Guidelines",
                "personalities": "Link to Key Personalities"
            }
        },
        {
            "name": "Sparrow Italia",
            "brandInformation": "Sparrow Italia is an upscale Italian restaurant...",
            "primaryLanguage": "English",
            "links": {
                "billing": "Link to Billing System",
                "voices": "Link to Brand Voice Guidelines",
                "personalities": "Link to Key Personalities"
            }
        },
        {
            "name": "Meduza Mediterrania",
            "brandInformation": "Meduza Mediterrania brings the vibrant flavors...",
            "primaryLanguage": "English",
            "links": {
                "billing": "Link to Billing System",
                "voices": "Link to Brand Voice Guidelines",
                "personalities": "Link to Key Personalities"
            }
        }
    ];

    const sendNewtextMessage = (session: Session) => {
        if (!newTextMessage || newTextMessage.trim() == '') {
            return;
        }
        //const session = sessions.filter(item => item.id === sessionId)[0];
        const date = new Date();
        const formattedDate = date.toLocaleString('en-US', {
            month: 'numeric',
            day: 'numeric',
            year: 'numeric',
            hour: 'numeric',
            minute: 'numeric',
            second: 'numeric',
            hour12: true
        });
        session.messages.push({
            role: 'host',
            type: 'text',
            text: newTextMessage,
            timestamp: date.getMilliseconds().toString(),
            createdAtFormatted: formattedDate
        })
        setNewTextMessage('')
    }

    const startNewTextSession = () => {
        setstartTextSession(false);
        const date = new Date();
        const formattedDate = date.toLocaleString('en-US', {
            month: 'numeric',
            day: 'numeric',
            year: 'numeric',
            hour: 'numeric',
            minute: 'numeric',
            second: 'numeric',
            hour12: true
        });
        const newSession: Session = {
            id: '' + date.getMilliseconds(),
            name: selectedPhone?.customer ? selectedPhone?.customer.firstname + ' ' + selectedPhone?.customer.lastname : 'No Name',
            isRated: false,
            lastMessage: {
                role: '',
                type: '',
                text: null,
                timestamp: '',
                createdAtFormatted: ''
            },
            status: 'active',
            escalated: 0,
            active: 1,
            feedback: '',
            intent: 'Information',
            issues: [],
            rate: 0,
            startAt: date.getMilliseconds(),
            endAt: 0,
            summary: 'Host started a new text session with customer',
            venueId: venues[1].id,
            phoneCalls: [],
            type: 'text',
            reservations: [],
            venue: { id: venues[1].id, name: venues[1].name?.split(',')[0], city: venues[1].name?.split(',')[1] },
            messages: [{
                role: 'host',
                type: 'text',
                text: newTextSessionValue,
                timestamp: (new Date()).getMilliseconds().toString(),
                createdAtFormatted: formattedDate
            }]
        };

        setSessions(prevSessions => [newSession, ...prevSessions]);
        setNewTextSessionValue('');
    }
    const [isDropdownOpen] = useState(false);

    const getIntentColor = (intent: string | null | undefined, isBackground: boolean = true): string => {
        if (!intent) return isBackground ? 'rgba(211, 47, 47, 0.2)' : '#969696'; // Default color

        const lowerIntent = intent.toLowerCase();

        const colorMap: { [key: string]: string } = {
            reservations: '#007B3E',
            party: '#007B3E',
            order: '#007B3E',
            deliveries: '#FBC02D',
            event: '#EF6C00',
            issue: '#D32F2F',
            default: '#969696',
            spam: '#D32F2F',
            failedcalls: '#D32F2F',
            '.': '#D32F2F',
            information: '#969696'
        };

        let color = colorMap.default;

        if (lowerIntent === 'reservations' || lowerIntent.includes('party') || lowerIntent.includes('order')) {
            color = colorMap.reservations;
        } else if (lowerIntent.includes('deliveries')) {
            color = colorMap.deliveries;
        } else if (lowerIntent.includes('event')) {
            color = colorMap.event;
        } else if (lowerIntent.includes('issue') || lowerIntent === 'spam' || lowerIntent === 'failed calls' || lowerIntent === '.' || lowerIntent === 'failedcall') {
            color = colorMap.issue;
        } else if (lowerIntent === 'information') {
            color = colorMap.information;
        } else {
            // This is the moreGreen case
            color = colorMap.issue; // Use red for background in all other cases
        }

        if (isBackground) {
            // Convert hex to RGB and add 20% opacity
            const r = parseInt(color.slice(1, 3), 16);
            const g = parseInt(color.slice(3, 5), 16);
            const b = parseInt(color.slice(5, 7), 16);
            return `rgba(${r}, ${g}, ${b}, 0.2)`;
        }

        return color;
    };

    return (
        <div className='pt-[35px] h-full mobile-dashboard desktop-padding-2' style={{ backgroundColor: 'var(--hot-main-color)', borderTopRightRadius: '50px' }}>
            <div className='text-color w-100'>
                <div className="flex justify-between ">
                    <div className="flex flex-col">
                        <span className="text-3xl font-bold font-family text-color">Sessions</span>
                        <div className="profile-color font-p-small">Noble33</div>
                    </div>
                    <div className="flex gap-4">
                        <div className="flex gap-2 items-center">
                            <span className="text-color font-p-small">Concept</span>
                            <img
                                loading="lazy"
                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/818be7f173f88348a1582162c2bd3502432d5dc948ac14504e501eb7e9ee57d5?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                className="shrink-0 w-3 aspect-square cursor-pointer"
                            />
                        </div>
                        <div className="flex gap-2 items-center" onClick={toggleDropdownBilling}>
                            <span className="text-color font-p-small">{selectedLocation ? selectedLocation : 'Locations Loading....'}</span>
                            <img
                                loading="lazy"
                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/818be7f173f88348a1582162c2bd3502432d5dc948ac14504e501eb7e9ee57d5?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                className="shrink-0 w-3 aspect-square cursor-pointer"
                            />
                        </div>
                    </div>
                </div>
                {isOpenDropDown && (
                    <div ref={dropdownRef} className="w-[200px] text-color font-p-small absolute mt-2 bg-[#F9FAFA]" style={{ top: '177px', right: '35px', textWrap: 'wrap' }}>
                        {venues?.map((item) =>
                            selectedLocation != item.name && (
                                <div
                                    key={item.id}
                                    className="pl-2 pr-2 pt-2 pb-2 cursor-pointer hover:bg-[#E1E4E8]"
                                    onClick={() => handleOptionClickDropDown(item)}
                                >
                                    <span className="text-color font-p-small">{item.name}</span>
                                </div>
                            ))}
                    </div>
                )}
                {/* Content */}
                <div className="flex md:flex-row flex-col w-100 gap-4 pt-6">
                    <div className="module-width shadow-xl rounded-md p-3 dark-card"
                        style={{
                            maxHeight: window.innerWidth < 768 ? '200px' : "900px",
                            overflowY: "auto",
                        }}>
                        {/* Search Box */}
                        <div className="flex gap-5 justify-between bg-gray-100 rounded bg-blend-normal w-100 px-2">
                            <div className="flex gap-3 my-auto text-xs text-slate-700 items-center">
                                <img
                                    loading="lazy"
                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/e38bb31a29b443f9769927b35be98f80c938dddf774966af3f51480b7bf2fddf?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
                                    className="object-contain shrink-0 aspect-[0.94] w-[17px] cursor-pointer"
                                />
                                <div className="my-auto w-100">
                                    <input
                                        type="text"
                                        placeholder="Search Name or Phone..."
                                        className="border-none outline-none bg-gray-100 w-100 h-[37px]"
                                        value={searchTerm}
                                        onChange={handleSearchChange}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Recent Interactions */}
                        <div className="pt-1 pl-1 pb-2 flex justify-between gap-2">
                            <span className="text-color font-p-small mt-4">Recent Interactions</span>

                            <div className="text-[12px] flex justify-end gap-1">{phonesRefreshing && (
                                <div className="text-[12px] flex justify-end gap-1 mt-4">
                                    <SpinnerMin />
                                </div>
                            )}
                                <div
                                    className={`text-color footnote-medium text-green-600 transition-opacity duration-1000 mt-4 flex justify-end ${phoesRefreshVisible ? 'opacity-100' : 'opacity-0'
                                        } ${isHeartbeat ? 'heartbeat' : ''}`}
                                >
                                    {phonesRefreshMsg}
                                </div>
                            </div>
                        </div>
                        {loading ? (
                            <Spinner />
                        ) : (
                            <PhoneList
                                phones={filteredPhones}
                                sessions={sessions}
                                selectedPhone={selectedPhone as Phone}
                                handlePhoneClick={handlePhoneClick}
                            />
                        )}
                    </div>
                    {/* Message Content */}
                    {selectedPhone && (
                        <div className="w-full md:w-[72%] shadow-xl rounded-md p-3 dark-card">
                            <div className='w-[100%]'>
                                <div className="flex flex-col items-center justify-between pb-2">
                                    <div className="w-full flex justify-between items-center">
                                        {/* Customer Info Section */}
                                        <div className="flex flex-col gap-1">
                                            <div className="flex flex-row flex-wrap items-center gap-2">
                                                <span className="text-[14px] text-color font-semibold truncate">
                                                    {selectedPhone.customer
                                                        ? `${selectedPhone.customer.firstname} ${selectedPhone.customer.lastname}`
                                                        : 'No Name'}
                                                </span>
                                                <span className="text-[14px] text-color font-semibold">•</span>
                                                <span className="text-[14px] text-color font-semibold truncate">
                                                    {selectedPhone.phoneFromFormatted || 'No Phone #'}
                                                </span>
                                            </div>
                                            {sessionsRefreshing && (
                                                <div className="text-[12px] flex items-center gap-1">
                                                    <SpinnerMin />
                                                </div>
                                            )}
                                            {sessionRefreshVisible && (
                                                <div
                                                    className={`text-[12px] text-green-600 transition-opacity duration-1000 ${sessionRefreshVisible ? 'opacity-100' : 'opacity-0'
                                                        } ${isHeartbeat ? 'heartbeat' : ''}`}
                                                >
                                                    {sessionsRefreshingMsg}
                                                </div>
                                            )}
                                        </div>

                                        {/* Buttons Section */}
                                        <div className="flex gap-2">
                                            <button
                                                className="px-3 py-2.5 bg-[#EDE9E7] rounded text-[12px] font-medium button-shadow"
                                                onClick={() => {/* Connect Phone Call Action */ }}
                                            >
                                                Connect Phone Call
                                            </button>
                                            <button
                                                className="px-3 py-2.5 bg-[#FFB2A4] rounded text-[12px] font-medium button-shadow"
                                                onClick={startTextSession}
                                            >
                                                Start Text Session
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {isMsgsLoading && (
                                    <Spinner />
                                )}
                                {!isMsgsLoading && sessions.length == 0 && (
                                    <div className="flex items-center text-[#7E7E7E] text-[12px] gap-1">
                                        <span className='text-color'>No Sessions found for this Customer</span>
                                    </div>
                                )}
                                {isstartTextSession && (
                                    <div className="w-100 pr-3">
                                        <div className="relative">
                                            <div className="px-2 py-1 border border-[#DEE2E6] rounded-md mt-1">
                                                <textarea
                                                    name="newTextSession"
                                                    id="newTextSession"
                                                    style={{ resize: 'none' }}
                                                    className="border-none outline-none w-full text-[12px] text-[#737373] text-color"
                                                    rows={3}
                                                    cols={110}
                                                    value={newTextSessionValue}
                                                    onChange={(e) => setNewTextSessionValue(e.target.value)}
                                                ></textarea>
                                            </div>
                                        </div>
                                        <div className='pt-2 gap-3 flex justify-end w-100'>
                                            <button
                                                className={`px-3 py-1.5 rounded-md button-text-color text-[12px] ${!newTextSessionValue ? 'bg-[#EDE9E7]' : 'bg-[#FCA5A5]'}`}
                                                onClick={startNewTextSession}
                                                disabled={!newTextSessionValue}
                                            >
                                                Start Session
                                            </button>

                                            <button className='px-3 py-1.5 text-color rounded-md bg-[#FFB2A4] button-text-color font-button salmon-border-color button-shadow text-[12px]' style={{ borderRadius: '6px' }} onClick={() => { setstartTextSession(false); setNewTextSessionValue(''); }}>cancel</button>
                                        </div>
                                    </div>
                                )}
                                <div>
                                    {!isMsgsLoading && paginatedSessions.map((session, index) => (
                                        <div
                                            key={session.id}
                                            className={`w-full p-2 grid grid-cols-[auto_1fr_auto] gap-3 text-sm font-bold leading-5 text-slate-700 border-b items-center ${expandedSession === index ? 'transparent' : 'hover-bg'
                                                }`}
                                        >
                                            {/* Icon on the left, vertically centered */}
                                            <div
                                                className="flex justify-center items-center rounded p-2"
                                                style={{ backgroundColor: getIntentColor(session.intent) }}
                                            >
                                                <Image
                                                    src={getSessionIcon(session.intent)}
                                                    alt="more"
                                                    style={{ color: getIntentColor(session.intent, false) }}
                                                />
                                            </div>

                                            {/* Reservation details and status spans in the center */}
                                            <div className="flex flex-col justify-start cursor-pointer"
                                                onClick={() => handleSessionDropdownClick(undefined, index)}
                                            >
                                                <div className="flex items-center text-[#7E7E7E] text-[12px] gap-1">
                                                    <div className='flex flex-col md:flex-row justify-between w-100 gap-2'>
                                                        <div className="flex items-center">
                                                            <span className="font-p-small text-[#3D475C] font-[600] text-color">{capitalizeFirstLetters(session.intent)}</span>
                                                            <span className="font-p-small text-[#3D475C] font-[600] text-color"> • </span>
                                                            <span className="font-p-small text-[#3D475C] font-[600] text-color">{session?.venue?.name + ', ' + session?.venue?.city}</span>
                                                            <span className="font-p-small text-[#3D475C] font-[600] text-color"> • </span>
                                                            <span className="font-p-small text-[#3D475C] font-[600] text-color">
                                                                <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'end' }}>
                                                                    {session.type === 'phoneCall' && (
                                                                        <Image src={phoneCall} alt="Phone Call" className="inline-block w-4 h-4" />
                                                                    )}
                                                                    {session.type !== 'phoneCall' && (
                                                                        <Image src={sms} alt="Text" className="inline-block w-4 h-4" />
                                                                    )}
                                                                </span>
                                                            </span>
                                                            {session?.escalated == 1 && (
                                                                <span className="text-[#FE8630] footnote-small px-2 py-1 rounded-md ml-2 text-color">
                                                                    Escalation
                                                                </span>
                                                            )}
                                                        </div>
                                                        <div className='pb-3'>
                                                        {session?.active == 1 && (
                                                            <span
                                                                className="object-contain flex justify-center bg-[#00FF00] w-[10px] h-[10px] inline-block rounded-full ml-2 text-color"
                                                            />
                                                        )}
                                                        {session.active != 1 && ratingInProgress !== session.id && (
                                                            <div
                                                                className="flex flex-col justify-center"
                                                                onClick={(e) => e.stopPropagation()}
                                                            >
                                                                <div className="flex justify-center gap-2.5">
                                                                    {[1, 2, 3, 4, 5].map((star) => (
                                                                        <div
                                                                            key={star}
                                                                            onClick={() => {
                                                                                toggleSessionRating(session.id);
                                                                                // Update the session state immutably
                                                                                setSessions((prevSessions) =>
                                                                                    prevSessions.map((s) =>
                                                                                        s.id === session.id ? { ...s, rate: star } : s
                                                                                    )
                                                                                );
                                                                            }}
                                                                            className="object-contain shrink-0 w-3 aspect-square cursor-pointer opacity-100"
                                                                        >
                                                                            {session.rate >= star ? (
                                                                                // Rated SVG
                                                                                <svg
                                                                                    width="16"
                                                                                    height="16"
                                                                                    viewBox="0 0 17 16"
                                                                                    fill="none"
                                                                                    xmlns="http://www.w3.org/2000/svg"
                                                                                >
                                                                                    <path
                                                                                        d="M8.4 0.599976L10.6868 5.47074L15.8 6.26017L12.1 10.0494L12.9772 15.4L8.40439 12.8712L3.82632 15.3982L4.70351 10.0477L1 6.25666L6.11316 5.46723L8.4 0.599976Z"
                                                                                        fill="var(--star-color)"
                                                                                        stroke="var(--star-color)"
                                                                                        strokeWidth="1.2"
                                                                                        strokeLinecap="round"
                                                                                        strokeLinejoin="round"
                                                                                    />
                                                                                </svg>
                                                                            ) : (
                                                                                // Unrated SVG
                                                                                <svg
                                                                                    width="16"
                                                                                    height="16"
                                                                                    viewBox="0 0 17 16"
                                                                                    fill="none"
                                                                                    xmlns="http://www.w3.org/2000/svg"
                                                                                >
                                                                                    <path
                                                                                        d="M8.4 0.599976L10.6868 5.47074L15.8 6.26017L12.1 10.0494L12.9772 15.4L8.40439 12.8712L3.82632 15.3982L4.70351 10.0477L1 6.25666L6.11316 5.46723L8.4 0.599976Z"
                                                                                        stroke="var(--star-color)"
                                                                                        strokeWidth="1.2"
                                                                                        strokeLinecap="round"
                                                                                        strokeLinejoin="round"
                                                                                    />
                                                                                </svg>
                                                                            )}
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        )}


                                                        {ratingInProgress === session.id && (
                                                            <div className="flex justify-center gap-2.5">
                                                                <Spinner />
                                                            </div>
                                                        )}
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Last message below the reservation details and status labels */}
                                                <div className="text-[12px] text-[#7E7E7E] ">
                                                    <span className=' text-color  font-normal'>
                                                        {session.summary
                                                            ? session.summary
                                                            : 'Summary Not available for this session'}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Dropdown Icon on the right, vertically at the top */}
                                            <div className="flex justify-center items-start cursor-pointer" >
                                                {expandedSession === index ? (
                                                    <img
                                                        loading="lazy"
                                                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                        className="shrink-0 w-3 aspect-[0.93] w-[17px]"
                                                        alt="DropUp"
                                                        onClick={() => handleSessionDropdownClick(undefined, index)}
                                                    />
                                                ) : (
                                                    <img
                                                        loading="lazy"
                                                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                        className="shrink-0 my-auto aspect-square w-[17px]"
                                                        alt="Dropdown"
                                                        onClick={() => handleSessionDropdownClick(session, index)}
                                                    />
                                                )}
                                            </div>
                                            <div className="mt-2 w-full text-xs font-bold leading-4 text-slate-700 col-span-3">
                                                <div
                                                    ref={ratingSectionRef}
                                                    className={`transition-[max-height] duration-300 pb-6 ${isSessionRatingVisible && sessionToViewRatings == session.id ? 'border border-[#E5EAEF] rounded-lg' : ''
                                                        }`}
                                                    style={{
                                                        maxHeight: isSessionRatingVisible && sessionToViewRatings == session.id ? `250px` : '0px',
                                                        overflow: 'hidden',
                                                        paddingBottom: isSessionRatingVisible ? '16px' : '0px', // Padding inside the border
                                                    }}
                                                >
                                                    <SessionRating session={session} setIsSessionRatingVisible={setIsSessionRatingVisible} />
                                                </div>
                                            </div>

                                            {/* DropDown data */}
                                            {expandedSession === index && (
                                                <div className="mt-2 w-full text-xs font-bold leading-4 text-slate-700 col-span-3">
                                                    <div>



                                                        {getSupportTicketId(session.id) != '' && (
                                                            <div className="w-100 mt-2">
                                                                <div className="flex justify-end w-100 pr-2">
                                                                    <span className="text-[11px] text-[#B5D7D1] font-bold">
                                                                        <a href='#' onClick={() => router.push(`/settings/SupportTickets?ticketId${getSupportTicketId(session.id)}`)} className='text-[#B5D7D1]  text-color'>
                                                                            View Support Ticket
                                                                        </a>
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        )}
                                                        <div
                                                            className="mt-2 p-2 border border-[#E5EAEF] rounded-md flex flex-col"
                                                            style={{
                                                                resize: 'vertical', // Allow only vertical resizing
                                                                overflow: 'hidden', // Prevent scrolling on the container itself
                                                                minHeight: '200px', // Prevent resizing too small
                                                            }}
                                                        >



                                                            {/* Message container that grows and scrolls */}
                                                            <div className="flex-grow overflow-y-auto">
                                                                <Messages session={session} selectedPhone={selectedPhone} />
                                                                <div className="flex justify-end w-100 mt-3 pb-3">
                                                                    <span className="text-[10px] text-color font-semibold">End of conversation. </span>
                                                                </div>
                                                                {/* "Enter Message" input */}
                                                                {session.type == 'text' && session.active == 1 && (
                                                                    <div className="bg-[#fff] border rounded-full left-0 mt-2">
                                                                        <div className="flex justify-between px-3 py-1.5 rounded-2xl items-center ">
                                                                            <div className="flex gap-2.5 items-center my-auto text-xs leading-loose text-neutral-400 w-[80%]">
                                                                                <img
                                                                                    loading="lazy"
                                                                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/71ec874950edd3bdf0d5652d78a18eaf92f629c056f7ba8447a94ada176483c7?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
                                                                                    className="object-contain shrink-0 self-stretch my-auto aspect-[0.95] w-[18px] cursor-pointer"
                                                                                />
                                                                                <div className="w-100">
                                                                                    <input
                                                                                        type="text"
                                                                                        value={newTextMessage}
                                                                                        onChange={(e) => setNewTextMessage(e.target.value)}
                                                                                        name=""
                                                                                        id=""
                                                                                        placeholder="Enter Message..."
                                                                                        className="border-none outline-none w-100 text-gray-500 text-color"
                                                                                    />
                                                                                </div>
                                                                            </div>
                                                                            <div className="flex gap-3 items-center">
                                                                                <img
                                                                                    loading="lazy"
                                                                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/c7ef51858265a2c2c8745c3381032c7ec9e98d0c8f4685361071ce5c0dd03b59?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
                                                                                    className="object-contain shrink-0 self-stretch my-auto aspect-square w-[19px] cursor-pointer"
                                                                                />
                                                                                <img
                                                                                    loading="lazy"
                                                                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/b05955f74b1fa4fcaa9c1f43dfc4d7dc35c0253d0ec039f4c401c7278b1d2c7f?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
                                                                                    className="object-contain shrink-0 self-stretch my-auto aspect-square w-[19px] cursor-pointer"
                                                                                />
                                                                                <img
                                                                                    loading="lazy"
                                                                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/d8462a6d841556cd6b90e7e769eb39dcff969945fedf934b84dffabd8ec0b15c?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
                                                                                    className="object-contain shrink-0 self-stretch my-auto w-7 aspect-square cursor-pointer"
                                                                                    onClick={() => sendNewtextMessage(session)}
                                                                                />
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                    {/* Pagination Controls */}
                                    {!isMsgsLoading && totalPages > 0 && (
                                        <div className="flex justify-center items-center mt-4 gap-1">
                                            {/* Previous Button */}
                                            <button
                                                onClick={() => handlePageChange(currentPage - 1)}
                                                disabled={currentPage === 1}
                                                className={`px-2 py-1 rounded-md text-[10px] ${currentPage === 1
                                                        ? 'bg-[#EDE9E7] text-gray-500 cursor-not-allowed'
                                                        : 'bg-[#FFB2A4] text-white hover:bg-[#FCA5A5]'
                                                    }`}
                                            >
                                                Previous
                                            </button>

                                            {/* First Page */}
                                            <button
                                                onClick={() => handlePageChange(1)}
                                                className={`px-2 py-1 text-[10px] rounded-md ${currentPage === 1
                                                        ? 'bg-[#FCA5A5] button-text-color'
                                                        : 'bg-[#EDE9E7] text-gray-700 hover:bg-[#FFB2A4]'
                                                    }`}
                                            >
                                                1
                                            </button>

                                            {/* Ellipsis before current page */}
                                            {currentPage > 3 && <span className="text-[10px] text-gray-500 px-1">...</span>}

                                            {/* Sliding Window */}
                                            {Array.from(
                                                { length: 5 },
                                                (_, i) => currentPage - 2 + i
                                            )
                                                .filter((page) => page > 1 && page < totalPages)
                                                .map((page) => (
                                                    <button
                                                        key={page}
                                                        onClick={() => handlePageChange(page)}
                                                        className={`px-2 py-1 text-[10px] rounded-md ${currentPage === page
                                                                ? 'bg-[#FCA5A5] text-white'
                                                                : 'bg-[#EDE9E7] text-gray-700 hover:bg-[#FFB2A4]'
                                                            }`}
                                                    >
                                                        {page}
                                                    </button>
                                                ))}

                                            {/* Ellipsis after current page */}
                                            {currentPage < totalPages - 2 && <span className="text-[10px] text-gray-500 px-1">...</span>}

                                            {/* Last Page */}
                                            {totalPages > 1 && (
                                                <button
                                                    onClick={() => handlePageChange(totalPages)}
                                                    className={`px-2 py-1 text-[10px] rounded-md ${currentPage === totalPages
                                                            ? 'bg-[#FCA5A5] text-white'
                                                            : 'bg-[#EDE9E7] text-gray-700 hover:bg-[#FFB2A4]'
                                                        }`}
                                                >
                                                    {totalPages}
                                                </button>
                                            )}

                                            {/* Next Button */}
                                            <button
                                                onClick={() => handlePageChange(currentPage + 1)}
                                                disabled={currentPage === totalPages}
                                                className={`px-2 py-1 rounded-md text-[10px] ${currentPage === totalPages
                                                        ? 'bg-[#EDE9E7] button-text-color cursor-not-allowed'
                                                        : 'bg-[#FFB2A4] button-text-color hover:bg-[#FCA5A5]'
                                                    }`}
                                            >
                                                Next
                                            </button>
                                        </div>
                                    )}
                                </div>

                                <div className={`mt-4 ${reservationsDetails.length == 0 ? 'h-[75px]' : 'h-[150px]'} contentScroll`} style={{ overflowY: 'auto' }}>

                                    <span className="text-color font-p-small">Bookings {bookingsRefreshing && !bookingsLoading && (<SpinnerMin />)}</span>

                                    <span>
                                        <div className="text-[12px] flex items-center gap-1">
                                            <div
                                                className={`text-[12px] text-green-600 transition-opacity duration-1000  text-color ${bookingsRefreshVisible ? 'opacity-100' : 'opacity-0'
                                                    } ${isHeartbeat ? 'heartbeat' : ''}`}
                                            >
                                                {bookingsRefreshingMsg}
                                            </div>
                                        </div>
                                    </span>
                                    {bookingsLoading && (
                                        <SpinnerMin />
                                    )}
                                    {!bookingsLoading && reservationsDetails.length == 0 && (
                                        <div className="flex items-center text-[#7E7E7E] text-[12px] gap-1 ">
                                            <span className=' text-color'>No Bookings found for this Customer</span>
                                        </div>
                                    )}
                                    {!bookingsLoading && reservationsDetails.map((bookings, index) => (
                                        <div key={index} className="w-100 p-3 flex gap-5 text-sm font-bold leading-5 text-slate-700 max-md:flex-wrap border-b">
                                            <div className="flex flex-col w-100">
                                                <div className="flex w-100  justify-between gap-3">
                                                    <div className='flex flex-col'>
                                                        <span className="text-[14px] text-[#737373] font-bold text-color">{getVenueName(bookings.venueId)}{getIsReservation(bookings)}</span>
                                                        <span className='text-[10px] text-[#737373] text-color'>{getName(bookings)}</span>
                                                        <span className='text-[10px] text-[#737373] text-color'>
                                                            {bookings.partySize > 0 && (
                                                                <span className='text-color'>{bookings.partySize} {bookings.partySize > 1 ? 'Guests, ' : 'Guest, '} </span>
                                                            )}
                                                            {formatDate1(bookings.date)}<span> at </span>{formatTime(bookings.timeSlot)},
                                                        </span>

                                                        <span className='text-[10px] text-[#737373] text-color'>{getSummary(bookings.sessionId)}</span>
                                                    </div>
                                                </div>
                                                <div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                    )}
                </div>
                <div className='flex gap-3 mt-4'>
                    <span className='text-[12px] text-[#8A92A6] text-color'>Privacy Policy</span>
                    <span className='text-[12px] text-[#8A92A6] text-color'>Terms of Use</span>
                </div>
            </div>
        </div>
    );
}    