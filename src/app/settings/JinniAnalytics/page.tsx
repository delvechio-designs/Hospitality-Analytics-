'use client'
import './jinniAnalytics.css';
import Image from 'next/image';
import dropDownArrow from '../../../assets/dropDownArrow.svg';
import rightTick from '../../../assets/rightTick.svg';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { Pagination } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import React from 'react';
import reservationsImg from '../../../assets/recentReservation.svg';
import ReservationChanged from '../../../assets/reservationChanged.svg';
import ReservationCanceled from '../../../assets/reservationCanceled.svg';
import ReservationRequestIssue from '../../../assets/reservationRequestIssue.svg';
import EventConfirmed from '../../../assets/eventConfirmed.svg';
import '../../theme.scss';


const tableData = [
    { type: 'Call', name: 'Kevin Klein', phoneNumber: '123-456-7890', status: 'Completed', intent: 'Reservation', duration: '5 min', callTime: '10:00 AM', location: 'Toca Madera Las Vegas', transcript: 'View' },
    { type: 'Message', name: 'Sarah Johnson', phoneNumber: '987-654-3210', status: 'Active', intent: 'Inquiry', duration: '10 min', callTime: '11:00 AM', location: 'Toca Madera Las Vegas', transcript: 'View' },
    { type: 'Call', name: 'Emily Davis', phoneNumber: '555-123-4567', status: 'Pending', intent: 'Feedback', duration: '3 min', callTime: '12:00 PM', location: 'Toca Madera Las Vegas', transcript: 'View' },
    { type: 'Email', name: 'Michael Brown', phoneNumber: '111-222-3333', status: 'Completed', intent: 'Reservation', duration: '7 min', callTime: '01:00 PM', location: 'Toca Madera Las Vegas', transcript: 'View' },
    { type: 'Message', name: 'Laura Wilson', phoneNumber: '444-555-6666', status: 'Pending', intent: 'Inquiry', duration: '6 min', callTime: '02:00 PM', location: 'Toca Madera Las Vegas', transcript: 'View' },
    { type: 'Call', name: 'David Taylor', phoneNumber: '777-888-9999', status: 'Completed', intent: 'Feedback', duration: '4 min', callTime: '03:00 PM', location: 'Toca Madera Las Vegas', transcript: 'View' },
    { type: 'Message', name: 'Jessica Martinez', phoneNumber: '000-111-2222', status: 'Active', intent: 'Reservation', duration: '12 min', callTime: '04:00 PM', location: 'Toca Madera Las Vegas', transcript: 'View' },
    { type: 'Call', name: 'John Doe', phoneNumber: '333-444-5555', status: 'Pending', intent: 'Inquiry', duration: '9 min', callTime: '05:00 PM', location: 'Toca Madera Las Vegas', transcript: 'View' },
    { type: 'Email', name: 'Sophia White', phoneNumber: '666-777-8888', status: 'Completed', intent: 'Feedback', duration: '8 min', callTime: '06:00 PM', location: 'Toca Madera Las Vegas', transcript: 'View' },
    { type: 'Call', name: 'Chris Green', phoneNumber: '999-000-1111', status: 'Active', intent: 'Reservation', duration: '11 min', callTime: '07:00 PM', location: 'Toca Madera Las Vegas', transcript: 'View' }
];

const reservationsData = [
    { text1: 'Kevin Klein • 20 Top', text2: '7:30PM • Toca Madera Las Vegas' },
    { text1: 'Sarah Johnson • 5 Top', text2: '8:00PM • Toca Madera Las Vegas' },
    { text1: 'Emily Davis • 10 Top', text2: '6:30PM • Toca Madera Las Vegas' },
    { text1: 'Michael Brown • 15 Top', text2: '9:00PM • Toca Madera Las Vegas' },
    { text1: 'Laura Wilson • 8 Top', text2: '7:00PM • Toca Madera Las Vegas' },
    { text1: 'David Taylor • 12 Top', text2: '6:00PM • Toca Madera Las Vegas' },
    { text1: 'Jessica Martinez • 6 Top', text2: '8:30PM • Toca Madera Las Vegas' },
    { text1: 'John Doe • 4 Top', text2: '5:30PM • Toca Madera Las Vegas' },
    { text1: 'Sophia White • 10 Top', text2: '9:30PM • Toca Madera Las Vegas' },
    { text1: 'Chris Green • 7 Top', text2: '8:45PM • Toca Madera Las Vegas' }
];

const locations = ['Toca Madera West Hollywood', 'Toca Madera Scottsdale', 'Toca Madera Las Vegas', 'Casa Madera West Hollywood', 'Meduza New York'];

export default function Page() {

    // location
    const [selectedLocation, setSelectedLocation] = useState('Toca Madera Las Vegas');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const toggleDropdown = () => {
        setIsDropdownOpen(prevState => !prevState);
    };

    const handleLocationSelect = (location :any) => {
        setSelectedLocation(location);
        setIsDropdownOpen(false);
    };

    useEffect(() => {
        const handleClickOutside = (event : any) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);


    // table
    const [currentPage, setCurrentPage] = React.useState(1);
    const PageSize = 3;

    const handleChangePage = (event: any, newPage: any) => {
        setCurrentPage(newPage);
    };

    const slicedData = tableData.slice((currentPage - 1) * PageSize, currentPage * PageSize);

    const getIcon = (type: any) => {
        if (type === 'Call') {
            return '📞';
        } else if (type === 'Message') {
            return '✉️';
        } else if (type === 'Email') {
            return '📧';
        }
        return '';
    };

    const notifications = [
        { title: 'Reservation Confirmed', description: 'Kevin Klein • 20 Top, 06/14/24, Toca Madera New York' },
        { title: 'Reservation Changed', description: 'Sarah Johnson • 5 Top, 06/15/24, Toca Madera Chicago' },
        { title: 'Reservation Canceled', description: 'Emily Davis • 4 Top, 06/16/24, Toca Madera Los Angeles' },
        { title: 'Reservation Request Issue', description: 'Michael Brown • 10 Top, 06/17/24, Toca Madera San Francisco' },
        { title: 'Event Confirmed', description: 'Laura Wilson • 2 Top, 06/18/24, Toca Madera Miami' },
        { title: 'Reservation Confirmed', description: 'David Taylor • 6 Top, 06/19/24, Toca Madera Houston' },
        { title: 'Reservation Changed', description: 'Jessica Martinez • 8 Top, 06/20/24, Toca Madera Boston' },
        { title: 'Reservation Canceled', description: 'John Doe • 12 Top, 06/21/24, Toca Madera Seattle' },
        { title: 'Reservation Request Issue', description: 'Sophia White • 7 Top, 06/22/24, Toca Madera Denver' },
        { title: 'Event Confirmed', description: 'Chris Green • 3 Top, 06/23/24, Toca Madera Atlanta' }
    ];


    return (
        <>
            <div className="main w-100 p-4">
                <div className="head">
                    <div>
                        <span className="hostConsole">Host Console</span>
                    </div>
                    <div className="head-location-content relative">
                        <span className='location'>Location: </span>
                        <span className='locations' onClick={toggleDropdown}>{selectedLocation}</span>
                        <Image src={dropDownArrow} alt="Dropdown Arrow" className='img-dropDown cursor-pointer' onClick={toggleDropdown} />
                        {isDropdownOpen && (
                            <div ref={dropdownRef} className="dropdown absolute mt-2 bg-white text-black rounded-md shadow-lg" style={{ position: 'absolute', top: '100%', right: '0%' }}>
                                {locations.map((location, index) => (
                                    <div key={index} className='dropdown-item px-4 py-2 hover:bg-gray-200 cursor-pointer' onClick={() => handleLocationSelect(location)}>
                                        {location}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
                <div className="content flex w-100 content">
                    {/* Left Content */}

                    <div className="leftContent flex flex-col w-70 content-left">
                        <div className='leftContent-first'>
                            {/* Head */}
                            <div className="content-left-head">
                                <span className='content-left-head-text1'>Host Notifications</span>
                                <span className='content-left-head-text2'>Lorem ipsum dolor sit amet, consectetur</span>
                            </div>
                            {/* map */}
                            <div className='host-map-main-left contentHost'>
                                {notifications.map((notification, index) => (
                                    <div key={index} className='notification-main'>
                                        <div className='notification-left'>
                                            <div className="notification-left-img">
                                                <Image src={reservationsImg} alt="" />
                                            </div>
                                            <div className="notification-left-data-right">
                                                <div className='flex'>
                                                    <span className='hostnotification-left-data-right-text1'>{notification.title}</span>
                                                    <div className='flex pl-[10px] gap-[10px]'>
                                                        {notification.title === 'Reservation Confirmed' && (
                                                            <>
                                                                <span className='fish'>Fish</span>
                                                                <span className='anniversary'>Anniversary</span>
                                                            </>
                                                        )}
                                                        {notification.title === 'Reservation Changed' && (<span className='specialRequest'>Special Request</span>)}
                                                        {notification.title === 'Reservation Canceled' && (<span className='vip'>VIP</span>)}
                                                        {notification.title === 'Event Confirmed' && (<span className='alertGM'>Alert GM</span>)}
                                                    </div>
                                                </div>
                                                <div><span className='hostnotification-left-data-right-text2'>{notification.description}</span></div>
                                            </div>
                                        </div>
                                        <div className="notification-right">
                                            <Image src={rightTick} alt="" />
                                            <span>Mark complete</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        {/* Table */}
                        <div className='leftContent-second'>
                            <div className='host-table-head'>
                                <span>Relevant Interactions</span>
                            </div>
                            <table className='host-table w-100 mt-[20px] ' >
                                <thead className="text-center border-b-2 border-[#1B1B1B] ">
                                    <tr>
                                        <th className="host-table-head">Type</th>
                                        <th className="host-table-head">Name</th>
                                        <th className="host-table-head">Call Time</th>
                                        <th className="host-table-head">Phone Number</th>
                                        <th className="host-table-head">Status</th>
                                        <th className="host-table-head">Intent</th>
                                        <th className="host-table-head">Duration</th>
                                        <th className="host-table-head">Location</th>
                                        <th className="host-table-head">Transcript</th>
                                        <th className="host-table-head"></th>
                                    </tr>
                                </thead>
                                <tbody style={{textAlign:'center'}}>
                                    {slicedData.map((item: any, index) => (
                                        <tr key={index}>
                                            <td className={`py-3 text-sm font-sm ${item.status === 'Completed' || item.status === 'Active' ? 'text-green-500' : ''}`}>{getIcon(item.type)}</td>
                                            <td className="host-table-data">{item.name}</td>
                                            <td className="host-table-data">{item.callTime}</td>
                                            <td className="host-table-data">{item.phoneNumber}</td>
                                            <td className={`py-3 text-sm font-sm ${item.status === 'Completed' || item.status === 'Active' ? 'text-green-500' : ''}`}>  {item.status}</td>
                                            <td className="host-table-data">{item.intent}</td>
                                            <td className="host-table-data">{item.duration}</td>
                                            <td className="host-table-data">{item.location}</td>
                                            <td className="host-table-data"><button className="host-table-data">View</button></td>
                                            <td className="host-table-data"><MoreHorizIcon /></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table >
                            <Pagination
                                className="pagination-bar flex justify-center border-t-2 border-[#1B1B1B]"
                                count={Math.ceil(tableData.length / PageSize)}
                                page={currentPage}
                                onChange={handleChangePage}
                            />
                        </div>
                    </div>



                    {/* Right Content */}
                    <div className="content-right">
                        <div className="rightContent-first">
                            <div className="rightContent-first-head">
                                <span>Upcoming Reservations</span>
                            </div>
                            <div className='host-map-main-right-first contentHost'>
                                {reservationsData.map((item, index) => (
                                    <div key={index} className='host-reservations-main'>
                                        <div className='host-reservations-left'>
                                            <div className="host-reservations-left-img">
                                                <Image src={reservationsImg} alt="" />
                                            </div>
                                            <div className="host-reservations-left-data-right">
                                                <div className='flex'>
                                                    <span className='host-reservations-text1'>{item.text1}</span>
                                                    <div className='flex pl-[10px] gap-[10px]'>
                                                        {item.text1 === 'Kevin Klein • 20 Top' && (
                                                            <>
                                                                <span className='fish'>Fish</span>
                                                                <span className='anniversary'>Anniversary</span>
                                                            </>
                                                        )}
                                                        {item.text1 === 'Sarah Johnson • 5 Top' && (<span className='specialRequest'>Special Request</span>)}
                                                        {item.text1 === 'Emily Davis • 10 Top' && (<span className='vip'>VIP</span>)}
                                                        {item.text1 === 'Michael Brown • 15 Top' && (<span className='alertGM'>Alert GM</span>)}
                                                    </div>
                                                </div>
                                                <div><span className='host-reservations-text2'>{item.text2}</span></div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="rightContent-second">
                            <div className="rightContent-second-head">
                                <span>Upcoming Events</span>
                            </div>
                            <div className='host-map-main-right-second contentHost'>
                                {reservationsData.map((item, index) => (
                                    <div key={index} className='host-Upcoming-main'>
                                        <div className='host-Upcoming-left'>
                                            <div className="host-Upcoming-left-img">
                                                <Image src={reservationsImg} alt="" />
                                            </div>
                                            <div className="host-Upcoming-left-data-right">
                                                <div className='flex'>
                                                    <span className='host-Upcoming-text1'>{item.text1}</span>
                                                    <div className='flex pl-[10px] gap-[10px]'>
                                                        {item.text1 === 'Kevin Klein • 20 Top' && (
                                                            <> <span className='fish'>Fish</span>
                                                                <span className='anniversary'>Anniversary</span>
                                                            </>
                                                        )}
                                                        {item.text1 === 'Sarah Johnson • 5 Top' && (<span className='specialRequest'>Special Request</span>)}
                                                        {item.text1 === 'Emily Davis • 10 Top' && (<span className='vip'>VIP</span>)}
                                                        {item.text1 === 'Michael Brown • 15 Top' && (<span className='alertGM'>Alert GM</span>)}
                                                    </div>
                                                </div>
                                                <div><span className='host-Upcoming-text2'>{item.text2}</span></div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
                {/* Bottom Content */}
                <div className="bottom">
                    <div className='ml-[20px] gap-[20px] pt-[20px] flex'>
                        <span className="host-bottom-text">Privacy Policy</span>
                        <span className="host-bottom-text">Terms of Use</span>
                    </div>
                </div>
            </div>
        </>
    );
}
