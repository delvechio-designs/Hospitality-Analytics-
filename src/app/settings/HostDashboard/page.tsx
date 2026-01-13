'use client';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import SpinnerMin from '../../../components/spinner/spinner-min';
import ErrorIcon from '@mui/icons-material/Error';
import Crop54Icon from '@mui/icons-material/Crop54';
import CircleIcon from '@mui/icons-material/Circle';
import Chart from 'react-apexcharts';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import LeaderboardIcon from '@mui/icons-material/Leaderboard';
import CallIcon from '@mui/icons-material/Call';
import MessageIcon from '@mui/icons-material/Message';
import sms from '../../../assets/sms.svg';
import { Pagination } from '@mui/material';
import ReactApexChart from 'react-apexcharts';
import axiosInterceptor from '@/interceptors/axiosInterceptor';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';
import './hostDashboard.css';
import '../../theme.scss';
import '../../globals.css';
import Image, { StaticImageData } from 'next/image';
import reservationsImg from '../../../assets/recentReservation.svg';
import reservationsRefresh from '../../../assets/reservationRefresh.svg';
import reservationsCancel from '../../../assets/reservationsCancel.svg';
import reservationsExclamatory from '../../../assets/reservationsExclamatory.svg';

import sessionIntentImg from '../../../assets/sessionIntentImg.svg';
import downArrow from '../../../assets/downArrow.svg';
import downArrowRed from '../../../assets/downArrowRed.svg';
import upArrow from '../../../assets/upArrow.svg';
import upArrowGreen from '../../../assets/upArrowGreen.svg';
import moreGreen from '../../../assets/sessionMessageGreenWithoutBG.svg';
import moreRed from '../../../assets/sessionMessageRed_no_bg.svg';
import abc123 from '../../../assets/abc123.svg';
import { ApexOptions } from "apexcharts";
import dynamic from 'next/dynamic';
import moment from 'moment';
const DynamicReactApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });
import DynamicChart from './DynamicChart';

import CallReceived from '../../../assets/callReceived.svg';
import messageTimer from '../../../assets/messageTimer.svg';
import callCancel from '../../../assets/callCancel.svg';
import messageRecevied from '../../../assets/messageRecevied.svg';
import messageRight from '../../../assets/messageRight.svg';
import reservation from '../../../assets/recentReservationWithoutBG.svg';
import calendar_tick from '../../../assets/calendar-tick.svg';
import champagne from '../../../assets/champagne.svg';
import order from '../../../assets/order.svg';
import deliveries from '../../../assets/delivery.svg';



import chers from '../../../assets/tableChers.svg';
import calender from '../../../assets/tableCalender.svg';
import block from '../../../assets/tableBlock.svg';
import truck from '../../../assets/tableTruck.svg';
import saved from '../../../assets/tableBookmark.svg';


import { io, Socket } from 'socket.io-client';
import Spinner from '@/components/spinner/spinner';
import CustomModal from './CustomModal';
import PaginatedList from './PaginatedList';
import PaginatedReservationsList from './PaginatedListReservations.';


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

// Update the Session interface to include phoneCalls
interface Session {
    id: string;
    name: string;
    type: string;
    lastMessage: Message;
    status: string;
    escalated: number;
    active: number;
    feedback: string;
    intent: string;
    issues: string[];
    rate: number;
    startAt: number;
    endAt: number;
    summary: string | undefined;
    startAtFormatted: string | undefined;
    venueId: string;
    venue: Venue;
    phoneCalls: PhoneCall[];
    reservations: Reservation[];
}

interface Venue {
    id: string;
    name: string | null;
}

interface Message {
    type: string;
    text: string | null;
    timestamp: string;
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

interface Data {
    img: ImageKey;
    name: string;
}

const formatDate1 = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });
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

type ImageKey = 'reservationsImg' | 'reservationsRefresh' | 'reservationsCancel' | 'reservationsExclamatory';

const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' };
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, options);
};

interface PieChartData {
    labels: string[];
    percentages: number[];
}
interface Location {
    id: string;
    name: string;
}
interface weeklydata {
    nrReservation: string;
    laborHours: string;
    laborHoursPercent: number;
    minutesSaved: string;
    nrTotalInquiries: string;
    escalationPercentChange: number;
    nrEscalations: number;
    nrEvents: number;
    nrIssues: number;
    nrMisc: number;
    nrNoShows: number;
    nrPhoneCalls: number;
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

interface Message {
    role: string;
    type: string;
    text: string | null;
    timestamp: string;
    createdAtFormatted: string;
}

const formatCallTime = (timestamp: number) => {
    if (!timestamp) return 'N/A';
    return new Date(timestamp).toLocaleString('en-US', {
        hour: 'numeric',
        minute: 'numeric',
        hour12: true
    });
};

const formatDuration = (duration: string | null) => {
    if (!duration) return 'N/A';

    // Parse the duration as seconds
    const totalSeconds = parseInt(duration.replace(/\D/g, ''), 10);
    if (isNaN(totalSeconds)) return duration; // Return original string if parsing fails

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    let result = '';
    if (hours > 0) result += `${hours}h `;
    if (minutes > 0 || hours > 0) result += `${minutes}m `;
    if (seconds > 0 || (hours === 0 && minutes === 0)) result += `${seconds}s`;
    return result.trim();
};

export default function Page() {
    const [recentInteractionsData, setRecentInteractionsData] = useState<Session[]>([])
    const [chartLocations, setchartLocations] = useState<Location[]>([])
    const [recentReservations, setRecentReservationsData] = useState([]);
    const [events, setEvents] = useState([]);
    const [operations, setOperations] = useState([]);
    const [totalMinutesSaved, setTotalMinutesSaved] = useState([]);
    const [totalReservations, setTotalReservations] = useState([]);
    const [showLogs, setShowLogs] = useState(false);

    //Table data
    const [currentPage, setCurrentPage] = useState(1);
    const [openDialog, setOpenDialog] = useState(false);
    const PageSize = 6;
    const [messagesLoading, setMessagesLoading] = useState(false);
    const [messages, setMessages] = useState<Message[]>([])

    async function getMessages(sessionId: string) {
        setMessagesLoading(true)
        const res = await axiosInterceptor.get(
            `accounts/${localStorage.getItem("accountId")}/supportTickets/session/${sessionId}?messagesOnly=true`
        );
        setMessages(res.data);
        setMessagesLoading(false)
    }

    const getSessionHeader = () => {
        if(!selectedSession) {
            return 'Session Details'
        }

        return `${selectedSession.name ? selectedSession.name : 'No Name'}  -  ${selectedSession.phoneCalls &&  selectedSession.phoneCalls[0] ? selectedSession.phoneCalls[0]?.phoneFromFormatted : 'No Phone#'}`

    }

    // chart Location
    const [selectedLocation, setSelectedLocation] = useState('Please wait...');
    const [locationId, setLocationId] = useState<string>('');
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Table
    const [tableRefreshing, setTableRefreshing] = useState(false);
    const [tableRefreshingMsg, setTableRefreshingMsg] = useState('');
    const [tableRefreshVisible, setTableRefreshVisible] = useState(false);
    const [tableloading, setTableLoading] = useState(true);

    const CURRENT_TABLE_DATA_KEY = 'currentTableData';

    async function getSessions(venuId: string = '') {
        try {
            const storedData = sessionStorage.getItem(CURRENT_TABLE_DATA_KEY);

            if (storedData) {
                const parsedData = JSON.parse(storedData);
                setVenues(parsedData.venues);
                setRecentInteractionsData(parsedData.sessions);

                setTableRefreshing(true);
                setTableRefreshingMsg('Refreshing table data...');
                setTableRefreshVisible(true);

                setTimeout(() => {
                    setTableRefreshingMsg('Everything up to date');
                    setTableRefreshVisible(false);
                    setTableLoading(false);
                    setTableRefreshing(false);
                }, 2000);

            } else {
                setTableRefreshing(true);
                setTableRefreshingMsg('Loading');
                setTableRefreshVisible(true);
            }

            const venues_res = await axiosInterceptor(`accounts/${localStorage.getItem("accountId")}/venues?All=true`);
            setVenues(venues_res.data);

            const sessions_res = await axiosInterceptor(`accounts/${localStorage.getItem("accountId")}/sessions?venueId=` + venuId);
            const sessionsData = sessions_res?.data?.sessions || [];

            setRecentInteractionsData(sessionsData);

            const allData = {
                venues: venues_res.data,
                sessions: sessionsData,
            };
            sessionStorage.setItem(CURRENT_TABLE_DATA_KEY, JSON.stringify(allData));
            setTimeout(() => {
                setTableRefreshingMsg('Everything up to date');
                setTableRefreshVisible(false);
                setTableLoading(false);
                setTableRefreshing(false);
            }, 2000);

        } catch (error) {
            console.error('Error fetching sessions:', error);

            setTableRefreshingMsg('Error loading data');
            setTableLoading(false);
            setTableRefreshVisible(false);
            setTableRefreshing(false);
        }
    }

    useEffect(() => {
        getJinniAnalyticname();
        getJinniAnalyticsDetails();
        getSessions();

        const handleClickOutside = (event: any) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdownOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
       
        // getAccountCallDetails();

    }, []);

    const [showCurrentWeek, setcurrentWeek] = useState<weeklydata | null>(null);
    const [showlastWeek, setlastWeek] = useState<weeklydata | null>(null)
    const [pieChartDataState, setPieChartDataState] = useState<PieChartData>({ labels: [], percentages: [], });
    const [refreshing, setRefreshing] = useState(false);
    const [refreshingMsg, setRefreshingMsg] = useState('');
    const [refreshVisible, setRefreshVisible] = useState(false);
    const [loading, setLoading] = useState(true);
    const [isHeartbeat, setIsHeartbeat] = useState(true);


    const CURRENT_WEEK_KEY = 'currentWeek';
    const LAST_WEEK_KEY = 'lastWeek';
    const PIE_CHART_DATA_KEY = 'pieChartData';


    const getJinniAnalyticname = async () => {
        try {
            const currentWeekData = sessionStorage.getItem(CURRENT_WEEK_KEY);
            const lastWeekData = sessionStorage.getItem(LAST_WEEK_KEY);
            const pieChartData = sessionStorage.getItem(PIE_CHART_DATA_KEY);

            if (currentWeekData && lastWeekData && pieChartData) {
                setcurrentWeek(JSON.parse(currentWeekData));
                setlastWeek(JSON.parse(lastWeekData));
                setPieChartDataState(JSON.parse(pieChartData));

                setRefreshingMsg('Refreshing');
                setRefreshVisible(true);
                setIsHeartbeat(true);
            } else {
                setRefreshingMsg('Loading');
                setRefreshVisible(true);
                setIsHeartbeat(true);
            }
            const response = await axiosInterceptor.get(`/accounts/${localStorage.getItem("accountId")}/dashboard/reservations`);
            const { currentWeek, lastWeek } = response.data;

            setcurrentWeek(currentWeek);
            setlastWeek(lastWeek);

            const { nrReservation, nrEvents, nrEscalations, nrNoShows } = currentWeek;
            const pieData = {
                labels: ['Reservations', 'Events', 'Escalations', 'No Shows'],
                percentages: [nrReservation, nrEvents, nrEscalations, nrNoShows],
            };
            setPieChartDataState(pieData);

            sessionStorage.setItem(CURRENT_WEEK_KEY, JSON.stringify(currentWeek));
            sessionStorage.setItem(LAST_WEEK_KEY, JSON.stringify(lastWeek));
            sessionStorage.setItem(PIE_CHART_DATA_KEY, JSON.stringify(pieData));


            setRefreshingMsg('Loading Complete');
            setIsHeartbeat(false);
            setLoading(false);

            setTimeout(() => {
                setIsHeartbeat(false);
                setLoading(false);
            }, 2000);

        } catch (error) {
            console.error(error);
            setRefreshingMsg('Error loading data');
            setIsHeartbeat(false);
            setLoading(false);
        } finally {

            setTimeout(() => {
                setRefreshVisible(false);
            }, 3000);
        }

        await getJinniAnalyticsDetails();

        console.log('Calling getSessions');
        await getSessions();

    };

    const lastWeekMinutesSaved = Number(showlastWeek?.minutesSaved ?? 0);
    const currentWeekMinutesSaved = Number(showCurrentWeek?.minutesSaved ?? 0);
    const changeInMinutesSaved = lastWeekMinutesSaved - currentWeekMinutesSaved;

    const lastWeekLaborHours = Number(showlastWeek?.laborHours ?? 0);
    const currentWeekLaborHours = Number(showCurrentWeek?.laborHours ?? 0);
    const changeInLaborHours = (lastWeekLaborHours - currentWeekLaborHours).toFixed(2);

    const lastWeekEscalations = showlastWeek?.nrEscalations ?? 0;
    const currentWeekEscalations = showCurrentWeek?.nrEscalations ?? 0;
    const changeInEscalations = lastWeekEscalations - currentWeekEscalations;

    const formatNumber = (num: any) => {
        if (num == null) {
            return '0';
        }

        if (num >= 1000) {
            return (num / 1000).toFixed(2) + 'K';
        }

        return num.toString();
    }

    async function getAccountDetails() {
        try {
            const getAccountDetailsData = await axiosInterceptor(`accounts/${localStorage.getItem("accountId")}/calls`);
            let AcountData = getAccountDetailsData.data.calls;

            AcountData = AcountData.map((call: { createdAt: moment.MomentInput; updatedAt: moment.MomentInput; }) => {
                const startAt = call.createdAt ? moment(call.createdAt).format('YYYY-MM-DD HH:mm:ss') : 'N/A';
                const endAt = call.updatedAt ? moment(call.updatedAt).format('YYYY-MM-DD HH:mm:ss') : 'N/A';
                const duration = call.createdAt && call.updatedAt ? moment.utc(moment(call.updatedAt).diff(moment(call.createdAt))).format('mm:ss') : 'N/A';
                const createdAtDate = call.createdAt ? moment(call.createdAt).format('MM/DD/YYYY') : 'N/A';
                const createdAtTime = call.createdAt ? moment(call.createdAt).format('hh:mm A') : 'N/A';
                const img = moment(call.updatedAt).diff(moment(call.createdAt)) > 0 ? CallReceived : callCancel;
                return {
                    ...call,
                    startAt,
                    endAt,
                    duration,
                    createdAtDate,
                    createdAtTime,
                    img
                };

            });

        } catch (error) {
            console.log(error);
        }
    }

    // pagenation
    const handleChangePage = (event: any, newPage: any) => {
        setCurrentPage(newPage);
    };

    const getPagedData = () => {
        const startIndex = (currentPage - 1) * PageSize;
        return recentInteractionsData.slice(startIndex, startIndex + PageSize);
    };

    const pagedData = getPagedData();
    const [selectedSession, setSelectedSession] = useState<Session>();

    // Dailog box
    const handleViewClick = (call: any) => {
        setSelectedSession(call);
        getMessages(call.id);
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
        setShowLogs(false);
    };

    // reservations outcomes 

    const [reservationsRefreshing, setReservationsRefreshing] = useState(false);
    const [reservationsRefreshingMsg, setReservationsRefreshingMsg] = useState('');
    const [reservationsRefreshVisible, setReservationsRefreshVisible] = useState(false);
    const [reservationsLoading, setReservationsLoading] = useState(true);
    const [isReservationsHeartbeat, setReservationsIsHeartbeat] = useState(true);

    const [selectedOption, setSelectedOption] = useState('Reservations');
    const handleOptionClickReservations = (option: any) => {
        setSelectedOption(option === selectedOption ? null : option);
    };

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
      
     
    const getDataToDisplay = () => {
        switch (selectedOption) {
            case 'Reservations':
                return recentReservations;
            case 'Events':
                return events;
            case 'Operations':
                return operations;
            default:
                return [];
        }
    };

    // Chart
    const [chartRefreshing, setChartRefreshing] = useState(false);
    const [chartRefreshingMsg, setChartRefreshingMsg] = useState('');
    const [chartRefreshVisible, setChartRefreshVisible] = useState(false);
    const [chartLoading, setChartLoading] = useState(true);
    const [isChartHeartbeat, setChartIsHeartbeat] = useState(true);

    // dropdown Location

    const getJinniAnalyticsDetails = async () => {
        try {
            const chartData = sessionStorage.getItem('CURRENT_CHART_KEY');
            const reservationsData = sessionStorage.getItem('CURRENT_RESERVATIONS_KEY');

            // Handle Chart Refreshing UI
            setChartRefreshing(true);
            setChartRefreshingMsg('Refreshing');
            setChartRefreshVisible(true);

            // Handle Reservations Refreshing UI
            setReservationsRefreshing(true);
            setReservationsRefreshingMsg('Refreshing');
            setReservationsRefreshVisible(true);

            if (chartData && reservationsData) {
                const parsedChartData = JSON.parse(chartData);
                const parsedReservationsData = JSON.parse(reservationsData);

                // Chart Data
                setchartLocations(parsedChartData.locations);
                setSelectedLocation(parsedChartData.locations[0]?.name || 'No Locations Found');
                setLocationId(parsedChartData.locations[0]?.id || '');

                // Reservations Data (Outcomes)
                setRecentReservationsData(parsedReservationsData.recentReservations);
                setEvents(parsedReservationsData.events);
                setOperations(parsedReservationsData.operations);
                setTotalMinutesSaved(parsedReservationsData.minutes);
                setTotalReservations(parsedReservationsData.reservations);
            }


            const response = await axiosInterceptor.get('getJinniAnalytics');
            const allData = response.data.data;

            // Chart Data
            setchartLocations(allData.locations);
            if (allData.locations.length > 0) {
                const location = allData.locations[1];
                setSelectedLocation(location.name);
                setLocationId(location.id);
                await getChartOrderKPIs(location.id);
            } else {
                setSelectedLocation('No Locations Found');
                setLocationId('');
            }

            // Reservations Data (Outcomes)
            setRecentReservationsData(allData.recentReservations);
            setEvents(allData.events);
            setOperations(allData.operations);
            setTotalMinutesSaved(allData.minutes);
            setTotalReservations(allData.reservations);

            // Save to Session Storage
            sessionStorage.setItem('CURRENT_CHART_KEY', JSON.stringify(allData));
            sessionStorage.setItem('CURRENT_RESERVATIONS_KEY', JSON.stringify(allData));



            setChartRefreshingMsg('Loading Complete');
            setTimeout(() => {
                setChartRefreshingMsg('Refresh Completed');
                setChartRefreshVisible(false);
                setChartLoading(false);
                setChartRefreshing(false);
            }, 2000);

            setTimeout(() => {
                setReservationsRefreshingMsg('Refresh Completed');
                setReservationsRefreshVisible(false);
                setReservationsLoading(false);
                setReservationsRefreshing(false);
            }, 2000);

        } catch (error) {
            console.error('Error fetching data:', error);

            setChartRefreshingMsg('Error loading data');
            setChartLoading(false);
            setChartRefreshVisible(false);

            // Handle Reservations Loading Error
            setReservationsRefreshingMsg('Error loading data');
            setReservationsLoading(false);
            setReservationsRefreshVisible(false);
        }
    };

    async function getChartOrderKPIs(locationId: string) {
        const response = await axiosInterceptor(`ChartOrderKPIs?range=${currentMode}&venueId=` + locationId);
        const allData = response.data.data;
        setTotalMinutesSaved(allData.minutes);
        setTotalReservations(allData.reservations);
    }

    const handleLocationSelect = (location: any) => {
        setSelectedLocation(location.name);
        setLocationId(location.id)
        getChartOrderKPIs(location.id)
        setDropdownOpen(false);
    };
    const modes: ('Daily' | 'Weekly' | 'Monthly')[] = ['Daily', 'Weekly', 'Monthly'];
    const [currentMode, setCurrentMode] = useState<'Daily' | 'Weekly' | 'Monthly'>('Weekly');
    const toggleMode = () => {
        const currentIndex = modes.indexOf(currentMode);
        const nextIndex = (currentIndex + 1) % modes.length; // Cycle through the modes
        setCurrentMode(modes[nextIndex]);
    };

    useEffect(() => {
        getChartOrderKPIs(locationId)
    }, [currentMode]);

    // Pie Chart Options
    const pieChartData = {
        labels: pieChartDataState.labels || [],
        percentages: (pieChartDataState.percentages || []).map(percent => percent ?? 0),
    };

    const series = pieChartData.percentages;
    const labels = pieChartData.labels;
    const total = series.reduce((acc, value) => acc + value, 0);

    const options = {
        labels: labels,
        chart: {
            type: 'donut',
            width: 270,
        },
        legend: {
            show: true,
            position: 'bottom',
            formatter: function (val: any, opts: any) {
                const percent = series[opts.seriesIndex];
                return `<div class="mobile-display-none" style="width: 100%; display: flex; justify-content: space-around; align-items: center; gap: 5px; text-align: start;">
                            <span style="font-size: 11px;">${val}</span>
                            <span style="font-size: 11px;">${((percent / total) * 100).toFixed(2)}%</span>
                        </div>`;
            },
            labels: {
                colors: '#2B3E50',
                useSeriesColors: false,
                fontSize: '10px',
            }
        },
        colors: ['#2E6968', '#B5D7D1', '#FFB2A4', '#EDE9E7'],
        dataLabels: {
            enabled: false
        },
        plotOptions: {
            pie: {
                donut: {
                    size: '70%'
                }
            }
        },
        stroke: {
            width: 3,
            colors: undefined
        },
        tooltip: {
            theme: 'dark',
            style: {
                fontSize: '12px',
                fontFamily: undefined
            },
            y: {
                formatter: function (val: number) {
                    return val + " units"
                }
            },
            custom: function ({ series, seriesIndex, dataPointIndex, w }: {
                series: number[];
                seriesIndex: number;
                dataPointIndex: number;
                w: any;
            }) {
                return '<div class="custom-tooltip ">' +
                    '<span class="tooltip-label">' + series[seriesIndex] + '</span>' +
                    '</div>'
            }
        },
        responsive: [{
            breakpoint: 480,
            options: {
                chart: {
                    width: 220,
                },
                legend: {
                    position: 'bottom',
                    labels: {
                        colors: '#2B3E50!importat',
                        style: {
                            fontSize: '12px',
                        }
                    }
                }
            },
        }],
    };

    const imageMap: Record<ImageKey, StaticImageData> = {
        reservationsImg,
        reservationsRefresh,
        reservationsCancel,
        reservationsExclamatory
    };

    const [venues, setVenues] = useState<Venue[]>([{ id: '', name: 'All' }]);
    const getVenueName = (venueId: any) => {
        const venue = venues.filter(item => item.id === venueId);
        if (venue && venue.length > 0) {
            return venue[0].name;
        }
        return venueId + " Not Found";
    }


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
            return intent.toLowerCase() == 'spam' || intent.toLowerCase() == 'failed calls' ? moreRed : moreGreen
        } else {
            return moreGreen
        }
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

    // Add new function for session icons
    const getSessionBackgroundColor = (icon: any) => {
        if (icon === reservation || icon === champagne || icon === order) {
            return 'rgba(0, 123, 62, 0.2)';
        } else if (icon === calendar_tick) {
            return 'rgba(239, 108, 0, 0.2)';
        } else if (icon === deliveries) {
            return 'rgba(211, 47, 47, 0.2)';
        } else if (icon === moreRed) {
            return 'rgba(211, 47, 47, 0.2)';
        } else if (icon === moreGreen) {
            return 'rgba(211, 47, 47, 0.2)';
        } else {
            return 'rgba(46, 105, 104, 0.2)';
        }
    };

    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () =>  setIsMobile(window.innerWidth < 768);
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div className="pt-[35px] bg-gray-100 h-full container dark-sidebar1 mobile-dashboard" style={{ borderTopRightRadius: '50px', minWidth: '100%', height: '100%', minHeight: '100%' }}>
            <div className="flex flex-col pl-6 text-Color pl-[5px] md:pl-[24px]">
                <span className="text-3xl font-bold font-family text-color"><p className="text-color">Jīnnī Maître' D</p></span>
                <div className="green-color  font-p-small">Admin Dashboard</div>
            </div>
            <div className="flex flex-col gap-[21px]" style={{ height: 'calc(100% - 140px)' }}>
                {/* First row: 4-up structure */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 desktop-padding pt-6">
                    {/* Incoming Inquiries */}
                    <div className="shadow-xl rounded-[10px] p-4 dark-card">
                        <div className='dashboard-card-title flex-col' style={{ height: '13%', display: 'flex' }}>
                            <span className='text-color font-p-medium pb-[10px]'>Incoming Inquiries</span>
                            <span className='pl-2'>{refreshing && !loading && (<SpinnerMin />)}</span>
                            {loading && (
                                <SpinnerMin />
                            )}
                            <span>
                                <div className=" text-color flex items-center gap-1">
                                    <div
                                        className={`text-color text-green-600 transition-opacity duration-1000 ${refreshVisible ? 'opacity-100' : 'opacity-0'
                                            } ${isHeartbeat ? 'heartbeat' : ''}`}
                                    >
                                        {refreshingMsg}
                                    </div>
                                </div>
                            </span>
                        </div>
                        <div className='flex flex-col justify-evenly' style={{ height: '90%', justifyContent: 'space-evenly' }}>
                            <div className="flex items-center justify-between pt-[13px]">
                                <div className="flex flex-col flex-mobile-row">
                                    <div className='flex gap-[10px] flex-col flex-mobile-row ' >
                                        <span className="text-color font-p-large font-extrabold">{showlastWeek?.nrPhoneCalls}</span>
                                        <span className="text-color font-p-small mobile-opps">Previous Week</span>
                                    </div>

                                </div>
                               
                            </div>
                            <div className="flex items-center justify-between pt-[15px]">
                                <div className="flex flex-col">
                                    <div className='flex gap-[10px] flex-col flex-mobile-row' >
                                        <span className="text-color font-p-large font-extrabold">{showCurrentWeek?.nrPhoneCalls}</span>
                                        <span className="text-color font-p-small mobile-opps">Current Week</span>
                                    </div>

                                </div>
                               
                            </div>
                            <div className="flex items-center justify-between pt-[15px]">
                                <div className="flex flex-col">
                                    <div className='flex gap-[5px] flex-mobile-row' >
                                        <span className="text-color font-p-large font-extrabold">{showCurrentWeek?.nrEscalations}</span>
                                        <div className={`flex items-center  rounded-sm ${lastWeekEscalations > currentWeekEscalations ? 'bg-[#E1F2DB]' : 'bg-[#FCE3E3]'}`}
                                            style={{ display: 'flex', width: 'auto', borderRadius: '6px', paddingLeft: '5px' }}>
                                            <Image src={lastWeekEscalations > currentWeekEscalations ? downArrow : upArrow} alt="" />
                                            <span className={`footnote-small px-1 rounded font-extrabold ${lastWeekEscalations > currentWeekEscalations ? 'text-black' : 'text-red'}`}>{Math.abs(changeInEscalations)}</span>
                                        </div>
                                    </div>
                                    <span className="text-color font-p-small mobile-opps mt-1">Escalations </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Reservations Booked */}
                    <div className="bg-[#2B3E50] rounded-[10px] p-4">
                        <div className='jinniAnalytics-left-content-top-inquiries-head dashboard-card-title flex-col' style={{ height: '13%', display: 'flex' }}>
                            <span className="text-white font-p-medium">Reservations Booked</span>
                            <div className='flex text-white font-p-small'>
                                <span className='pl-1'>{refreshing && !loading && (<SpinnerMin />)}</span>
                                {loading && (
                                    <SpinnerMin />
                                )}
                                <span>
                                    <div className="pl-1 flex items-center gap-1">
                                        <div
                                            className={` text-white transition-opacity duration-1000 ${refreshVisible ? 'opacity-100' : 'opacity-0'
                                                } ${isHeartbeat ? 'heartbeat' : ''}`}
                                        >
                                            {refreshingMsg}
                                        </div>
                                    </div>
                                </span>
                            </div>
                        </div>
                        <div className='flex flex-col justify-evenly' style={{ height: '65%', justifyContent: 'space-evenly' }}>
                            <div className="flex items-center justify-between pt-[13px] ">
                                <div className="jinniAnalytics-left-content-top-inquiries-content-left flex flex-col ml-[10px]">
                                    <div className='flex gap-[5px] flex-col flex-mobile-row'>
                                        <span className="text-[#EDE9E7] font-p-large font-extrabold">{showlastWeek?.nrReservation}</span>
                                        <span className="text-[#EDE9E7] font-p-small mobile-opps">Previous Week</span>
                                    </div>

                                </div>
                              
                            </div>
                            <div className="flex items-center justify-between pt-[15px]">
                                <div className="jinniAnalytics-left-content-top-inquiries-content-left flex flex-col ml-[10px]">
                                    <div className='flex gap-[5px] flex-mobile-row mobile-align ' >
                                        <span className="text-white font-p-large font-extrabold">{showCurrentWeek?.nrReservation}</span>
                                        <div className={`flex w-[50%] mobile-space ${(showlastWeek?.nrReservation ?? 0) <= (showCurrentWeek?.nrReservation ?? 0) ? 'bg-[#E0F7E3]' : 'bg-[#FCE3E3]'}`}
                                            style={{ marginTop: '3px', gap: '2px', justifyContent: 'center', borderRadius: '6px', paddingLeft: '5px' }}>
                                            <Image src={(showlastWeek?.nrReservation ?? 0) <= (showCurrentWeek?.nrReservation ?? 0) ? upArrowGreen : downArrowRed} alt="" />
                                            <span className={`text-[11px] p-1 rounded font-extrabold ${(showlastWeek?.nrReservation ?? 0) <= (showCurrentWeek?.nrReservation ?? 0) ? 'text-black' : 'text-red'}`}>
                                                {Math.abs(Number(showCurrentWeek?.nrReservation) - Number(showlastWeek?.nrReservation))}
                                            </span>
                                        </div>
                                    </div>
                                    <span className="text-[#EDE9E7] font-p-small mobile-opps mt-1">Current Week</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Minutes Saved */}
                    <div className="shadow-xl rounded-[10px] p-4 dark-card background-color-blue">
                        <div className='dashboard-card-title flex-col' style={{ height: '13%', display: 'flex' }}>
                            <span style={{ color: isMobile ? 'white' : 'var(--text-color)' }} className='font-p-medium'>Minutes Saved</span>
                            <span style={{ color: isMobile ? 'white' : 'var(--text-color)' }} className='pl-2'>{refreshing && !loading && (<SpinnerMin />)}</span>
                            {loading && (
                                <SpinnerMin />
                            )}
                            <span>
                                <div className="pl-2 text-color flex items-center gap-1">
                                    <div
                                        style={{ color: isMobile ? 'white' : 'var(--text-color)' }}
                                        className={`transition-opacity duration-1000 ${refreshVisible ? 'opacity-100' : 'opacity-0'
                                            } ${isHeartbeat ? 'heartbeat' : ''}`}
                                    >
                                        {refreshingMsg}
                                    </div>
                                </div>
                            </span>
                        </div>
                        <div className='flex flex-col justify-evenly' style={{ height: '90%', justifyContent: 'space-evenly' }}>
                            <div className="flex items-center justify-between pt-[13px]">
                                <div className="flex flex-col ">
                                    <div className='flex gap-[5px] flex-mobile-row' >
                                        <span style={{ color: isMobile ? 'white' : 'var(--text-color)' }} className="font-p-large font-extrabold">{showlastWeek?.minutesSaved}</span>
                                    </div>
                                    <span style={{ color: isMobile ? 'white' : 'var(--text-color)' }} className="font-p-small mobile-opps mt-1 ">Previous Week</span>
                                </div>
                               
                            </div>
                            <div className="flex items-center justify-between pt-[15px]">
                                <div className="flex flex-col">
                                    <div className='flex gap-[5px] flex-mobile-row items-center' >
                                        <span style={{ color: isMobile ? 'white' : 'var(--text-color)' }} className="font-p-large font-extrabold text-color-white">{showCurrentWeek?.minutesSaved}</span>
                                        <div className={`flex ${lastWeekMinutesSaved <= currentWeekMinutesSaved ? 'bg-[#E0F7E3]' : 'bg-[#FCE3E3]'}`}
                                            style={{ display: 'flex', alignItems: 'center', marginTop: '3px', gap: '2px', justifyContent: 'center', width: 'auto', borderRadius: '6px', paddingLeft: '5px' }}>
                                            <Image src={lastWeekMinutesSaved <= currentWeekMinutesSaved ? upArrowGreen : downArrowRed} alt="" />
                                            <span className={`text-[11px] p-1 rounded font-extrabold ${lastWeekMinutesSaved <= currentWeekMinutesSaved ? 'text-black' : 'text-red'}`}>{Math.abs(changeInMinutesSaved)}</span>
                                        </div>
                                    </div>
                                    <span style={{ color: isMobile ? 'white' : 'var(--text-color)' }} className="font-p-small mobile-opps mt-1 ">Current Week</span>
                                </div>
                                
                            </div>
                            <div className="flex items-center justify-between pt-[15px]">
                                <div className="flex flex-col">
                                    <div className='flex gap-[5px] flex-mobile-row items-center' >
                                        <span style={{ color: isMobile ? 'white' : 'var(--text-color)' }} className="font-p-large font-extrabold">{showCurrentWeek?.laborHours ? parseFloat(showCurrentWeek?.laborHours).toFixed(2) : ''}</span>
                                        <div className={`flex ${lastWeekLaborHours > currentWeekLaborHours ? 'bg-[#E0F7E3]' : 'bg-[#FCE3E3]'}`}
                                            style={{ display: 'flex', alignItems: 'center', marginTop: '3px', gap: '2px', justifyContent: 'center', width: 'auto', borderRadius: '6px', paddingLeft: '5px' }}>
                                            <Image src={lastWeekLaborHours > currentWeekLaborHours ? downArrow : upArrow} alt="" />
                                            <span className={`footnote-small p-1 rounded font-extrabold ${lastWeekLaborHours > currentWeekLaborHours ? 'text-black' : 'text-red'}`}>{Math.abs(parseFloat(changeInLaborHours))}</span>
                                        </div> 
                                    </div>
                                    <span style={{ color: isMobile ? 'white' : 'var(--text-color)' }} className="font-p-small mobile-opps mt-1 ">Labor Hours</span>
                                </div>
                               
                            </div>
                        </div>
                    </div>
                    {/* Session Intent */}
                    <div className="dark-card-blue mobile-card-blue rounded-[10px] p-4 relative  shadow-xl ">
                        <div className='flex justify-between' style={{ height: '21px', width: '100%', margin: '0px', alignItems: 'flex-start' }}>
                            <div className='flex flex-col' style={{ height: '20%', display: 'flex' }}>
                                <span className="blue-card-text mobile-blue-card-text font-p-medium text-base " style={{ lineHeight: '20.628px' }}>Session Intent</span>
                                <div className='flex blue-card-text mobile-blue-card-text font-p-small gap-2'>
                                    <span className='pl-1'>{refreshing && !loading && (<SpinnerMin />)}</span>
                                    {loading && (
                                        <SpinnerMin />
                                    )}
                                    <span>
                                        <div className="pl-1 flex items-center gap-1">
                                            <div
                                                className={` blue-card-text mobile-blue-card-text transition-opacity duration-1000 ${refreshVisible ? 'opacity-100' : 'opacity-0'
                                                    } ${isHeartbeat ? 'heartbeat' : ''}`}
                                            >
                                                {refreshingMsg}
                                            </div>
                                        </div>
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div id="chart" className='pieChart' style={{ width: '100%', height: 'calc(100% - 21px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <DynamicReactApexChart options={options as ApexOptions} series={series} type="donut" />
                        </div>
                        <div style={{
                            position: 'absolute',
                            top: '45%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            zIndex: '999',
                            textAlign: 'center'
                        }}>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <span className="font-p-small blue-card-text mobile-blue-card-text" >{total}</span>
                                <span className="font-p-small blue-card-text mobile-blue-card-text" >Total</span>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Second row: 2 column structure */}

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 desktop-padding pb-6" style={{ height: '100%' }}>
                    <div className="lg:col-span-3 flex flex-col gap-4 h-full">
                        <div className="rounded-lg shadow p-4 dark-card ">
                            <div className="flex flex-col">
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                                    <span className="flex gap-2 items-center font-p-large text-color font-medium mb-4 sm:mb-0">History
                                        <div className='flex font-p-small gap-2'>
                                            {chartRefreshing && !chartLoading && (<SpinnerMin />)}
                                            {chartLoading && (<SpinnerMin />)}
                                            <div
                                                className={`text-color text-green-600 transition-opacity duration-1000 ${chartRefreshVisible ? 'opacity-100' : 'opacity-0'
                                                    } ${isChartHeartbeat ? 'heartbeat' : ''}`}
                                            >
                                                {chartRefreshingMsg}
                                            </div>
                                        </div>
                                    </span>
                                    <div className="flex flex-col sm:flex-row sm:items-center">
                                        <div className="mb-2 sm:mb-0 sm:mr-4">
                                            <div className="relative text-left flex items-center justify-between sm:justify-start gap-2" ref={dropdownRef}>
                                                <span className="text-color font-p-small font-medium">Location: {selectedLocation}</span>
                                                <div onClick={() => setDropdownOpen(!dropdownOpen)}>
                                                    <img
                                                        loading="lazy"
                                                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                        className="shrink-0 aspect-square w-[17px] cursor-pointer"
                                                        alt="Dropdown"
                                                    />
                                                </div>
                                                {dropdownOpen && (
                                                    <div className="origin-top-right z-50 absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 top-[20px]">
                                                        <div className="py-1 button-text-color" role="menu" aria-orientation="vertical" aria-labelledby="dropdown-button bg-[#F9FAFA]" style={{ boxShadow: '0px 7.678px 14.716px 0px rgba(62, 63, 122, 0.04)' }}>
                                                            {chartLocations.map((location, index) =>
                                                                location.id !== locationId && (
                                                                    <span
                                                                        key={location.id}
                                                                        className={`block button-text-color px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer ${index !== chartLocations.length - 1 ? 'border-b border-gray-400' : ''}`}
                                                                        role="menuitem"
                                                                        onClick={() => handleLocationSelect(location)}
                                                                    >
                                                                        {location.name}
                                                                    </span>
                                                                ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        <div>
                                            <button onClick={toggleMode} className="bg-[#B5D7D1] p-[8px] w-full sm:w-24 button-border-radius button-shadow">
                                                <span className="button-text-color px-3 py-2 font-button">{currentMode}</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div className='flex flex-wrap gap-[30px] mt-[20px]'>
                                    <div>
                                        <div className='flex gap-[5px] items-center'>
                                            <LeaderboardIcon className='graph-icon-color' />
                                            <span className="text-color font-p-large font-family font-semibold text-base leading-[21.449px]">{formatNumber(totalMinutesSaved)}</span>
                                        </div>
                                        <span className="font-p-small text-color leading-6">Total Calls</span>
                                    </div>
                                    <div>
                                        <div className='flex gap-[5px] items-center'>
                                            <LeaderboardIcon className='graph-icon-color' />
                                            <span className="text-color font-p-large font-semibold font-family leading-tight">{formatNumber(totalReservations)}</span>
                                        </div>
                                        <span className="font-p-small text-color leading-6">Reservations Booked</span>
                                    </div>
                                </div>
                            </div>
                            <DynamicChart viewMode={currentMode} venueId={locationId ? locationId : ''} />
                        </div>
                        <div className="rounded-lg shadow p-4 dark-card">
                            <div className="heading flex">
                                <span
                                    className=" text-base font-semibold text-color"
                                    style={{ fontSize: "16px", lineHeight: "15.747px", textTransform: "capitalize" }}
                                >
                                    Sessions
                                </span>
                                <div className='font-p-small flex gap-2 pl-2'>
                                    {tableloading && (
                                        <SpinnerMin />
                                    )}
                                    <span>
                                        <div className="pl-2 flex items-center gap-1">
                                            <div
                                                className={` text-color transition-opacity duration-1000 ${tableRefreshVisible ? 'opacity-100' : 'opacity-0'
                                                    } ${isHeartbeat ? 'heartbeat' : ''}`}
                                            >
                                                {tableRefreshingMsg}
                                            </div>
                                        </div>
                                    </span>
                                </div>
                            </div>
                            <div className="content h-[auto] mt-[20px]">
                                <div className="table-responsive" style={{ overflowX: "auto" }}>
                                    <table className="w-full textThemeColor" style={{ borderBottom: "2px solid #C2C9D1", minWidth: "600px", borderCollapse: "separate", borderSpacing: "0 10px" }}>
                                        <thead className="text-center border-b-2 border-gray-300">
                                            <tr>
                                                <th className="text-color text-center font-p-small font-semibold p-2">Intent</th>
                                                <th className="text-color text-center font-p-small font-semibold p-2">Name</th>
                                                <th className="text-color text-center font-p-small font-semibold p-2">Call Time</th>
                                                <th className="text-color text-center font-p-small font-semibold p-2">Phone Number</th>
                                                <th className="text-color text-center font-p-small font-semibold p-2">Status</th>
                                                <th className="text-color text-center font-p-small font-semibold p-2">Type</th>
                                                <th className="text-color text-center font-p-small font-semibold p-2">Duration</th>
                                                <th className="text-color text-center font-p-small font-semibold p-2">Location</th>
                                                <th className="text-color text-center font-p-small font-semibold p-2">Transcript</th>
              
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {pagedData.map((item: Session, index) => (
                                                <tr key={index} className="text-center">
                                                    <td className="py-3 px-2 text-center">
                                                        <div className="flex justify-center items-center">
                                                            <div className='flex-shrink-0' style={{ width: '40px', height: '40px' }}>
                                                                <div
                                                                    className='w-full h-full flex items-center justify-center rounded p-2'
                                                                    style={{ backgroundColor: getSessionBackgroundColor(getSessionIcon(item.intent)) }}
                                                                >
                                                                    <Image
                                                                        src={getSessionIcon(item.intent)}
                                                                        alt="icon"
                                                                        width={24}
                                                                        height={24}
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="py-3 px-2 text-color font-p-small" style={{ fontWeight: "500" }}>
                                                        {item.name ? item.name : 'No Name'}
                                                    </td>
                                                    <td className="py-3 px-2 text-color font-p-small" style={{ fontWeight: "500" }}>
                                                        {formatCallTime(item.startAt)}
                                                    </td>
                                                    <td className="py-3 px-2 text-color font-p-small" style={{ fontWeight: "500" }}>
                                                        {item.phoneCalls && item.phoneCalls.length > 0 ? item.phoneCalls[0].phoneFromFormatted : 'No Phone #'}
                                                    </td>
                                                    <td className="py-3 px-2 text-color font-p-small" style={{ fontWeight: "500", color: item.active == 1 ? "#1FBF75" : "button-text-color" }}>
                                                        {item.active == 1 ? "Active" : "Completed"}
                                                    </td>
                                                    <td className="text-color font-p-small" style={{
                                                        fontWeight: "500",
                                                        verticalAlign: "middle",
                                                        height: "50px"
                                                    }}>
                                                        <div className="flex justify-center items-center h-full">
                                                            { item.type === 'phoneCall' && <Image src={CallReceived} alt={"Phone Call" } /> }
                                                            { item.type !== 'phoneCall' && <Image src={sms} alt={"Text"} /> }
                                                        </div>
                                                    </td>
                                                    <td className="py-3 px-2 text-color font-p-small" style={{ fontWeight: "500" }}>
                                                        {item.phoneCalls && item.phoneCalls.length > 0
                                                            ? formatDuration(item.phoneCalls[0].duration)
                                                            : 'N/A'}
                                                    </td>
                                                    <td className="py-3 px-2 text-color font-p-small" style={{ fontWeight: "500" }}>
                                                        {getVenueName(item.venueId)}
                                                    </td>
                                                    <td className="py-3 px-2 text-color font-p-small" style={{ fontWeight: "500" }}>
                                                        <button className="text-color font-p-small" onClick={() => handleViewClick(item)}>{selectedSession?.id == item.id && messagesLoading ? 'loading...' : 'View'}</button>
                                                    </td>
                                                    
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                <Pagination
                                    className="pagination-bar flex justify-center text-color mt-[10px]"
                                    count={Math.ceil(recentInteractionsData.length / PageSize)}
                                    page={currentPage}
                                    onChange={handleChangePage}
                                />
                                <div id="modal-root"></div>
                                <CustomModal
                                    isOpen={openDialog}
                                    onClose={handleCloseDialog}
                                    summary={selectedSession?.summary}
                                    title={getSessionHeader()}
                                    showLogs={showLogs}
                                    location={selectedSession?.venue?.name}
                                    onShowLogsChange={setShowLogs} // Update state when checkbox toggles
                                >
                                    <div className="relative flex-grow flex flex-col space-y-4">
                                        {/* Scrollable Messages */}
                                        <div className="flex-grow overflow-y-auto space-y-4">
                                            {messagesLoading && <Spinner size="medium" />}
                                            {!messagesLoading && messages.length == 0 && <p> No Messages to show</p>}
                                            {!messagesLoading && messages.length > 0 &&
                                                messages
                                                    .filter((msg) => showLogs || msg.type !== "log") // Filter based on Show Logs
                                                    .map((message, index) => (
                                                        <div
                                                            key={index}
                                                            className={`flex flex-col ${
                                                                message.role === "user" ? "items-start" : "items-end"
                                                            }`}
                                                        >
                                                            <div className={"max-w-[60%]"} style={{ width: "auto" }}>
                                                                <div
                                                                    className={`p-[14px] break-words ${
                                                                        message.role === "user"
                                                                            ? "bg-[#2B3E50] text-[#fff] footnote-large leading-5 rounded-tl-lg rounded-tr-lg rounded-br-lg alternate-text-color"
                                                                            : "bg-[#B5D7D1] text-[#262626] footnote-large leading-5 rounded-tl-lg rounded-tr-lg rounded-bl-lg button-text-color"
                                                                    }`}
                                                                >
                                                                    {message.text}
                                                                </div>
                                                                <div
                                                                    className={`font-p-small ${
                                                                        message.role === "user"
                                                                            ? "text-[#262626]"
                                                                            : "text-[#262626] items-start"
                                                                    } mt-1`}
                                                                >
                                                                    <div className="flex gap-1 text-color footnote-small">
                                                                        {message.role === "log" &&
                                                                            `Logged at ${message.createdAtFormatted}`}
                                                                        {message.role === "user" &&
                                                                            `User at ${message.createdAtFormatted}`}
                                                                        {message.role === "assistant" &&
                                                                            `Jīnnī System Assistance at ${message.createdAtFormatted}`}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                        </div>
                                    </div>
                                </CustomModal>
                            </div>
                        </div>
                    </div>
                    <div className="lg:col-span-1 h-full shadow-xl rounded-[10px] mobile-scroll">
                        <div className="shadow-xl rounded-[10px] p-4 dark-card h-[100%] flex flex-col mobile-scroll">
                            <div className='ml-[10px] dashboard-card-title mb-4'>
                                <span className="text-color font-p-medium font-medium">Recent Outcomes</span>
                            </div>
                            <div className="flex justify-around border-b-2 border-lightgray mb-4">
                                <span
                                    className={`border-b-2 border-solid border-lightgray px-2 py-1 cursor-pointer text-color ${selectedOption === 'Reservations' ? 'text-color border-[#2E746E]' : 'text-color'}`}
                                    onClick={() => handleOptionClickReservations('Reservations')}
                                    style={{ fontSize: '13px', fontWeight: '500', position: 'relative', top: '1.7px' }}
                                >
                                    Reservations
                                </span>
                                <span
                                    className={`border-b-2 border-solid border-lightgray px-2 py-1 cursor-pointer text-color ${selectedOption === 'Events' ? 'text-color border-[#2E746E]' : 'text-color'}`}
                                    onClick={() => handleOptionClickReservations('Events')}
                                    style={{ fontSize: '13px', fontWeight: '500', position: 'relative', top: '1.7px' }}
                                >
                                    Events
                                </span>
                                <span
                                    className={`border-b-2 border-solid border-lightgray px-2 py-1 cursor-pointer text-color ${selectedOption === 'Operations' ? 'text-color border-[#2E746E]' : 'text-color'}`}
                                    onClick={() => handleOptionClickReservations('Operations')}
                                    style={{ fontSize: '13px', fontWeight: '500', position: 'relative', top: '1.7px' }}
                                >
                                    Operations
                                </span>
                            </div>
                            <div className='flex-grow overflow-y-auto'>
                                <div className='p-[10px] gap-[20px]'>
                                    {selectedOption != 'Reservations' &&  (
                                        <PaginatedList data={getDataToDisplay()} selectedOption={selectedOption}/>
                                    )}
                                    {selectedOption == 'Reservations' && (
                                        <PaginatedReservationsList data={getDataToDisplay()} />
                                    )}
                                </div>
                          </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='ml-[20px] gap-[20px] flex p-[10px] mt-[20px]' style={{ height: '60px' }}>
                <span className="text-color font-p-small font-normal">Privacy Policy</span>
                <span className="text-color font-p-small font-normal">Terms of Use</span>
            </div>
        </div>
    );
}