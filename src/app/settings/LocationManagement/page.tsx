'use client'


import React, { useState } from 'react';
import axiosInterceptor from "@/interceptors/axiosInterceptor";
import { useEffect, useRef} from "react";
import { useRouter, useSearchParams } from "next/navigation";
import circleSVG from '../../../assets/circle.svg';
import assistance from '../../../assets/assistance.svg';
import dropDown from '../../../assets/dropDown.svg';
import Image from "next/image";
import plus from '../../../assets/plus.svg';
import exclamationMenu from '../../../assets/exclamation-Menu.svg'
import { Spa } from "@mui/icons-material";

interface CheckedItems {
    selectAll: boolean;
    primeKansasCity: boolean;
    tocaMaderaHouston: boolean;
    tocaMaderaLasVegas: boolean;
    tocaMaderaMiami: boolean;
    tocaMaderaWestHollywood: boolean;
}


export default function Page() {
        // Move all the state and functions related to location management here

    const router = useRouter();
    const dropdownRef = useRef<HTMLDivElement>(null);
    const searchParams = useSearchParams();

    const [accountData, setAccountData] = useState<any[]>([])
    const [venuesD, setVenues] = useState<any[]>([])
    const [venueDetailsData, setVenueDetailsData] = useState<any[]>([])

    async function getVenus() {
        try {
            const dRef = await axiosInterceptor.get("/venues");
            setVenues(dRef.data.venueData.venues);
            setVenueDetailsData(dRef.data.venueDetailsData.venue);
            setAccountData(dRef.data.accountData.result.accounts);
        } catch (error) {
            console.error("Error fetching venues", error);
        }
    }

    // Dropdown
    const [selectedValueDropDown, setSelectedValueDropDown] = useState('Tocaya');
    const [isOpenDropDown, setIsOpenDropDown] = useState(false);

    const toggleDropdownBilling = () => {
        setIsOpenDropDown(!isOpenDropDown);
    };

    const handleOptionClickDropDown = (value: any) => {
        setSelectedValueDropDown(value);
        setIsOpenDropDown(false);
    };

    // Routing

    const currentType = searchParams.get('type') || 'Locations';

    const [activeTab, setActiveTab] = useState(currentType);

    const innerTabs = ['Locations', 'Billing', 'Integrations'];

    const handleTabClick = (tab: string) => {
        try {
            setActiveTab(tab);
            router.push(`/settings/LocationManagement?type=${tab.toLowerCase()}`);
        } catch (error) {
            console.error("Error navigating to tab:", tab, error);
        }
    };

    useEffect(() => {
        const capitalizedType = currentType.charAt(0).toUpperCase() + currentType.slice(1);
        if (innerTabs.includes(capitalizedType)) {
            setActiveTab(capitalizedType);
        } else {
            console.warn(`Unknown type: ${currentType}`);
        }

        getVenus();

        const handleClickOutside = (event: any) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpenDropDown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [currentType]);

    // billing 
    const [activeBilling, setActiveBilling] = useState('Plan Information');
    const billingTabs = ['Plan Information', 'Payment History', 'Billing Profiles'];

    // ProgressBar

    const [daysCompleted, setDaysCompleted] = useState(16);
    const totalDays = 30;

    const progressPercentage = (daysCompleted / totalDays) * 100;


    // Drop down Billing - Plan Information

    const [isContentVisible, setContentVisible] = useState(false);

    const handleDropdownClick = () => {
        setContentVisible(!isContentVisible);
    };

    // Drop Down Billing -Plan Information Primary Billing
    const [isPrimaryBilling, setPrimaryBilling] = useState(false)

    const handleDropDownClickPrimaryBilling = () => {
        setPrimaryBilling(!isPrimaryBilling)
    }

    // table data
    const tableData = [
        { date: '09 Apr, 2023', time: '11:38PM', description: 'Monthly sub...', billingProfile: '1587 Prime - Kansas City', amount: '$89.99', status: 'Paid', invoice: 'PDF' },
        { date: '10 Apr, 2023', time: '01:20PM', description: 'Annual fee...', billingProfile: 'Casa Madera - San Francisco', amount: '$120.00', status: 'Unpaid', invoice: 'PDF' },
        { date: '11 Apr, 2023', time: '09:45AM', description: 'Service charge...', billingProfile: 'Toca Madera - Los Angeles', amount: '$45.50', status: 'Change', invoice: 'PDF' },
        { date: '12 Apr, 2023', time: '03:15PM', description: 'Monthly subscription...', billingProfile: 'Sparrow Italia - New York', amount: '$75.00', status: 'Paid', invoice: 'PDF' },
        { date: '13 Apr, 2023', time: '10:00AM', description: 'Annual renewal...', billingProfile: 'Meduza Mediterrania - Miami', amount: '$150.00', status: 'Unpaid', invoice: 'PDF' },
        { date: '14 Apr, 2023', time: '02:30PM', description: 'Extra service charge...', billingProfile: '1587 Prime - Kansas City', amount: '$55.00', status: 'Change', invoice: 'PDF' },
        { date: '09 Apr, 2023', time: '11:38PM', description: 'Monthly sub...', billingProfile: '1587 Prime - Kansas City', amount: '$89.99', status: 'Paid', invoice: 'PDF' },
        { date: '10 Apr, 2023', time: '01:20PM', description: 'Annual fee...', billingProfile: 'Casa Madera - San Francisco', amount: '$120.00', status: 'Unpaid', invoice: 'PDF' },
        { date: '11 Apr, 2023', time: '09:45AM', description: 'Service charge...', billingProfile: 'Toca Madera - Los Angeles', amount: '$45.50', status: 'Change', invoice: 'PDF' },
        { date: '12 Apr, 2023', time: '03:15PM', description: 'Monthly subscription...', billingProfile: 'Sparrow Italia - New York', amount: '$75.00', status: 'Paid', invoice: 'PDF' },
        { date: '13 Apr, 2023', time: '10:00AM', description: 'Annual renewal...', billingProfile: 'Meduza Mediterrania - Miami', amount: '$150.00', status: 'Unpaid', invoice: 'PDF' },
        { date: '14 Apr, 2023', time: '02:30PM', description: 'Extra service charge...', billingProfile: '1587 Prime - Kansas City', amount: '$55.00', status: 'Change', invoice: 'PDF' },
    ];

    const getStatusStyle = (status: any) => {
        switch (status) {
            case 'Paid':
                return 'bg-[#CFF1E6] text-[#11B981]';
            case 'Unpaid':
                return 'bg-[#F9D2DA] text-[#E11D48]';
            case 'Change':
                return 'bg-[#FFB2A4] text-[#2B3E50]';
            default:
                return 'bg-[#E9ECEF] text-[#6C757D]';
        }
    };

    // const [expandedConcept, setExpandedConcept] = useState<number | null>(null);

    // const handleDropdownClick1 = (index: number) => {
    //     if (expandedConcept === index) {
    //         setExpandedConcept(null);
    //     } else {
    //         setExpandedConcept(index);
    //     }
    // };


    // Dropdown
    const [isOpen, setIsOpen] = useState(false);
    const [selectedValue, setSelectedValue] = useState('Tocaya');

    const toggleDropdown = () => {
        setIsOpen(!isOpen);
    };

    const handleOptionClick = (value: any) => {
        setSelectedValue(value);
        setIsOpen(false);
    };

    // Dailog
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Function to open the modal
    const openModal = () => {
        setIsModalOpen(true);
    };

    // Function to close the modal
    const closeModal = () => {
        setIsModalOpen(false);
    };

    const concepts = [
        {
            "name": "Toca Madera Houston",
            "contact": {
                "primaryContact": "John Smith, COO",
                "address": "12833 Ventura Blvd. #165 Studio City, CA 91604",
                "phoneNumber": "(818) 873-3080",
                "website": "tocamadera.com",
                "dayMenu": "tocamadera.com/day-menu",
                "nightMenu": "tocamadera.com/night-menu"
            }
        },
        {
            "name": "Toca Madera Las Vegas",
            "contact": {
                "primaryContact": "Emily Johnson, Manager",
                "address": "123 Oak St. Santa Monica, CA 90401",
                "phoneNumber": "(310) 555-1234",
                "website": "casamadera.com",
                "dayMenu": "casamadera.com/day-menu",
                "nightMenu": "casamadera.com/night-menu"
            }
        },
        {
            "name": "Toca Madera Miami",
            "contact": {
                "primaryContact": "Alexandre Dupont, Owner",
                "address": "789 Broad Ave. Miami, FL 33101",
                "phoneNumber": "(305) 987-6543",
                "website": "meduzamediterrania.com",
                "dayMenu": "meduzamediterrania.com/day-menu",
                "nightMenu": "meduzamediterrania.com/night-menu"
            }
        },
        {
            "name": "Toca Madera Scottsdale",
            "contact": {
                "primaryContact": "Michelle Brown, Chef",
                "address": "456 Main St. Chicago, IL 60601",
                "phoneNumber": "(312) 555-7890",
                "website": "1587prime.com",
                "dayMenu": "1587prime.com/day-menu",
                "nightMenu": "1587prime.com/night-menu"
            }
        },
        {
            "name": "Toca Madera West Hollywood",
            "contact": {
                "primaryContact": "Giuseppe Rossi, Director",
                "address": "567 Via Roma, Rome 00100",
                "phoneNumber": "+39 06 1234567",
                "website": "sparrowitalia.com",
                "dayMenu": "sparrowitalia.com/day-menu",
                "nightMenu": "sparrowitalia.com/night-menu"
            }
        }
    ];

    const [expandedConcept, setExpandedConcept] = useState(null);

    const handleDropdownClickLocation = (index: any) => {
        if (expandedConcept === index) {
            setExpandedConcept(null);
        } else {
            setExpandedConcept(index);
        }
    };


    //Dropdown slide

    const [activeDataTabBorder, setActiveDataTabBorder] = useState('About')
    const menus = ['About', 'Contacts', 'Hours', 'Menus']


    // Menus Items
    const menuItems = [
        { title: 'Dinner', details: ['Sunday - Thursday | 4PM - 11PM', 'Friday & Saturday | 4PM - 1AM'] },
        { title: 'Weekend Brunch', details: ['Saturday & Sunday | 11AM - 4PM'] },
        { title: 'Happy Hour', details: ['Monday - Friday | 4PM - 6PM'] },
        { title: 'Toca Tuesday', details: ['All Hours on Tuesday'] },
        { title: 'Dessert', details: ['Always Available'] },
        { title: 'Taqueria', details: ['Always Available'] },
        { title: 'Cocktails', details: ['Always Available'] },
    ];

    // Hours Content

    const hoursData = [
        { day: 'Sunday', open: '9.00AM', close: '5.00PM' },
        { day: 'Monday', open: '9.00AM', close: '5.00PM' },
        { day: 'Tuesday', open: '9.00AM', close: '5.00PM' },
        { day: 'Wednesday', open: '9.00AM', close: '5.00PM' },
        { day: 'Thursday', open: '9.00AM', close: '5.00PM' },
        { day: 'Friday', open: '9.00AM', close: '5.00PM' },
        { day: 'Saturday', open: '9.00AM', close: '5.00PM' },
    ];

    // Dailog Box

    // Dailog
    const [isModalOpenUpgradePlan, setIsModalOpenUpgradePlan] = useState(false);
    const [isopenPaymentMethod, setPaymentMethod] = useState(false);
    const [isOpenEditBillingProfile, setOpenEditBillingProfile] = useState(false);
    const [isOpenNextEditingProfile, setOpenNextEditingProfile] = useState(false);
    const [isEditDailogOpen, setEditDailog] = useState(false);

    const openModalUpgradePlan = () => {
        setIsModalOpenUpgradePlan(true);
    };

    const openPaymentMethod = () => {
        setPaymentMethod(true);
    }

    const OpenEditBillingProfile = () => {
        setOpenEditBillingProfile(true);
    }

    const openNextEditingProfile = () => {
        setOpenNextEditingProfile(true);
    }

    const closeModalDailog = () => {
        setIsModalOpenUpgradePlan(false);
        setPaymentMethod(false);
        setOpenEditBillingProfile(false);
        setOpenNextEditingProfile(false);
        setEditDailog(false);
        setIsModalOpen(false);

    };

    const previous = () => {
        setOpenNextEditingProfile(false);
        setOpenEditBillingProfile(true);
    };

    const editDailogOpen = () => {
        setEditDailog(true);
    };

    // Card dropdown

    const cardOptions = ['Credit Card', 'Debit Card'];
    const [isCardOpen, setCardIsOpen] = useState(false);
    const [selectionCard, setSelectionCard] = useState('Credit Card');

    const dropDownCardClick = () => {
        setCardIsOpen(!isCardOpen);
    };

    const dropDownCardOptionClick = (option: any) => {
        setSelectionCard(option);
        setCardIsOpen(false);
    };

    // Check box

    const [checkedItems, setCheckedItems] = useState<CheckedItems>({
        selectAll: false,
        primeKansasCity: false,
        tocaMaderaHouston: false,
        tocaMaderaLasVegas: false,
        tocaMaderaMiami: false,
        tocaMaderaWestHollywood: false,
    });

    const handleSelectAllChange = () => {
        const newCheckedState = !checkedItems.selectAll;
        setCheckedItems({
            selectAll: newCheckedState,
            primeKansasCity: newCheckedState,
            tocaMaderaHouston: newCheckedState,
            tocaMaderaLasVegas: newCheckedState,
            tocaMaderaMiami: newCheckedState,
            tocaMaderaWestHollywood: newCheckedState,
        });
    };

    const handleCheckboxChange = (name: keyof CheckedItems) => {
        setCheckedItems(prevState => ({
            ...prevState,
            [name]: !prevState[name],
            selectAll: false,
        }));
    }

    //  Edit Dailog

    //Edit About

    const [inputValue, setInputValue] = useState('');
    const [suggestions, setSuggestions] = useState<string[]>([]);
    const allLocations = [
        'Toca Madera Houston 1755 Allen Pkwy, Suite 101, Houston TX 77019',
        'Toca Madera Las Vegas 3720 S Las Vegas Blvd South Unit 233, Las Vegas, NV 89158',
        'Toca Madera Miami',
        'Toca Madera Scottsdale 4736 N Goldwater Blvd, Scottsdale, AZ 85251',
        'Toca Madera West Hollywood 8450 West 3rd Street, Los Angeles, CA 90048',
        'Toca Madera New York 1234 5th Ave, New York, NY 10001',
        'Toca Madera San Francisco 567 Market St, San Francisco, CA 94105',
        'Toca Madera Chicago 789 W Madison St, Chicago, IL 60661',
    ];

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setInputValue(value);

        if (value.length > 0) {
            const filteredSuggestions = allLocations.filter(location =>
                location.toLowerCase().includes(value.toLowerCase())
            );
            setSuggestions(filteredSuggestions);
        } else {
            setSuggestions([]);
        }
    };

    const handleSuggestionClick = (suggestion: any) => {
        setInputValue(suggestion);
        setSuggestions([]);
    };

    //Edit Contacts

    const [editContactsDropdownHours, seteditContactsDropdownHours] = useState(null);

    const dropDownContactHours = (index: any) => {
        seteditContactsDropdownHours(editContactsDropdownHours === index ? null : index)
    }

    const editContacts = [
        { type: 'Primary Contact', name: 'John Smith, COO', phone: '+01234567890' },
        { type: 'Host Contact', name: 'Toca Madera WH Front Desk', phone: '+01234567890' },
        { type: 'Operations Contact', name: 'John Smith, COO', phone: '+01234567890' },
        { type: 'Event Contact', name: 'Jane Smith, Events Director', phone: '+01234567890' }
    ]

    //Edit Hours

    const scheduleDataHours = [
        { day: 'Monday', open: '9.00 AM', closed: '9.00 PM' },
        { day: 'Tuesday', open: '9.00 AM', closed: '9.00 PM' },
        { day: 'Wednesday', open: '9.00 AM', closed: '9.00 PM' },
        { day: 'Thursday', open: '9.00 AM', closed: '9.00 PM' },
        { day: 'Friday', open: '9.00 AM', closed: '9.00 PM' },
        { day: 'Saturday', open: '10.00 AM', closed: '8.00 PM' },
        { day: 'Sunday', open: '10.00 AM', closed: '9.00 PM' },
    ];

    //Edit menu

    const [editDropDownMenu, seteditDropDownMenu] = useState(null);

    const dropDownEditMenu = (index: any) => {
        seteditDropDownMenu(editDropDownMenu === index ? null : index)
    }

    const editMenu = [
        { type: 'Dinner', url: 'https://tocamadera.com/menus/west-hollywood?menu=dinner' },
        { type: 'Taqueria', url: 'https://tocamadera.com/menus/west-hollywood?menu=taqueria' },
        { type: 'Lunch', url: 'https://tocamadera.com/menus/west-hollywood?menu=lunch' },
        { type: 'Brunch', url: 'https://tocamadera.com/menus/west-hollywood?menu=brunch' },
    ];

    // location popup
    const [currentPageLocationPopup, setCurrentPageLocationPopup] = useState('about');

    const handleNextLocationPopup = () => {
        switch (currentPageLocationPopup) {
            case 'about':
                setCurrentPageLocationPopup('contacts');
                break;
            case 'contacts':
                setCurrentPageLocationPopup('hours');
                break;
            case 'hours':
                setCurrentPageLocationPopup('menus');
                break;
            default:
                break;
        }
    };

    const handlePreviousLocationPopup = () => {
        switch (currentPageLocationPopup) {
            case 'contacts':
                setCurrentPageLocationPopup('about');
                break;
            case 'hours':
                setCurrentPageLocationPopup('contacts');
                break;
            case 'menus':
                setCurrentPageLocationPopup('hours');
                break;
            default:
                break;
        }
    };



    return (
        <>

                            
                            
                            {/* Locations */}
                            
                                
                                       
                                            
                                            {/* Border Bottom */}
                                <div className="mt-3 pt-2.5 text-[#2B3E50] flex border-t gap-[20px]">
                                    {innerTabs.map((tab) => (
                                        <button
                                            key={tab}
                                            className={`p-[2px] ${activeTab === tab ? 'text-[#2B3E50]' : 'text-[#9499A1]'} font-family`}
                                            style={{
                                                fontSize: '12px',
                                                fontWeight: '500',
                                                borderBottom: activeTab === tab ? '2px solid #2B3E50' : 'none'
                                            }}
                                            onClick={() => handleTabClick(tab)}
                                        >
                                            {tab}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex flex-col self-start text-xs font-medium leading-3 text-right text-slate-700 w-full">
    <div className="mt-4 text-xs font-light leading-3 whitespace-nowrap">
    <div className="flex justify-end gap-4 text-xs leading-5 text-center text-slate-700">
    {currentType === 'locations' && (
        <div className="w-full flex gap-4 items-center">
            {/* Search Box - Full width when 'locations' tab is selected */}
            <div className="flex-grow flex items-center bg-gray-100 rounded pl-2 p-2.5">
                <img
                    loading="lazy"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/20fb9969f01b88155a71df9793669c1a106fcf76c253e0e21f95d5d00e730d20?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                    className="shrink-0 aspect-[0.94] w-[17px]"
                />
                <input
                    type="text"
                    placeholder="Search Locations..."
                    className="flex-grow w-full bg-gray-100 border-none outline-none text-black pl-2"
                />
            </div>

            {/* Add New Location Button */}
            <div className="flex-shrink-0">
                <button
                    className="px-4 py-2.5 rounded-md salmon-border-color bg-[#FFB2A4] text-[#2B3E50] cursor-pointer"
                    style={{ fontSize: '12px', fontWeight: '400' }}
                    onClick={openModal}
                >
                    Add New Location
                </button>
            </div>
        </div>
    )}

    {currentType === 'billing' && (
        <div className="w-full flex justify-end items-center">
            {/* Billing Info Aligned Right */}
            <div className="flex items-center gap-2" onClick={toggleDropdownBilling}>
                <div className="textThemeColor">{selectedValueDropDown}</div>
                <img
                    loading="lazy"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/818be7f173f88348a1582162c2bd3502432d5dc948ac14504e501eb7e9ee57d5?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                    className="shrink-0 self-start w-3 aspect-square cursor-pointer mt-[4px]"
                />
            </div>
            {isOpenDropDown && (
                <div className="absolute mt-2 bg-[#F9FAFA] w-[100px] textThemeColor" style={{ right: '0', textWrap: 'wrap' }}>
                    {['1587 Prime', 'Casa Madera', 'Meduza Mediterrania', 'Sparrow Italia', 'Toca Madera'].map((item) => (
                        <div
                            key={item}
                            className="pl-2 pr-2 pt-2 pb-2 cursor-pointer hover:bg-[#E1E4E8]"
                            onClick={() => handleOptionClickDropDown(item)}
                        >
                            {item}
                        </div>
                    ))}
                </div>
            )}
        </div>
    )}

    {/* Modal */}
    {isModalOpen && (
        <div id="static-modal" data-modal-backdrop="static" aria-hidden="true" className="fixed inset-0 z-50 flex justify-center items-center backdrop-brightness-50">
            <div className="textThemeColor relative p-4 w-[47%] h-[90%] mt-[60px] mb-[50px] flex flex-col px-6 py-7 bg-white rounded-2xl shadow-2xl">
                <div className="flex flex-col h-100">
                    <div style={{ position: 'sticky', height: '60px' }}>
                        <div className="flex gap-5 justify-between w-full border-b pb-3">
                            <div className="flex flex-col">
                                <div className="flex gap-2">
                                    <span className="text-[#2B3E50] text-sm text-start font-bold">Create a Location</span>
                                    {currentPageLocationPopup === 'contacts' && (
                                        <span className="text-[#2B3E50] text-sm text-start font-bold"> &gt; contacts</span>
                                    )}
                                    {currentPageLocationPopup === 'hours' && (
                                        <span className="text-[#2B3E50] text-sm text-start font-bold"> &gt; hours</span>
                                    )}
                                    {currentPageLocationPopup === 'menus' && (
                                        <span className="text-[#2B3E50] text-sm text-start font-bold"> &gt; Menus</span>
                                    )}
                                </div>
                                <span className="text-[10px] text-[#ADACAC]">Please fill out all required fields to add your new location to your concept</span>
                            </div>
                            <div className="flex gap-4 items-center">
                                <div className="flex flex-col justify-center items-center px-2 w-full bg-gray-50 rounded-md h-[33px] cursor-pointer">
                                    <img
                                        loading="lazy"
                                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/3426b3b6e3472f922e707946e579fe4a01022bfbaa15f02270e994b20baca493?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
                                        className="object-contain w-full aspect-[6.99]"
                                    />
                                </div>
                                <img
                                    onClick={closeModalDailog}
                                    loading="lazy"
                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                    className="shrink-0 self-start mt-2.5 w-4 aspect-square cursor-pointer"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="contentScroll" style={{ overflowY: 'auto', height: 'calc(100% - 60px)' }}>
                        {/* About */}
                        {currentPageLocationPopup === 'about' && (
                            <div className="pt-4 pr-4 pl-1 pb-4 w-100">
                                <div className="w-100">
                                    <div>
                                        <div className="flex gap-1">
                                            <span className="text-[12px] text-[#3D475C] font-medium">Concept</span>
                                        </div>
                                        <div className="px-2 py-1 border border-[#DEE2E6] rounded-md w-[100%] mt-1 flex justify-between">
                                            <input type="text" placeholder="Toca Madera" className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                            <img
                                                loading="lazy"
                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                className="shrink-0 my-auto aspect-square w-[17px] cursor-pointer"
                                                alt="Dropdown"
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col mt-3">
                                        <span className="text-[12px] text-[#3D475C] font-medium text-start">Business Name</span>
                                        <div className="relative">
                                            <div className="px-2 py-1 border border-[#DEE2E6] rounded-md mt-1">
                                                <input type="text" placeholder="Enter location" value={inputValue} onChange={handleChange} className="border-none outline-none w-full text-[12px] text-[#737373]" />
                                            </div>
                                            {suggestions.length > 0 && (
                                                <div className="absolute z-10 mt-1 border border-[#DEE2E6] bg-white rounded-md w-full text-[12px]">
                                                    <div
                                                        onClick={() => handleSuggestionClick('Use My Current Location')}
                                                        className="px-2 py-1 cursor-pointer hover:bg-gray-200 flex gap-2 items-center"
                                                    >
                                                        <img
                                                            loading="lazy"
                                                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/8cd6eae3605e15492fff7f177264156c992172636dec8bb0f6b0cb491b305503?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
                                                            className="object-contain w-[20px] aspect-square"
                                                        />
                                                        <span>Use My Current Location</span>
                                                    </div>
                                                    {suggestions.map((suggestion, index) => (
                                                        <div
                                                            key={index}
                                                            onClick={() => handleSuggestionClick(suggestion)}
                                                            className="px-2 py-1 cursor-pointer hover:bg-gray-200 flex gap-2 items-center"
                                                        >
                                                            <img
                                                                loading="lazy"
                                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/f329bfecde86e91dc9f2532578bad7014e66a3c619c6c07a1f26540d905531a7?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
                                                                className="object-contain w-[20px] aspect-square"
                                                            />
                                                            {suggestion}
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div className="w-100 flex mt-2 justify-between">
                                    <div className="flex flex-col w-100">
                                        <div className="flex justify-between w-100 mt-2.5">
                                            {/* Left */}
                                            <div className="flex flex-col">
                                                <div className="w-100">
                                                    <div className="flex flex-col">
                                                        <span className="text-[12px] text-[#3D475C] font-medium text-start">Primary Phone Number</span>
                                                        <div className="px-2 py-1  border border-[#DEE2E6] rounded-md mt-1 w-[90%]">
                                                            <input type="text" placeholder="Primary Phone Number" className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                                        </div>
                                                    </div>
                                                    <div className="mt-3 flex gap-2">
                                                        <div className="px-2 py-1  border border-[#DEE2E6] rounded-md w-[90%]">
                                                            <input type="text" placeholder="Additional Phone Number" className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                                        </div>
                                                        <img
                                                            loading="lazy"
                                                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/46b997be736a9e74c24872547e1b81092cf8fc788fd05595335e235f3267c860?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                            className="shrink-0 aspect-square w-[13px] cursor-pointer"
                                                        />
                                                    </div>
                                                    <div className="flex">
                                                        <span className="text-[9px] font-medium text-start">+ Add phone number</span>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* Right */}
                                            <div className="flex flex-col ">
                                                <div className="w-100">
                                                    <div className="flex flex-col">
                                                        <span className="text-[12px] text-[#3D475C] font-medium text-start">Location Category</span>
                                                        <div className="w-100 gap-2 flex mt-1">
                                                            <span className="text-[#2B3E50] text-[8px] px-3 py-1 rounded-2xl bg-[#B5D7D1]">Restaurant</span>
                                                            <span className="text-[#2B3E50] text-[8px] px-3 py-1 rounded-2xl bg-[#D7C7B5]">Fusion</span>
                                                            <span className="text-[#2B3E50] text-[8px] px-3 py-1 rounded-2xl bg-[#D7B5BB]">Sushi Bar</span>
                                                            <span className="text-[#2B3E50] text-[8px] px-3 py-1 rounded-2xl bg-[#71D1DE]">Steakhouse</span>
                                                            <span className="text-[8px] px-3 items-center pt-1">...Add Category</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="w-100 mt-3">
                                                    <div className="flex flex-col">
                                                        <span className="text-[12px] text-[#3D475C] font-medium text-start">Location Capacity</span>
                                                        <div className="w-100 gap-2 flex mt-1">
                                                            <span className="text-[#2B3E50] text-[8px] px-3 py-1 rounded-2xl bg-[#C1C8D9]">Restaurant</span>
                                                            <span className="text-[#2B3E50] text-[8px] px-3 py-1 rounded-2xl bg-[#DFBFBF]">Fusion</span>
                                                            <span className="text-[#2B3E50] text-[8px] px-3 py-1 rounded-2xl bg-[#EDE0C2]">Sushi Bar</span>
                                                            <span className="text-[#2B3E50] text-[8px] px-3 py-1 rounded-2xl bg-[#BFD8BF]">Steakhouse</span>
                                                            <span className="text-[#2B3E50] text-[8px] px-3 py-1 rounded-2xl bg-[#E0E3E7]">35/40</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mt-2">
                                            <div className="w-100">
                                                <div className="flex gap-1">
                                                    <span className="text-[12px] text-[#3D475C] font-medium">Address</span>
                                                    <span className="text-[#E11D48] text-[12px]">*</span>
                                                </div>
                                                <div className="px-2 py-1  border border-[#DEE2E6] rounded-md w-[100%] mt-1">
                                                    <input type="text" placeholder=" 1755 Allen Pkwy, Suite 101" className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                                </div>
                                                <div className="flex mt-2">
                                                    <span className="text-[10px] text-[#3D475C] font-medium">+ Add address line (optional)</span>
                                                </div>
                                                <div className="flex w-100 mt-2 justify-between gap-4">
                                                    <div className="px-2 py-1  border border-[#DEE2E6] rounded-md w-[35%] mt-1">
                                                        <input type="text" placeholder=" Houston" className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                                    </div>
                                                    <div className="px-2 py-1  border border-[#DEE2E6] rounded-md w-[35%] mt-1 flex items-center">
                                                        <input type="text" placeholder=" TX" className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                                        <div>
                                                            <img
                                                                loading="lazy"
                                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                className="shrink-0 my-auto aspect-square w-[13px] cursor-pointer"
                                                                alt="Dropdown"
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="px-2 py-1  border border-[#DEE2E6] rounded-md w-[25%] mt-1 flex items-center">
                                                        <input type="text" placeholder=" 77019" className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                                        <div>
                                                            <img
                                                                loading="lazy"
                                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                className="shrink-0 my-auto aspect-square w-[13px] cursor-pointer"
                                                                alt="Dropdown"
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex gap-1 mt-2">
                                                    <span className="text-[12px] text-[#3D475C] font-medium">Website Link</span>
                                                    <span className="text-[#E11D48] text-[12px]">*</span>
                                                </div>
                                                <div className="px-2 py-1  border border-[#DEE2E6] rounded-md w-[50%] mt-1">
                                                    <input type="text" placeholder=" www...." className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                                </div>
                                                <div className="flex gap-1 mt-2">
                                                    <span className="text-[12px] text-[#3D475C] font-medium">Social Profiles</span>
                                                </div>
                                                <div className="flex gap-3">
                                                    <div className="px-2 py-1  border border-[#DEE2E6] rounded-md  mt-1 flex gap-2">
                                                        <img
                                                            loading="lazy"
                                                            srcSet="https://cdn.builder.io/api/v1/image/assets/TEMP/4a832f99227c46ba336ccc2e54dc737e51e15f68fab6d3381fbe1786727710f5?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=100 100w, https://cdn.builder.io/api/v1/image/assets/TEMP/4a832f99227c46ba336ccc2e54dc737e51e15f68fab6d3381fbe1786727710f5?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=200 200w, https://cdn.builder.io/api/v1/image/assets/TEMP/4a832f99227c46ba336ccc2e54dc737e51e15f68fab6d3381fbe1786727710f5?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=400 400w, https://cdn.builder.io/api/v1/image/assets/TEMP/4a832f99227c46ba336ccc2e54dc737e51e15f68fab6d3381fbe1786727710f5?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=800 800w, https://cdn.builder.io/api/v1/image/assets/TEMP/4a832f99227c46ba336ccc2e54dc737e51e15f68fab6d3381fbe1786727710f5?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1200 1200w, https://cdn.builder.io/api/v1/image/assets/TEMP/4a832f99227c46ba336ccc2e54dc737e51e15f68fab6d3381fbe1786727710f5?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1600 1600w, https://cdn.builder.io/api/v1/image/assets/TEMP/4a832f99227c46ba336ccc2e54dc737e51e15f68fab6d3381fbe1786727710f5?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=2000 2000w, https://cdn.builder.io/api/v1/image/assets/TEMP/4a832f99227c46ba336ccc2e54dc737e51e15f68fab6d3381fbe1786727710f5?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
                                                            className="object-contain w-full aspect-square max-w-[20px]"
                                                        />
                                                        <input type="text" placeholder=" www...." className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                                        <img
                                                            loading="lazy"
                                                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                            className="shrink-0 my-auto aspect-square w-[13px] cursor-pointer"
                                                            alt="Dropdown"
                                                        />
                                                    </div>
                                                    <div className="px-2 py-1  border border-[#DEE2E6] rounded-md mt-1 w-[40%]">
                                                        <input type="text" placeholder=" Web Address" className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                                    </div>
                                                </div>
                                                <div className="flex mt-2">
                                                    <span className="text-[10px] text-[#3D475C] font-medium">+ Add social profile</span>
                                                </div>

                                                <div className="mt-2.5 flex flex-col">
                                                    <span className="text-[12px] text-[#3D475C] font-medium text-start">Reuse Billing Profile?</span>
                                                    <div className="flex gap-4 mt-2.5">
                                                        <div className="flex items-center gap-1">
                                                            <input type="checkbox" />
                                                            <label htmlFor="" className="text-[10px] text-[#2B3E50] font-normal">Yes</label>
                                                        </div>
                                                        <div className="flex items-center gap-1">
                                                            <input type="checkbox" />
                                                            <label htmlFor="" className="text-[10px] text-[#2B3E50] font-normal">No</label>
                                                        </div>
                                                    </div>
                                                    <div className="flex gap-3 mt-2.5">
                                                        <div className="px-2 py-1  border border-[#DEE2E6] rounded-md  mt-1 flex gap-2">
                                                            <input type="text" placeholder=" Concept" className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                                            <img
                                                                loading="lazy"
                                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                className="shrink-0 my-auto aspect-square w-[13px] cursor-pointer"
                                                                alt="Dropdown"
                                                            />
                                                        </div>
                                                        <div className="px-2 py-1  border border-[#DEE2E6] rounded-md mt-1 w-[40%] flex justify-between">
                                                            <input type="text" placeholder="Billing Profile" className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                                            <img
                                                                loading="lazy"
                                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                className="shrink-0 my-auto aspect-square w-[13px] cursor-pointer"
                                                                alt="Dropdown"
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="flex mt-2">
                                                        <span className="text-[10px] text-[#3D475C] font-medium">+ Create Billing Profile</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mt-5 w-100 flex justify-end gap-3">
                                            <button className="text-[#151A2E] text-[12px] bg-[#EDE9E7] px-[36px] py-1.5 rounded-md" onClick={closeModalDailog}>Cancel</button>
                                            <button className="text-[#151A2E] text-[12px] bg-[#FFB2A4] px-[36px] py-1.5 rounded-md" onClick={handleNextLocationPopup}>Next</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                        {/* Contact */}
                        {currentPageLocationPopup === 'contacts' && (
                            <div className="pt-4 pr-8 pl-8 pb-4 w-100">
                                {editContacts.map((item, index) => (
                                    <div className="mt-3" key={index}>
                                        <div>
                                            <div className="flex gap-1 justify-between">
                                                <span className="text-[12px] text-[#3D475C] font-medium">{item.type}</span>
                                                <span className="text-[12px] text-[#3D475C] font-medium">Assign to Location</span>
                                            </div>
                                            <div className="flex justify-between w-100 gap-3">
                                                <div className="px-2 py-1  border border-[#DEE2E6] rounded-md w-[40%] mt-1">
                                                    <input type="text" placeholder={item.name} className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                                </div>
                                                <div className="px-2 py-1  border border-[#DEE2E6] rounded-md w-[60%] mt-1">
                                                    <input type="text" placeholder=" +01234567890" className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex flex-col mt-2">
                                            <div className="flex gap-1">
                                                <span className="text-[11px] text-[#737373] font-normal">Days & Hours Available</span>
                                                <img
                                                    loading="lazy"
                                                    src={editContactsDropdownHours === index
                                                        ? "https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                        : "https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                    }
                                                    className="shrink-0 my-auto aspect-square w-[13px] cursor-pointer"
                                                    alt={editContactsDropdownHours === index ? "DropUp" : "Dropdown"}
                                                    onClick={() => dropDownContactHours(index)}
                                                />
                                            </div>
                                            {editContactsDropdownHours === index && (
                                                <div className="w-100 px-4 py-2 mt-2">
                                                    <table className="w-100">
                                                        <thead>
                                                            <tr>
                                                                <th className="text-[10px] text-[#737373] font-normal">Day</th>
                                                                <th className="text-center px-4 text-[10px] text-[#737373] font-normal">Available</th>
                                                                <th className="text-[10px] pl-8 text-[#737373] font-normal">Start Time</th>
                                                                <th className="text-[10px] px-2 text-[#737373] font-normal">End Time</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {scheduleDataHours.map((item, index) => (
                                                                <tr key={index}>
                                                                    <td className="text-[12px] text-[#737373] font-bold">{item.day}</td>
                                                                    <td className="py-2 px-2 text-center"><input type="checkbox" /></td>
                                                                    <td className="py-2 px-2 text-center"><span className="border px-4 py-1 rounded-md text-[11px] text-[#737373] font-normal">{item.open}</span></td>
                                                                    <td className="py-2"><div className="flex gap-3"><span className="border px-4 py-1 rounded-md text-[11px] text-[#737373] font-normal">{item.closed}</span>
                                                                        <Image src={plus} alt="plus" width={15} height={15} /></div>
                                                                    </td>
                                                                </tr>
                                                            ))}

                                                        </tbody>
                                                    </table>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                                <div className="mt-4 w-100 flex justify-end gap-3">
                                    <button className="text-[#151A2E] text-[12px] bg-[#EDE9E7] px-4 py-1.5 rounded-md" onClick={handlePreviousLocationPopup}>Previous</button>
                                    <button className="text-[#151A2E] text-[12px] bg-[#FFB2A4] px-[36px] py-1.5 rounded-md" onClick={handleNextLocationPopup}>Next</button>
                                </div>
                            </div>
                        )}
                        {/* Hours */}
                        {currentPageLocationPopup === 'hours' && (
                            <div className="pt-4 pr-8 pl-8 pb-4 w-100">
                                <div className="flex">
                                    <span className="text-[12px] text-[#3D475C] font-medium items-start">Location Hours</span>
                                </div>
                                <div className="w-full px-4 py-2">
                                    <div className="flex w-[85%] justify-between px-4 py-2">
                                        <div className="flex flex-col">
                                            <span className="text-[#737373] text-[11px] font-normal">Day</span>
                                        </div>
                                        <div className="flex w-[40%] justify-between items-center">
                                            <div className="flex flex-col pl-2">
                                                <span className="text-[#737373] text-[11px] font-normal">Open</span>
                                            </div>
                                            <div className="flex flex-col pr-3">
                                                <span className="text-[#737373] text-[11px] font-normal">Closed</span>
                                            </div>
                                        </div>
                                    </div>
                                    {scheduleDataHours.map((item, index) => (
                                        <div key={index} className="flex w-full justify-between px-4 py-2">
                                            <div className="flex flex-col">
                                                <span className="text-[#737373] text-[12px] font-bold">{item.day}</span>
                                            </div>
                                            <div className="flex gap-4">
                                                <div className="flex flex-col">
                                                    <span className="border px-4 py-1 rounded-md text-[11px] text-[#737373] font-normal">{item.open}</span>
                                                </div>
                                                <div className="flex flex-col">
                                                    <div className="flex gap-2 items-center">
                                                        <span className="border px-4 py-1 rounded-md text-[11px] text-[#737373] font-normal">{item.closed}</span>
                                                        {item.closed !== 'Closed' && (
                                                            <Image src={plus} alt="plus" width={20} height={20} className="ml-3" />
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-4 w-100 flex justify-end gap-3">
                                    <button className="text-[#151A2E] text-[12px] bg-[#EDE9E7] px-4 py-1.5 rounded-md" onClick={handlePreviousLocationPopup}>Previous</button>
                                    <button className="text-[#151A2E] text-[12px] bg-[#FFB2A4] px-[36px] py-1.5 rounded-md" onClick={handleNextLocationPopup}>Next</button>
                                </div>
                            </div>
                        )}
                        {/* Menu */}
                        {currentPageLocationPopup === 'menus' && (
                            <div className="pt-4 pr-8 pl-8 pb-4 w-100">
                                <div className="flex gap-1">
                                    <span className="text-[12px] text-[#3D475C] font-medium">Location Menu</span>
                                    <Image src={exclamationMenu} alt="exclamationMenu" className="w-[10px] mt-[5px]" />
                                </div>
                                {editMenu.map((item, index) => (
                                    <div className="mt-3" key={index}>
                                        <div className="flex gap-3">
                                            <div className="px-2 py-1  border border-[#DEE2E6] rounded-md w-[20%] mt-1">
                                                <input type="text" placeholder={item.type} className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                            </div>
                                            <div className="px-2 py-1  border border-[#DEE2E6] rounded-md w-[70%] mt-1">
                                                <input type="text" placeholder={item.url} className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                            </div>
                                            <img
                                                loading="lazy"
                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/77674ad2d3707b4cdc6edc37f3ffd3b06a0db2544122d213a5de23b3f793c7d1?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
                                                className="object-contain shrink-0 self-stretch my-auto w-3.5 aspect-square"
                                            />
                                            <img
                                                loading="lazy"
                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/5984eff8ade53438c33fcbfa0ebce604bc9efaa9ebdb1f5e3deace7a92669fec?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
                                                className="object-contain shrink-0 self-stretch my-auto w-4 aspect-square"
                                            />
                                        </div>
                                        {/* dropDown */}
                                        <div className="flex gap-1 mt-3 pl-4">
                                            <span className="text-[11px] text-[#737373] font-normal">Days & Hours Available</span>
                                            <img
                                                loading="lazy"
                                                src={editDropDownMenu === index
                                                    ? "https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                    : "https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                }
                                                className="shrink-0 my-auto aspect-square w-[13px] cursor-pointer"
                                                alt={editDropDownMenu === index ? "DropUp" : "Dropdown"}
                                                onClick={() => dropDownEditMenu(index)}
                                            />
                                        </div>
                                        {editDropDownMenu === index && (
                                            <div className="w-100 px-4 py-2 mt-2">
                                                <table className="w-100">
                                                    <thead>
                                                        <tr>
                                                            <th className="text-[10px] text-[#737373] font-normal">Day</th>
                                                            <th className="text-center px-4 text-[10px] text-[#737373] font-normal">Available</th>
                                                            <th className="text-[10px] pl-8 text-[#737373] font-normal">Start Time</th>
                                                            <th className="text-[10px] px-2 text-[#737373] font-normal">End Time</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {scheduleDataHours.map((item, index) => (
                                                            <tr key={index}>
                                                                <td className="text-[12px] text-[#737373] font-bold">{item.day}</td>
                                                                <td className="py-2 px-2 text-center"><input type="checkbox" /></td>
                                                                <td className="py-2 px-2 text-center"><span className="border px-4 py-1 rounded-md text-[11px] text-[#737373] font-normal">{item.open}</span></td>
                                                                <td className="py-2"><div className="flex gap-3"><span className="border px-4 py-1 rounded-md text-[11px] text-[#737373] font-normal">{item.closed}</span>
                                                                    <Image src={plus} alt="plus" width={15} height={15} /></div>
                                                                </td>
                                                            </tr>
                                                        ))}

                                                    </tbody>
                                                </table>
                                            </div>
                                        )}

                                    </div>
                                ))}
                                <div className="mt-4 w-100 flex justify-end gap-3 items-center">
                                    <span className="text-[#3D475C] text-[9px] font-medium items-center">+ Add menu</span>
                                    <button className="text-[#151A2E] text-[12px] bg-[#EDE9E7] px-4 py-1.5 rounded-md" onClick={closeModalDailog}>Cancel</button>
                                    <button className="text-[#151A2E] text-[12px] bg-[#EDE9E7] px-3 py-1.5 rounded-md" onClick={handlePreviousLocationPopup}>Previous</button>
                                    <button className="text-[#151A2E] text-[12px] bg-[#FFB2A4] px-3 py-1.5 rounded-md">Save Menu</button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )}
    <img
        loading="lazy"
        src="https://cdn.builder.io/api/v1/image/assets/TEMP/149ca4818c4e5365a2c67e6c1570a9c680a04cca1ffd2c19b1b135c11f0ba79c?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
        className="shrink-0 aspect-[1.03] w-[33px] cursor-pointer"
    />
</div>

    </div>
</div>

                                        
                                        {currentType === 'locations' &&
                                            concepts.map((concept, index) => (
                                                <div key={index} className="textThemeColor w-100 p-3 flex gap-5 mt-3 text-sm font-bold leading-5 text-slate-700 max-md:flex-wrap border-b">
                                                <div className="flex flex-col w-100">
                                                    <div className="flex w-100 justify-between gap-3">
                                                        <div className="flex gap-2">
                                                            <div className="flex flex-col">
                                                                <span className="text-[#737373]" style={{ fontSize: '14.421px', fontWeight: '700' }}> {concept.name}</span>
                                                                <span className="text-[#737373]" style={{ fontSize: '9.42px', fontWeight: '400' }}>{concept.contact.primaryContact}</span>

                                                            </div>
                                                        </div>
                                                        <div className="flex gap-3">
                                                            {expandedConcept === index ? (
                                                                <>
                                                                    <img
                                                                        loading="lazy"
                                                                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/5b6e421ff31d1caab213897a596a6241d8f989490db7743d67d828a148aa9a0a?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                        className="shrink-0 aspect-square w-[17px] cursor-pointer"
                                                                        onClick={editDailogOpen}
                                                                    />
                                                                    <img
                                                                        loading="lazy"
                                                                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/46b997be736a9e74c24872547e1b81092cf8fc788fd05595335e235f3267c860?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                        className="shrink-0 aspect-square w-[17px] cursor-pointer"
                                                                    />
                                                                    <img
                                                                        loading="lazy"
                                                                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                        className="shrink-0 w-3 aspect-[0.93] w-[17px] cursor-pointer"
                                                                        alt="DropUp"
                                                                        onClick={() => handleDropdownClickLocation(index)}
                                                                    />
                                                                </>
                                                            ) : (
                                                                <img
                                                                    loading="lazy"
                                                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                    className="shrink-0 my-auto aspect-square w-[17px] cursor-pointer"
                                                                    alt="Dropdown"
                                                                    onClick={() => handleDropdownClickLocation(index)}
                                                                />
                                                            )}
                                                        </div>
                                                    </div>
                                                    {expandedConcept === index && (
                                                        <div className="w-100">
                                                            <div className="ml-6 text-[#2B3E50] flex gap-[20px]">
                                                                {menus.map((tab: any) => (
                                                                    <button
                                                                        key={tab}
                                                                        className={`p-[2px] ${activeDataTabBorder === tab ? 'text-[#2B3E50]' : 'text-[#9499A1]'} font-family`}
                                                                        style={{
                                                                            fontSize: '12px',
                                                                            fontWeight: '500',
                                                                            borderBottom: activeDataTabBorder === tab ? '2px solid #2B3E50' : 'none'
                                                                        }}
                                                                        onClick={() => setActiveDataTabBorder(tab)}
                                                                    >
                                                                        {tab}
                                                                    </button>
                                                                ))}
                                                            </div>

                                                            <div>
                                                                {activeDataTabBorder === 'About' && (
                                                                    <div className="mt-10 ml-6">
                                                                        <div className="flex gap-3">
                                                                            <div className="flex flex-col gap-2 text-[#2B3E50]" style={{ fontSize: '9.118px', fontWeight: '700' }}>
                                                                                <span>Address</span>
                                                                                <span>Phone Number</span>
                                                                                <span>Website</span>
                                                                                <span>Social Profiles</span>
                                                                                <div className="flex gap-2">
                                                                                    <img
                                                                                        loading="lazy"
                                                                                        srcSet="https://cdn.builder.io/api/v1/image/assets/TEMP/e51c0634b52a45a519b95b916dbf44d476b7de8006435d7fca17742faa092260?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=100 100w, https://cdn.builder.io/api/v1/image/assets/TEMP/e51c0634b52a45a519b95b916dbf44d476b7de8006435d7fca17742faa092260?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=200 200w, https://cdn.builder.io/api/v1/image/assets/TEMP/e51c0634b52a45a519b95b916dbf44d476b7de8006435d7fca17742faa092260?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=400 400w, https://cdn.builder.io/api/v1/image/assets/TEMP/e51c0634b52a45a519b95b916dbf44d476b7de8006435d7fca17742faa092260?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=800 800w, https://cdn.builder.io/api/v1/image/assets/TEMP/e51c0634b52a45a519b95b916dbf44d476b7de8006435d7fca17742faa092260?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1200 1200w, https://cdn.builder.io/api/v1/image/assets/TEMP/e51c0634b52a45a519b95b916dbf44d476b7de8006435d7fca17742faa092260?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1600 1600w, https://cdn.builder.io/api/v1/image/assets/TEMP/e51c0634b52a45a519b95b916dbf44d476b7de8006435d7fca17742faa092260?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=2000 2000w, https://cdn.builder.io/api/v1/image/assets/TEMP/e51c0634b52a45a519b95b916dbf44d476b7de8006435d7fca17742faa092260?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
                                                                                        className="shrink-0 self-start aspect-[1.08] w-[15px]"
                                                                                    />
                                                                                    <img
                                                                                        loading="lazy"
                                                                                        srcSet="https://cdn.builder.io/api/v1/image/assets/TEMP/bfdc7a856f9a71cda8784db3e94b5a7467b4143085500f394784288822508b7e?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=100 100w, https://cdn.builder.io/api/v1/image/assets/TEMP/bfdc7a856f9a71cda8784db3e94b5a7467b4143085500f394784288822508b7e?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=200 200w, https://cdn.builder.io/api/v1/image/assets/TEMP/bfdc7a856f9a71cda8784db3e94b5a7467b4143085500f394784288822508b7e?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=400 400w, https://cdn.builder.io/api/v1/image/assets/TEMP/bfdc7a856f9a71cda8784db3e94b5a7467b4143085500f394784288822508b7e?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=800 800w, https://cdn.builder.io/api/v1/image/assets/TEMP/bfdc7a856f9a71cda8784db3e94b5a7467b4143085500f394784288822508b7e?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1200 1200w, https://cdn.builder.io/api/v1/image/assets/TEMP/bfdc7a856f9a71cda8784db3e94b5a7467b4143085500f394784288822508b7e?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1600 1600w, https://cdn.builder.io/api/v1/image/assets/TEMP/bfdc7a856f9a71cda8784db3e94b5a7467b4143085500f394784288822508b7e?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=2000 2000w, https://cdn.builder.io/api/v1/image/assets/TEMP/bfdc7a856f9a71cda8784db3e94b5a7467b4143085500f394784288822508b7e?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
                                                                                        className="shrink-0 aspect-square w-[15px]"
                                                                                    />
                                                                                    <img
                                                                                        loading="lazy"
                                                                                        srcSet="https://cdn.builder.io/api/v1/image/assets/TEMP/99f0f55d04860add86587fd59830505afc1bc5441f3479c13468c779dabb98b6?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=100 100w, https://cdn.builder.io/api/v1/image/assets/TEMP/99f0f55d04860add86587fd59830505afc1bc5441f3479c13468c779dabb98b6?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=200 200w, https://cdn.builder.io/api/v1/image/assets/TEMP/99f0f55d04860add86587fd59830505afc1bc5441f3479c13468c779dabb98b6?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=400 400w, https://cdn.builder.io/api/v1/image/assets/TEMP/99f0f55d04860add86587fd59830505afc1bc5441f3479c13468c779dabb98b6?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=800 800w, https://cdn.builder.io/api/v1/image/assets/TEMP/99f0f55d04860add86587fd59830505afc1bc5441f3479c13468c779dabb98b6?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1200 1200w, https://cdn.builder.io/api/v1/image/assets/TEMP/99f0f55d04860add86587fd59830505afc1bc5441f3479c13468c779dabb98b6?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1600 1600w, https://cdn.builder.io/api/v1/image/assets/TEMP/99f0f55d04860add86587fd59830505afc1bc5441f3479c13468c779dabb98b6?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=2000 2000w, https://cdn.builder.io/api/v1/image/assets/TEMP/99f0f55d04860add86587fd59830505afc1bc5441f3479c13468c779dabb98b6?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
                                                                                        className="shrink-0 aspect-square w-[15px]"
                                                                                    />
                                                                                    <img
                                                                                        loading="lazy"
                                                                                        srcSet="https://cdn.builder.io/api/v1/image/assets/TEMP/74e01b61208e58f5a54f635095dc4bec7187aaefe68678628b7235f898a6b577?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=100 100w, https://cdn.builder.io/api/v1/image/assets/TEMP/74e01b61208e58f5a54f635095dc4bec7187aaefe68678628b7235f898a6b577?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=200 200w, https://cdn.builder.io/api/v1/image/assets/TEMP/74e01b61208e58f5a54f635095dc4bec7187aaefe68678628b7235f898a6b577?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=400 400w, https://cdn.builder.io/api/v1/image/assets/TEMP/74e01b61208e58f5a54f635095dc4bec7187aaefe68678628b7235f898a6b577?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=800 800w, https://cdn.builder.io/api/v1/image/assets/TEMP/74e01b61208e58f5a54f635095dc4bec7187aaefe68678628b7235f898a6b577?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1200 1200w, https://cdn.builder.io/api/v1/image/assets/TEMP/74e01b61208e58f5a54f635095dc4bec7187aaefe68678628b7235f898a6b577?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1600 1600w, https://cdn.builder.io/api/v1/image/assets/TEMP/74e01b61208e58f5a54f635095dc4bec7187aaefe68678628b7235f898a6b577?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=2000 2000w, https://cdn.builder.io/api/v1/image/assets/TEMP/74e01b61208e58f5a54f635095dc4bec7187aaefe68678628b7235f898a6b577?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
                                                                                        className="shrink-0 self-start aspect-[1.08] w-[15px]"
                                                                                    />
                                                                                </div>

                                                                            </div>
                                                                            <div className="flex flex-col gap-2 text-[#737373]" style={{ fontSize: '9.118px', fontWeight: '400' }}>
                                                                                <span>4381 NW N River Dr, Miami, FL 33128</span>
                                                                                <span>+01234567890</span>
                                                                                <span>https://www.tocamadera.com</span>
                                                                            </div>
                                                                        </div>

                                                                    </div>
                                                                )}

                                                                {activeDataTabBorder === 'Contacts' && (
                                                                    <div className="mt-10 ml-6">
                                                                        <div className="flex gap-3">
                                                                            <div className="flex flex-col gap-2 text-[#2B3E50]" style={{ fontSize: '10.568px', fontWeight: '700' }}>
                                                                                <span>Primary Contact</span>
                                                                                <span>Host Contact</span>
                                                                                <span>Operations Contact</span>
                                                                                <span>Event Contact</span>
                                                                            </div>
                                                                            <div className="flex flex-col gap-2 text-[#737373]" style={{ fontSize: '10.568px', fontWeight: '400' }}>
                                                                                <span>John Smith, COO | +01234567890</span>
                                                                                <span>Toca Madera Miami Front Desk | (305) 873-3080</span>
                                                                                <span>John Smith, COO | +01234567890</span>
                                                                                <span>Jane Smith, Event Director | +01234567890</span>
                                                                            </div>
                                                                            <div className="flex flex-col gap-2 text-[#737373]" style={{ fontSize: '10.568px', fontWeight: '400' }}>
                                                                                <span>Monday - Friday: 9:00AM - 5:00PM</span>
                                                                                <span>Monday - Friday: 9:00AM - 5:00PM</span>
                                                                                <span>Monday - Wednesday: 9:00AM - 5:00PM | Thursday & Friday: 10:00AM - 3:00PM</span>
                                                                                <span>Monday - Friday: 9:00AM - 5:00PM</span>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                )}

                                                                <div className="mt-10 ml-6">
                                                                    {activeDataTabBorder === 'Hours' && (
                                                                        <div className="grid grid-cols-4 w-[60%]">
                                                                            {hoursData.map((hour, index) => (
                                                                                <div key={index} className={`flex flex-col ${index >= 4 ? 'col-span-1 mt-8' : ''}`}>
                                                                                    <span className="text-[#000]" style={{ fontSize: '10.173px', fontWeight: '700' }}>{hour.day}</span>
                                                                                    <div className="flex gap-4">
                                                                                        <div className="flex flex-col">
                                                                                            <span className="text-[#737373]" style={{ fontSize: '7.588px', fontWeight: '700' }}>Open</span>
                                                                                            <span className="" style={{ fontSize: '9.157px', fontWeight: '500' }}>{hour.open}</span>
                                                                                        </div>
                                                                                        <div className="flex flex-col">
                                                                                            <span className="text-[#737373]" style={{ fontSize: '7.588px', fontWeight: '700' }}>Close</span>
                                                                                            <span className="text-[#000]" style={{ fontSize: '9.157px', fontWeight: '500' }}>{hour.close}</span>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                            ))}
                                                                        </div>
                                                                    )}
                                                                </div>

                                                                <div className="mt-10 ml-6">
                                                                    {activeDataTabBorder === 'Menus' && (
                                                                        <div>
                                                                            <div className="grid grid-cols-4 w-[80%]">
                                                                                {menuItems.map((item, index) => (
                                                                                    <div key={index} className={`flex flex-col ${index >= 4 ? 'mt-8' : ''}`}>
                                                                                        <span className="underline text-[#201F1F]" style={{ fontSize: '13px', fontWeight: '400' }}>
                                                                                            {item.title}
                                                                                        </span>
                                                                                        {item.details.map((detail, idx) => (
                                                                                            <span key={idx} className="text-[#2B3E50]" style={{ fontSize: '10.325px', fontWeight: '700' }}>
                                                                                                {detail}
                                                                                            </span>
                                                                                        ))}
                                                                                    </div>
                                                                                ))}
                                                                            </div>
                                                                            <div className="mt-3">
                                                                                <span className="text-[#737373]" style={{ fontSize: '9.42px', fontWeight: '400' }}>
                                                                                    * Happy Hour & Toca Tuesday Available at the Bar, Lounge, & Patio Only
                                                                                </span>
                                                                            </div>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
<div className="w-100">
                                {/* Billing */}
                                {currentType === 'billing' && (
                                    <div className="w-100 px-4 pt-2 pb-3 w-full textThemeColor  rounded-md  max-md:flex-wrap max-md:px-5 max-md:max-w-full">
                                        <div className="border-b">
                                            <div className="flex  gap-[20px] py-3 pl-3 pr-3">
                                                {billingTabs.map((tab: any) => (
                                                    <button
                                                        key={tab}
                                                        className={`p-[2px] ${activeBilling === tab ? 'text-[#2B3E50]' : 'text-[#9499A1]'} font-family`}
                                                        style={{
                                                            fontSize: '12px',
                                                            fontWeight: '500',
                                                            borderBottom: activeBilling === tab ? '2px solid #2B3E50' : 'none'
                                                        }}
                                                        onClick={() => setActiveBilling(tab)}
                                                    >
                                                        {tab}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            {/* Plan Information */}
                                            {activeBilling === 'Plan Information' && (
                                                <div className="w-100 p-2">
                                                    <div className="pt-3">
                                                        <span className="text-[#3D475C]" style={{ fontSize: '16px', fontWeight: '500' }}>Current Plan</span>
                                                    </div>
                                                    <div className="flex w-100 justify-between">
                                                        <div className="flex flex-col w-[50%] ml-4 mt-3">

                                                            <div><span className="text-[#3D475C] text-sm" style={{ fontWeight: 700 }}>Standard Plan</span></div>
                                                            <div className="flex flex-col">
                                                                <div className="w-full text-[#3D475C] text-sm mt-2">
                                                                    <span style={{ fontWeight: '400' }}>Active until Aug 24, 2025</span>
                                                                </div>
                                                                <div className="mt-1 w-full tracking-wide text-sm text-[#9499A1]">
                                                                    <span style={{ fontWeight: '400' }}>We will send you a notification a week before Subscription expiration.</span>
                                                                </div>
                                                                <div className="flex gap-3.5 self-start text-sm mt-3.5">
                                                                    <div className="grow my-auto text-sm tracking-wide text-[#3D475C]">
                                                                        <span style={{ fontWeight: '400' }}>$89.99 Per Month</span>
                                                                    </div>
                                                                    <div className="px-2 py-1 text-xs tracking-wide leading-5 text-center text-[#2E746E] rounded-xl bg-[#B5D7D1]">
                                                                        <span style={{ fontSize: '12px', fontWeight: '400' }}>Standard Plan</span>
                                                                    </div>
                                                                </div>
                                                                <div className="mt-2.5 w-full text-sm tracking-wide text-[#9499A1] ">
                                                                    <span>Standard plan for small to medium businesses.</span>
                                                                </div>
                                                                <div className="flex gap-5 self-start mt-3">
                                                                    <div className="flex-auto my-auto text-sm tracking-wide text-[#3D475C]">
                                                                        <span>**** **** **** **48</span>
                                                                    </div>
                                                                    <div className="px-4 py-1 text-xs tracking-wide leading-5 text-center whitespace-nowrap bg-teal-700 rounded-xl">
                                                                        <span className="text-[#B5D7D1]">Visa</span>
                                                                    </div>
                                                                </div>
                                                                <div className="mt-2 w-full text-sm tracking-wide text-[#9499A1]">
                                                                    <span>Automatic payment will be made with your defined credit card.</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="flex flex-col w-[30%]">

                                                            <div className="mt-3">
                                                                <div className="flex gap-5 justify-between w-full text-sm tracking-wide text-slate-700">
                                                                    <div><span>Days</span></div>
                                                                    <div className="text-right"><span>16 of 30 Days</span></div>
                                                                </div>
                                                                <div className="flex flex-col justify-center mt-2.5 w-full bg-gray-200 rounded-md">
                                                                    <div
                                                                        className="bg-[#9499A1] h-2 rounded-md"
                                                                        style={{ width: `${progressPercentage}%` }}
                                                                    ></div>
                                                                </div>
                                                                <div className="mt-4 w-full text-xs tracking-wide text-zinc-400">
                                                                    <span>14 days remaining until your plan requires update</span>
                                                                </div>
                                                                <div className="flex justify-between mt-4">
                                                                    <button className="text-[#2B3E50] bg-[#E9ECEF] px-3 py-2" style={{ fontSize: '14px', fontWeight: '400', borderRadius: '6px' }}>Cancel Subscription</button>
                                                                    <button className="text-[#2B3E50] bg-[#FFB2A4] px-3 py-2" style={{ fontSize: '14px', fontWeight: '400', borderRadius: '6px' }} onClick={openModalUpgradePlan}>Upgrade Plan</button>
                                                                </div>
                                                            </div>

                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Payment History */}
                                            {activeBilling === 'Payment History' && (
                                                <div className=" p-2">
                                                    <div className="pl-4 pt-3">
                                                        <span className="text-[#3D475C]" style={{ fontSize: '16px', fontWeight: '500' }}>Billing History</span>
                                                    </div>
                                                    <div className="w-100 mt-3 ml-2">

                                                        <table className="w-full">
                                                            <thead>
                                                                <tr className="border-b border-gray-300">
                                                                    <th className="px-2 py-2 text-[#9499A1]" style={{ fontSize: '14px', fontWeight: '400' }}>DATE</th>
                                                                    <th className="px-2 py-2 text-[#9499A1] text-center" style={{ fontSize: '14px', fontWeight: '400' }}>DESCRIPTION</th>
                                                                    <th className="px-2 py-2 text-[#9499A1] text-center" style={{ fontSize: '14px', fontWeight: '400' }}>BILLING PROFILE</th>
                                                                    <th className="px-2 py-2 text-[#9499A1] text-center" style={{ fontSize: '14px', fontWeight: '400' }}>AMOUNT</th>
                                                                    <th className="px-2 py-2 text-[#9499A1] text-center" style={{ fontSize: '14px', fontWeight: '400' }}>STATUS</th>
                                                                    <th className="px-2 py-2 text-[#9499A1] flex justify-center" style={{ fontSize: '14px', fontWeight: '400' }}>INVOICE</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {tableData.map((item, index) => (
                                                                    <tr key={index} className="border-b border-gray-200">
                                                                        <td className="px-2 py-3"><div className="flex flex-col"><span className="text-[#3D475C]" style={{ fontSize: '14px', fontWeight: '600' }} >{item.date}</span> <span className="text-[#9499A1]" style={{ fontSize: '12px', fontWeight: '400' }}>{item.time}</span></div></td>
                                                                        <td className="px-2 py-3 text-[#9499A1] text-center" style={{ fontSize: '14px', fontWeight: '400' }}>{item.description}</td>
                                                                        <td className="px-2 py-3 text-[#9499A1] text-center" style={{ fontSize: '14px', fontWeight: '400' }}>{item.billingProfile}</td>
                                                                        <td className="px-2 py-3 text-[#3D475C] text-center" style={{ fontSize: '14px', fontWeight: '600' }}>{item.amount}</td>
                                                                        <td className="px-3 py-3 flex justify-center items-center mt-[7px]"><div className={`flex justify-center items-center rounded-xl min-h-[21px] w-[80px] ${getStatusStyle(item.status)}`} style={{ fontSize: '12px' }}>{item.status}</div></td>
                                                                        <td className="px-3 py-3 "><div className="flex justify-center items-center bg-[#E9ECEF] text-[#6C757D] rounded max-w-[75px] min-h-[31px]" style={{ fontSize: '14px' }}>PDF</div></td>
                                                                    </tr>
                                                                ))}

                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Billing Profiles */}
                                            {activeBilling === 'Billing Profiles' && (
                                                <div className="w-100 p-2">
                                                    <div>
                                                        {concepts.map((concept, index) => (
                                                            <div key={index} className="textThemeColor w-100 p-3 flex gap-5 mt-3 text-sm font-bold leading-5 text-slate-700 max-md:flex-wrap border-b">
                                                                <div className="flex flex-col w-100">
                                                                    <div className="flex w-100 justify-between gap-3">
                                                                        <div className="flex gap-2">
                                                                            <div className="flex flex-col">
                                                                                <span className="text-[#737373]" style={{ fontSize: '14.421px', fontWeight: '700' }}> {concept.name}</span>
                                                                                <span className="text-[#737373]" style={{ fontSize: '9.42px', fontWeight: '400' }}>{concept.contact.primaryContact}</span>

                                                                            </div>
                                                                        </div>
                                                                        <div className="flex gap-3">
                                                                            {expandedConcept === index ? (
                                                                                <>
                                                                                    <img
                                                                                        loading="lazy"
                                                                                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/5b6e421ff31d1caab213897a596a6241d8f989490db7743d67d828a148aa9a0a?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                                        className="shrink-0 aspect-square w-[13px] cursor-pointer"
                                                                                    />
                                                                                    <img
                                                                                        loading="lazy"
                                                                                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/46b997be736a9e74c24872547e1b81092cf8fc788fd05595335e235f3267c860?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                                        className="shrink-0 aspect-square w-[13px] cursor-pointer"
                                                                                    />
                                                                                    <img
                                                                                        loading="lazy"
                                                                                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                                        className="shrink-0 w-3 aspect-[0.93] cursor-pointer"
                                                                                        alt="DropUp"
                                                                                        onClick={() => handleDropdownClickLocation(index)}
                                                                                    />
                                                                                </>
                                                                            ) : (
                                                                                <img
                                                                                    loading="lazy"
                                                                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                                    className="shrink-0 my-auto aspect-square w-[13px] cursor-pointer"
                                                                                    alt="Dropdown"
                                                                                    onClick={() => handleDropdownClickLocation(index)}
                                                                                />
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                    {expandedConcept === index && (
                                                                        <div className="w-100">
                                                                            <div className="ml-6 text-[#2B3E50] flex gap-[20px]">
                                                                                <div className="flex flex-col">
                                                                                    <div className="flex gap-5">
                                                                                        <div className="flex flex-col">
                                                                                            <span className="text-[#2B3E50] py-1.5" style={{ fontSize: '12px', fontWeight: '700' }}>Primary Contact</span>
                                                                                            <span className="text-[#2B3E50] py-1.5" style={{ fontSize: '12px', fontWeight: '700' }}>Address</span>
                                                                                            <span className="text-[#2B3E50] py-1.5" style={{ fontSize: '12px', fontWeight: '700' }}>Phone Number</span>
                                                                                            <span className="text-[#2B3E50] py-1.5" style={{ fontSize: '12px', fontWeight: '700' }}>Website</span>
                                                                                        </div>
                                                                                        <div className="flex flex-col">
                                                                                            <div className="flex gap-3 py-1.5">
                                                                                                <span className="text-[#737373]" style={{ fontSize: '12px', fontWeight: '400' }}>John Smith, COO</span>
                                                                                                {/* <span className="flex justify-center items-center text-[#fff] px-3 bg-[#CA2430] rounded-lg py-0.5" style={{ fontSize: '7px', fontWeight: '400' }}>1587 Prime</span> */}
                                                                                            </div>
                                                                                            <span className="text-[#737373] py-1.5" style={{ fontSize: '12px', fontWeight: '400' }}>4381 NW N River Dr, Kansas City, KS 66012</span>
                                                                                            <span className="text-[#737373] py-1.5" style={{ fontSize: '12px', fontWeight: '400' }}>+01234567890</span>
                                                                                            <span className="text-[#737373] py-1.5" style={{ fontSize: '12px', fontWeight: '400' }}>https://www.1587prime.com</span>
                                                                                        </div>
                                                                                    </div>
                                                                                    <div className="flex gap-5">
                                                                                        <div className="flex flex-col py-1.5">
                                                                                            <span className="py-1.5 mt-[4px]">**** **** **** **48</span>
                                                                                        </div>
                                                                                        <div className="flex flex-col py-1.5 gap-2">
                                                                                            <div className="py-1.5">
                                                                                                <span className="text-[#B5D7D1] px-3 py-0.5 bg-[#2E746E] rounded-lg" style={{ fontSize: '12px', fontWeight: '400' }}>Visa</span>
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>
                                                                                    <div>
                                                                                        <span className="text-[9px] text-[#9499A1] ">Automatic payment will be made with your defined credit card.</span>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}
                                {/* Plan Information Dropdown */}
                                {currentType === 'billing' && activeBilling === 'Plan Information' && (
                                    <div className="textThemeColor rounded-md shadow-xl w-100 mt-2">
                                        <div className="flex justify-between items-center w-100 p-4">
                                            <span className="text-sm text-[#3D475C]">Payment Methods</span>
                                            <img
                                                loading="lazy"
                                                src={isContentVisible ? "https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&" : "https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"}
                                                className="shrink-0 w-3 aspect-[0.93] cursor-pointer"
                                                alt={isContentVisible ? "DropUp" : "Dropdown"}
                                                onClick={handleDropdownClick}
                                            />
                                        </div>
                                        {isContentVisible && (
                                            <div className="p-4 pb-5 w-100">
                                                <div className="flex">
                                                    <div className="flex gap-4 mr-10">
                                                        <div className="bg-[#F8F9FA] rounded-md">
                                                            <span className="h-[60px] w-[130px] bg-[#F8F9FA] px-16 py-2"></span>
                                                        </div>

                                                        <div className="flex flex-col">
                                                            <span className="text-sm text-[#3D475C]">Primary</span>
                                                            <span className="text-sm text-[#9499A1]">****3257</span>
                                                        </div>
                                                    </div>
                                                    <div className="flex gap-5 ml-10">
                                                        <button className="text-[#6C757D] text-sm bg-[#E9ECEF] px-4 py-1 rounded-md">Delete</button>
                                                        <button className="text-[#6C757D] text-sm bg-[#E9ECEF] px-4 py-1 rounded-md">Edit</button>
                                                    </div>
                                                </div>
                                                <div className="flex w-100 justify-end mt-3">
                                                    <button className="text-sm text-[#2B3E50] bg-[#FFB2A4] rounded-md px-4 py-1" onClick={openPaymentMethod}>Add New Method</button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}
                                {/*Plan Information Dropdown  Primary Billing Information */}
                                {currentType === 'billing' && activeBilling === 'Plan Information' && (
                                    <div className="textThemeColor rounded-md shadow-xl w-100 mt-2">
                                        <div className="flex justify-between items-center w-100 p-4">
                                            <span className="text-sm text-[#3D475C]">Primary Billing Information</span>
                                            <img
                                                loading="lazy"
                                                src={isPrimaryBilling ? "https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&" : "https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"}
                                                className="shrink-0 w-3 aspect-[0.93] cursor-pointer"
                                                alt={isPrimaryBilling ? "DropUp" : "Dropdown"}
                                                onClick={handleDropDownClickPrimaryBilling}
                                            />
                                        </div>
                                        {isPrimaryBilling && (
                                            <div className="pl-8 pr-8  pb-5 w-100">
                                                <div className="flex w-[60%] justify-between">
                                                    <div className="flex flex-col">
                                                        <span className="text-[#3D475C] px-2 py-3 " style={{ fontSize: '11.858px', fontWeight: '500' }}>Name</span>
                                                        <span className="text-[#3D475C] px-2 py-3 " style={{ fontSize: '11.858px', fontWeight: '500' }}>Title</span>
                                                        <span className="text-[#3D475C] px-2 py-3 " style={{ fontSize: '11.858px', fontWeight: '500' }}>Email</span>
                                                        <span className="text-[#3D475C] px-2 py-3 " style={{ fontSize: '11.858px', fontWeight: '500' }}>Phone Number</span>
                                                        <span className="text-[#3D475C] px-2 py-3 " style={{ fontSize: '11.858px', fontWeight: '500' }}>Mailing Address</span>
                                                        <span className="text-[#3D475C] px-2 py-3 " style={{ fontSize: '11.858px', fontWeight: '500' }}>Country</span>
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <span className="text-[#3D475C] px-2 py-3" style={{ fontSize: '11.858px', fontWeight: '400' }}>John Smith</span>
                                                        <span className="text-[#3D475C] px-2 py-3" style={{ fontSize: '11.858px', fontWeight: '400' }}>Location Branch Manager</span>
                                                        <span className="text-[#3D475C] px-2 py-3" style={{ fontSize: '11.858px', fontWeight: '400' }}>johnsmith@tocamadera.com</span>
                                                        <span className="text-[#3D475C] px-2 py-3" style={{ fontSize: '11.858px', fontWeight: '400' }}>+1-202-555-0116</span>
                                                        <span className="text-[#3D475C] px-2 py-3" style={{ fontSize: '11.858px', fontWeight: '400' }}>2540 Highland View Drive, Sacramento, CA 95821 </span>
                                                        <span className="text-[#3D475C] px-2 py-3" style={{ fontSize: '11.858px', fontWeight: '400' }}>United States</span>
                                                    </div>
                                                </div>
                                                <div className="flex w-100 justify-end mt-3">
                                                    <button className="text-sm text-[#2B3E50] bg-[#FFB2A4] rounded-md px-4 py-1" onClick={OpenEditBillingProfile}>Edit Billing Info</button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                            {/* Integrations */}
                            {currentType === 'integrations' && (
                                <div className="px-6  pb-3 w-full textThemeColor rounded-md shadow-xl max-md:flex-wrap max-md:px-5 max-md:max-w-full">
                                    <h6>Integrations</h6>
                                </div>
                            )}
                             
                    
            {/* // Dailog Box */}
            {/* Upgrade your plan */}
            {isModalOpenUpgradePlan && (
                <div id="static-modal" data-modal-backdrop="static" aria-hidden="true" className="fixed inset-0 z-50  flex justify-center items-center backdrop-brightness-50">
                    <div className="textThemeColor relative p-4 w-[70%] h-[90%]  mt-[60px] mb-[50px] flex flex-col px-6 py-7 bg-white rounded-2xl shadow-2xl content" style={{ overflowY: 'auto', width: '70%' }}>
                        <div className="flex flex-col">
                            <div className="flex gap-5 justify-between w-full border-b pb-3">
                                <div className="flex gap-5">
                                    <span className="text-[#2B3E50] text-sm" style={{ fontWeight: '700' }}>Change your plan</span>

                                </div>
                                <img onClick={closeModalDailog}
                                    loading="lazy"
                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                    className="shrink-0 self-start mt-2.5 w-4 aspect-square cursor-pointer"
                                />
                            </div>
                            <div>
                                <div className="mt-3">
                                    <span className="text-[#2B3E50] p-2" style={{ fontSize: '19.42px', fontWeight: '700' }}>Here are some recommended plans for you, John</span>
                                </div>
                                <div className="flex w-100 justify-between p-4 mt-2">
                                    {/* Card 1 */}
                                    <div className="flex flex-col p-7 bg-white rounded-2xl shadow-xl max-w-[291px] h-[485px]">
                                        <div className="flex flex-col pb-4 border-b border-zinc-300 w-[160px]">
                                            <div className="text-xs font-semibold leading-4 uppercase text-slate-700 tracking-[1.99px]">
                                                <span className="text-[#2B3E50]" style={{ fontSize: '10px', fontWeight: '600' }}>Free Trial</span>
                                            </div>
                                            <div className="flex gap-2 mt-2">
                                                <div className="text-3xl font-bold text-slate-700"><span style={{ fontSize: '26.776px', fontWeight: '700', color: '#2B3E50' }}>Free</span></div>
                                                <div className="my-auto text-sm leading-6 text-slate-700">
                                                    <span className="text-[#2B3E50]" style={{ fontSize: '13px', fontWeight: '400' }}>14 Days Trial</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mt-3 text-sm font-medium leading-6 text-[#2B3E50]">
                                            Lorem ipsum dolor sit amet consectetur adip
                                        </div>
                                        <div className="flex gap-3 mt-6">
                                            <div className="my-auto text-base font-black text-slate-700">
                                                <Image src={circleSVG} alt="" />
                                            </div>
                                            <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
                                                <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
                                            </div>
                                        </div>
                                        <div className="flex gap-3 mt-3">
                                            <div className="my-auto text-base font-black text-[#2B3E50]">
                                                <Image src={circleSVG} alt="" />
                                            </div>
                                            <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
                                                <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
                                            </div>
                                        </div>
                                        <div className="flex gap-3 mt-3">
                                            <div className="my-auto text-base font-black text-[#2B3E50]">
                                                <Image src={circleSVG} alt="" />
                                            </div>
                                            <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
                                                <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
                                            </div>
                                        </div>
                                        <div className="flex gap-3 mt-3">
                                            <div className="my-auto text-base font-black text-[#2B3E50]">
                                                <Image src={circleSVG} alt="" />
                                            </div>
                                            <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
                                                <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
                                            </div>
                                        </div>
                                        <div className="flex gap-3 mt-3">
                                            <div className="my-auto text-base font-black text-[#2B3E50]">
                                                <Image src={circleSVG} alt="" />
                                            </div>
                                            <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
                                                <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
                                            </div>
                                        </div>
                                        <div className=" mt-4  tracking-wider">
                                            <button className="px-4 py-1  rounded-lg border border-solid border-slate-700 " style={{ fontSize: '13px', fontWeight: '600' }}>Select Plan</button>
                                        </div>
                                    </div>
                                    {/* Card 2 */}
                                    <div className="flex flex-col p-7 bg-white rounded-2xl shadow-xl max-w-[291px] h-[485px]">
                                        <div className="flex mt-[-27.5px] w-100 justify-end ml-[28px]">
                                            <span className="text-[#fff] px-2 py-2 bg-[#2E746E] w-[120px] flex justify-center items-center" style={{ fontSize: '10px', borderTopRightRadius: '10px', letterSpacing: '1.988px' }}>Current Plan</span>
                                        </div>

                                        <div className="flex flex-col pb-4 border-b border-zinc-300 w-[160px]">
                                            <div className="text-xs font-semibold leading-4 uppercase text-slate-700 tracking-[1.99px]">
                                                <span className="text-[#2B3E50]" style={{ fontSize: '10px', fontWeight: '600' }}>Standard Plan</span>
                                            </div>
                                            <div className="flex gap-2 mt-2">
                                                <div className="text-3xl font-bold text-slate-700"><span style={{ fontSize: '26.776px', fontWeight: '700', color: '#2B3E50' }}>$89</span></div>
                                                <div className="my-auto text-sm leading-6 text-slate-700">
                                                    <span className="text-[#2B3E50]" style={{ fontSize: '13px', fontWeight: '400' }}>/Month</span>
                                                </div>
                                            </div>
                                        </div>


                                        <div className="mt-3 text-sm font-medium leading-6 text-[#2B3E50]">
                                            Lorem ipsum dolor sit amet consectetur adip
                                        </div>
                                        <div className="flex gap-3 mt-6">
                                            <div className="my-auto text-base font-black text-slate-700">
                                                <Image src={circleSVG} alt="" />
                                            </div>
                                            <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
                                                <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
                                            </div>
                                        </div>
                                        <div className="flex gap-3 mt-3">
                                            <div className="my-auto text-base font-black text-[#2B3E50]">
                                                <Image src={circleSVG} alt="" />
                                            </div>
                                            <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
                                                <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
                                            </div>
                                        </div>
                                        <div className="flex gap-3 mt-3">
                                            <div className="my-auto text-base font-black text-[#2B3E50]">
                                                <Image src={circleSVG} alt="" />
                                            </div>
                                            <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
                                                <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
                                            </div>
                                        </div>
                                        <div className="flex gap-3 mt-3">
                                            <div className="my-auto text-base font-black text-[#2B3E50]">
                                                <Image src={circleSVG} alt="" />
                                            </div>
                                            <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
                                                <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
                                            </div>
                                        </div>
                                        <div className="flex gap-3 mt-3">
                                            <div className="my-auto text-base font-black text-[#2B3E50]">
                                                <Image src={circleSVG} alt="" />
                                            </div>
                                            <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
                                                <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
                                            </div>
                                        </div>

                                    </div>
                                    {/* Card 3 */}
                                    <div className="flex flex-col p-7 bg-white rounded-2xl shadow-xl max-w-[291px] h-[485px]">
                                        <div className="flex flex-col pb-4 border-b border-zinc-300 w-[160px]">
                                            <div className="text-xs font-semibold leading-4 uppercase text-slate-700 tracking-[1.99px]">
                                                <span className="text-[#2B3E50]" style={{ fontSize: '10px', fontWeight: '600' }}>PREmium PLAN</span>
                                            </div>
                                            <div className="flex gap-2 mt-2">
                                                <div className="text-3xl font-bold text-slate-700"><span style={{ fontSize: '26.776px', fontWeight: '700', color: '#2B3E50' }}>$119</span></div>
                                                <div className="my-auto text-sm leading-6 text-slate-700">
                                                    <span className="text-[#2B3E50]" style={{ fontSize: '13px', fontWeight: '400' }}>/Month</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mt-3 text-sm font-medium leading-6 text-[#2B3E50]">
                                            Lorem ipsum dolor sit amet consectetur adip
                                        </div>
                                        <div className="flex gap-3 mt-6">
                                            <div className="my-auto text-base font-black text-slate-700">
                                                <Image src={circleSVG} alt="" />
                                            </div>
                                            <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
                                                <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
                                            </div>
                                        </div>
                                        <div className="flex gap-3 mt-3">
                                            <div className="my-auto text-base font-black text-[#2B3E50]">
                                                <Image src={circleSVG} alt="" />
                                            </div>
                                            <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
                                                <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
                                            </div>
                                        </div>
                                        <div className="flex gap-3 mt-3">
                                            <div className="my-auto text-base font-black text-[#2B3E50]">
                                                <Image src={circleSVG} alt="" />
                                            </div>
                                            <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
                                                <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
                                            </div>
                                        </div>
                                        <div className="flex gap-3 mt-3">
                                            <div className="my-auto text-base font-black text-[#2B3E50]">
                                                <Image src={circleSVG} alt="" />
                                            </div>
                                            <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
                                                <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
                                            </div>
                                        </div>
                                        <div className="flex gap-3 mt-3">
                                            <div className="my-auto text-base font-black text-[#2B3E50]">
                                                <Image src={circleSVG} alt="" />
                                            </div>
                                            <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
                                                <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
                                            </div>
                                        </div>
                                        <div className=" mt-4  tracking-wider">
                                            <button className="px-4 py-1  rounded-lg bg-[#FFB2A4]" style={{ fontSize: '13px', fontWeight: '600' }}>Select Plan</button>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex w-100 pl-10 pr-10 w-100 ">
                                        <div className="flex justify-center w-[100%]">
                                            <div className="flex justify-center gap-4 items-center bg-[#DEE2E6] px-6 py-3 rounded-md">
                                                <div><Image src={assistance} alt="" /></div>
                                                <div className="flex flex-col">
                                                    <span className="text-[#2B3E50]" style={{ fontSize: '13px', fontWeight: '700' }}>Need assistance with updating or selecting a new plan?</span>
                                                    <span className="text-[#2B3E50]" style={{ fontSize: '10px', fontWeight: '300' }}>Answer a few questions and we’ll find options that fit your needs.</span>
                                                </div>
                                                <div>
                                                    <button className="px-4 py-1 text-[#2B3E50] bg-[#B5D7D1] rounded-md">Get Started</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            )}
            {/* Add New Payment Method */}
            {isopenPaymentMethod && (
                <div id="static-modal" data-modal-backdrop="static" aria-hidden="true" className="fixed inset-0 z-50  flex justify-center items-center backdrop-brightness-50">
                    <div className="textThemeColor relative p-4 w-[50%] h-[80%]  mt-[60px] mb-[50px] flex flex-col px-6 py-7 bg-white rounded-2xl shadow-2xl content" style={{ overflowY: 'auto', width: '40%' }}>
                        <div className="flex flex-col">
                            <div className="flex gap-5 justify-between w-full pb-3">
                                <div className="flex gap-5">
                                    <span className="text-[#2B3E50] text-sm" style={{ fontWeight: '700' }}>Add New Payment Method</span>
                                </div>
                                <img onClick={closeModalDailog}
                                    loading="lazy"
                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                    className="shrink-0 self-start mt-2.5 w-4 aspect-square cursor-pointer"
                                />
                            </div>
                            <div>
                                <div className="flex gap-5">
                                    <div className="flex flex-col">
                                        <span className="text-[#2B3E50] py-1.5" style={{ fontSize: '12px', fontWeight: '700' }}>Primary Contact</span>
                                        <span className="text-[#2B3E50] py-1.5" style={{ fontSize: '12px', fontWeight: '700' }}>Address</span>
                                        <span className="text-[#2B3E50] py-1.5" style={{ fontSize: '12px', fontWeight: '700' }}>Phone Number</span>
                                        <span className="text-[#2B3E50] py-1.5" style={{ fontSize: '12px', fontWeight: '700' }}>Website</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <div className="flex gap-3 py-1.5">
                                            <span className="text-[#737373]" style={{ fontSize: '12px', fontWeight: '400' }}>John Smith, COO</span>
                                            <span className="flex justify-center items-center text-[#fff] px-3 bg-[#CA2430] rounded-lg py-0.5" style={{ fontSize: '7px', fontWeight: '400' }}>1587 Prime</span>
                                        </div>
                                        <span className="text-[#737373] py-1.5" style={{ fontSize: '12px', fontWeight: '400' }}>4381 NW N River Dr, Kansas City, KS 66012</span>
                                        <span className="text-[#737373] py-1.5" style={{ fontSize: '12px', fontWeight: '400' }}>+01234567890</span>
                                        <span className="text-[#737373] py-1.5" style={{ fontSize: '12px', fontWeight: '400' }}>https://www.1587prime.com</span>
                                    </div>
                                </div>
                                <div className="flex gap-5">
                                    <div className="flex flex-col py-1.5">
                                        <span className="py-1.5 mt-[4px]">**** **** **** **48</span>
                                        <span className="py-1.5 mt-[3px]">********48</span>

                                    </div>
                                    <div className="flex flex-col py-1.5 gap-2">
                                        <div className="py-1.5">
                                            <span className="text-[#B5D7D1] px-3 py-0.5 bg-[#2E746E] rounded-lg" style={{ fontSize: '12px', fontWeight: '400' }}>Visa</span>
                                        </div>
                                        <div className="flex gap-2 py-1.5 items-center">
                                            <span className="text-[#2B3E50] bg-[#B5D7D1] px-3 py-0.5 bg-[#B5D7D1] rounded-lg" style={{ fontSize: '12px', fontWeight: '400' }}>ACH</span>
                                            <div className="flex gap-2">
                                                <span className="text-[#737373]" style={{ fontSize: '12px', fontWeight: '400' }}> + Make Primary</span>

                                            </div>
                                            <div>
                                                <img
                                                    loading="lazy"
                                                    srcSet="https://cdn.builder.io/api/v1/image/assets/TEMP/3183b9ff-b162-49dc-8ddd-234df23113a7?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=100 100w, https://cdn.builder.io/api/v1/image/assets/TEMP/3183b9ff-b162-49dc-8ddd-234df23113a7?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=200 200w, https://cdn.builder.io/api/v1/image/assets/TEMP/3183b9ff-b162-49dc-8ddd-234df23113a7?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=400 400w, https://cdn.builder.io/api/v1/image/assets/TEMP/3183b9ff-b162-49dc-8ddd-234df23113a7?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=800 800w, https://cdn.builder.io/api/v1/image/assets/TEMP/3183b9ff-b162-49dc-8ddd-234df23113a7?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1200 1200w, https://cdn.builder.io/api/v1/image/assets/TEMP/3183b9ff-b162-49dc-8ddd-234df23113a7?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1600 1600w, https://cdn.builder.io/api/v1/image/assets/TEMP/3183b9ff-b162-49dc-8ddd-234df23113a7?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=2000 2000w, https://cdn.builder.io/api/v1/image/assets/TEMP/3183b9ff-b162-49dc-8ddd-234df23113a7?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
                                                    className="w-full aspect-[0.93] max-w-[12px]"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex items-center gap-1">
                                        <span style={{ fontSize: '12px', fontWeight: '500', letterSpacing: '0.359px' }}>Payment Method</span><span className="text-rose-600">*</span>
                                    </div>
                                    <div className="relative flex flex-col ">
                                        <div className="flex  border items-center gap-3 px-2 w-[110px] rounded-md py-1.5 mt-2">
                                            <span className="text-[#9499A1]" style={{ fontSize: '12px', fontWeight: '400' }}>{selectionCard}</span>
                                            <Image src={dropDown} alt="" onClick={dropDownCardClick} />
                                        </div>
                                        {isCardOpen && (
                                            <div className="absolute mt-1 w-[110px] bg-white shadow-lg top-[26%]">
                                                {cardOptions.map((option, index) => (
                                                    <div
                                                        key={index}
                                                        className="px-2 py-1.5 hover:bg-gray-100 cursor-pointer text-[#9499A1]"
                                                        onClick={() => dropDownCardOptionClick(option)}
                                                        style={{ fontSize: '12px', fontWeight: '400' }}
                                                    >
                                                        {option}
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        <div className="flex rounded-md py-1 mt-3 border w-100">
                                            <input type="text" name="" id="" className="border-none outline-none text-[#9499A1] px-1 w-100" placeholder="••••••••••••••48" />
                                        </div>

                                        <div className="flex gap-7 w-100">
                                            <div className="flex rounded-md py-1 mt-3 border w-[100px]" style={{ overflow: 'hidden' }}>
                                                <input type="password" name="" id="" className="border-none outline-none text-[#9499A1] px-1" placeholder="•••" />
                                            </div>
                                            <div className="flex rounded-md py-1 mt-3 border">
                                                <input type="text" name="" id="" className="border-none outline-none text-[#9499A1] px-1.5" placeholder="11/30" />
                                            </div>
                                            <div className="flex rounded-md py-1 mt-3 border w-[150px]" style={{ overflow: 'hidden' }}>
                                                <input type="text" name="" id="" className="border-none outline-none text-[#9499A1] px-1.5" placeholder="66012" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-3">
                                        <span className="text-[#3D475C]" style={{ fontSize: '12px', fontWeight: '500' }}>+ Add Additional Payment Method</span>
                                    </div>
                                </div>
                                <div className="flex w-100 justify-end gap-3 mt-3">
                                    <button className="text-[#151A2E] px-3 py-2 rounded-md bg-[#EDE9E7]" style={{ fontSize: '12px', fontWeight: '400' }} onClick={closeModalDailog}>Cancel</button>
                                    <button className="text-[#151A2E] px-3 py-2 rounded-md bg-[#FFB2A4]" style={{ fontSize: '12px', fontWeight: '400' }}>Save Payment Method</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {/* Edit Billing Profile */}
            {isOpenEditBillingProfile && (
                <div id="static-modal" data-modal-backdrop="static" aria-hidden="true" className="fixed inset-0 z-50  flex justify-center items-center backdrop-brightness-50">
                    <div className="textThemeColor relative p-4 w-[50%] h-[80%]  mt-[60px] mb-[50px] flex flex-col px-6 py-7 bg-white rounded-2xl shadow-2xl content" style={{ overflowY: 'auto', width: '40%' }}>
                        <div className="flex flex-col">
                            <div className="flex gap-5 justify-between w-full pb-3">
                                <div className="flex gap-5">
                                    <span className="text-[#2B3E50] text-sm" style={{ fontWeight: '700' }}>Edit Billing Profile</span>
                                </div>
                                <img onClick={closeModalDailog}
                                    loading="lazy"
                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                    className="shrink-0 self-start mt-2.5 w-4 aspect-square cursor-pointer"
                                />
                            </div>
                            <div>
                                <div>
                                    <div>
                                        <div>
                                            <span style={{ fontSize: '12px', fontWeight: '500', letterSpacing: '0.359px' }}>Billing Profile Name</span><span className="text-rose-600">*</span>

                                            <div className="flex rounded-md py-1 border w-100">
                                                <input type="text" name="" id="" className="border-none outline-none text-[#9499A1] px-2 w-100 text-sm" placeholder="1587 Prime - Kansas City" />
                                            </div>
                                        </div>

                                        <div className="flex w-100 gap-5 mt-3">
                                            <div className="w-[50%]">
                                                <span style={{ fontSize: '12px', fontWeight: '500', letterSpacing: '0.359px' }}>Phone Number</span><span className="text-rose-600">*</span>
                                                <div className="flex rounded-md py-1 border w-100">
                                                    <input type="text" name="" id="" className="border-none outline-none text-[#9499A1] px-2 w-100 text-sm" placeholder="1+01234567890" />
                                                </div>
                                            </div>
                                            <div className="w-[50%]">
                                                <div className="flex w-100 justify-between">
                                                    <div>
                                                        <span style={{ fontSize: '12px', fontWeight: '500', letterSpacing: '0.359px' }}>Website</span><span className="text-rose-600">*</span>
                                                    </div>
                                                    <Image src={dropDown} alt="" className="mr-3" />
                                                </div>
                                                <div className="flex rounded-md py-1 border w-100">
                                                    <input type="text" name="" id="" className="border-none outline-none text-[#9499A1] px-2 w-100 text-sm" placeholder="www.1587prime.com" />
                                                </div>
                                            </div>
                                        </div>


                                        <div className="mt-3">
                                            <div className="flex w-100 justify-between">
                                                <div>
                                                    <span style={{ fontSize: '12px', fontWeight: '500', letterSpacing: '0.359px' }}>Billing Profile Name</span><span className="text-rose-600">*</span>
                                                </div>
                                                <Image src={dropDown} alt="" className="mr-3" />
                                            </div>
                                            <div className="flex rounded-md py-1 border w-100">
                                                <input type="text" name="" id="" className="border-none outline-none text-[#9499A1] px-2 w-100 text-sm" placeholder="1715 Pacific Ave" />
                                            </div>
                                        </div>

                                        <div className="flex w-100 gap-3 mt-3">
                                            <div className="flex items-center  rounded-md py-1 border w-[35%]">
                                                <div className="flex">
                                                    <input type="text" name="" id="" className="border-none outline-none text-[#9499A1] px-2 text-sm w-[90%]" placeholder="Kansas City" />
                                                    <Image src={dropDown} alt="" className="" />
                                                </div>
                                            </div>
                                            <div className="flex items-center rounded-md py-1 border w-[35%]">
                                                <div className="flex">
                                                    <input type="text" name="" id="" className="border-none outline-none text-[#9499A1] px-2 text-sm w-[90%]" placeholder="KS City" />
                                                    <Image src={dropDown} alt="" className="" />
                                                </div>
                                            </div>
                                            <div className="flex items-center rounded-md py-1 border w-[30%]">
                                                <div className="flex">
                                                    <input type="text" name="" id="" className="border-none outline-none text-[#9499A1] px-2 text-sm w-[90%]" placeholder="66012" />
                                                    <Image src={dropDown} alt="" className="" />
                                                </div>
                                            </div>
                                        </div>


                                    </div>

                                </div>
                                <div>
                                    <div className="flex items-center gap-1 mt-3">
                                        <span style={{ fontSize: '12px', fontWeight: '500', letterSpacing: '0.359px' }}>Payment Method</span><span className="text-rose-600">*</span>
                                    </div>
                                    <div className="relative flex flex-col ">
                                        <div className="flex gap-3">
                                            <div className="flex  border items-center gap-3 px-2 w-[110px] rounded-md py-1.5 mt-2">
                                                <span className="text-[#9499A1]" style={{ fontSize: '12px', fontWeight: '400' }}>{selectionCard}</span>
                                                <Image src={dropDown} alt="" onClick={dropDownCardClick} />
                                            </div>
                                            <div className="flex items-center pt-[4px]">
                                                <span className="text-[#3D475C]" style={{ fontSize: '12px', fontWeight: '500' }}>+ Add Additional Payment Method</span>
                                            </div>
                                        </div>
                                        {isCardOpen && (
                                            <div className="absolute mt-1 w-[110px] bg-white shadow-lg top-[26%]">
                                                {cardOptions.map((option, index) => (
                                                    <div
                                                        key={index}
                                                        className="px-2 py-1.5 hover:bg-gray-100 cursor-pointer text-[#9499A1]"
                                                        onClick={() => dropDownCardOptionClick(option)}
                                                        style={{ fontSize: '12px', fontWeight: '400' }}
                                                    >
                                                        {option}
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        <div className="flex rounded-md py-1 mt-3 border w-100">
                                            <input type="text" name="" id="" className="border-none outline-none text-[#9499A1] px-1 w-100" placeholder="••••••••••••••48" />
                                        </div>

                                        <div className="flex gap-7 w-100">
                                            <div className="flex rounded-md py-1 mt-3 border w-[100px]" style={{ overflow: 'hidden' }}>
                                                <input type="password" name="" id="" className="border-none outline-none text-[#9499A1] px-1" placeholder="•••" />
                                            </div>
                                            <div className="flex rounded-md py-1 mt-3 border">
                                                <input type="text" name="" id="" className="border-none outline-none text-[#9499A1] px-1.5" placeholder="11/30" />
                                            </div>
                                            <div className="flex rounded-md py-1 mt-3 border w-[150px]" style={{ overflow: 'hidden' }}>
                                                <input type="text" name="" id="" className="border-none outline-none text-[#9499A1] px-1.5" placeholder="66012" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-3">
                                    </div>
                                </div>
                                <div className="flex w-100 justify-end gap-3 mt-4">
                                    <button className="text-[#151A2E] px-3 py-2 rounded-md bg-[#EDE9E7]" style={{ fontSize: '12px', fontWeight: '400' }} onClick={closeModalDailog}>Cancel</button>
                                    <button className="text-[#151A2E] px-3 py-2 rounded-md bg-[#FFB2A4]" style={{ fontSize: '12px', fontWeight: '400' }} onClick={openNextEditingProfile}>Next</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {/* Next Edit Billing Profile */}
            {isOpenNextEditingProfile && (
                <div id="static-modal" data-modal-backdrop="static" aria-hidden="true" className="fixed inset-0 z-50  flex justify-center items-center backdrop-brightness-50">
                    <div className="textThemeColor relative p-4 w-[50%] h-[80%]  mt-[60px] mb-[50px] flex flex-col px-6 py-7 bg-white rounded-2xl shadow-2xl content" style={{ overflowY: 'auto', width: '40%' }}>
                        <div className="flex flex-col">
                            <div className="flex gap-5 justify-between w-full pb-3">
                                <div className="flex gap-5">
                                    <span className="text-[#2B3E50] text-sm" style={{ fontWeight: '700' }}>Edit Billing Profile</span>
                                </div>
                                <img onClick={closeModalDailog}
                                    loading="lazy"
                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                    className="shrink-0 self-start mt-2.5 w-4 aspect-square cursor-pointer"
                                />
                            </div>
                            <div>
                                <div>
                                    <span className="text-[#2B3E50]" style={{ fontSize: '14.421px', fontWeight: '700' }}>1587 Prime - Kansas City</span>
                                </div>
                                <div className="pl-4 pt-4 p-4 pb-2 border-b">
                                    <div className="flex gap-5">
                                        <div className="flex flex-col">
                                            <span className="text-[#2B3E50] py-1.5" style={{ fontSize: '12px', fontWeight: '700' }}>Primary Contact</span>
                                            <span className="text-[#2B3E50] py-1.5" style={{ fontSize: '12px', fontWeight: '700' }}>Address</span>
                                            <span className="text-[#2B3E50] py-1.5" style={{ fontSize: '12px', fontWeight: '700' }}>Phone Number</span>
                                            <span className="text-[#2B3E50] py-1.5" style={{ fontSize: '12px', fontWeight: '700' }}>Website</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <div className="flex gap-3 py-1.5">
                                                <span className="text-[#737373]" style={{ fontSize: '12px', fontWeight: '400' }}>John Smith, COO</span>
                                                <span className="flex justify-center items-center text-[#fff] px-3 bg-[#CA2430] rounded-lg py-0.5" style={{ fontSize: '7px', fontWeight: '400' }}>1587 Prime</span>
                                            </div>
                                            <span className="text-[#737373] py-1.5" style={{ fontSize: '12px', fontWeight: '400' }}>4381 NW N River Dr, Kansas City, KS 66012</span>
                                            <span className="text-[#737373] py-1.5" style={{ fontSize: '12px', fontWeight: '400' }}>+01234567890</span>
                                            <span className="text-[#737373] py-1.5" style={{ fontSize: '12px', fontWeight: '400' }}>https://www.1587prime.com</span>
                                        </div>
                                    </div>
                                    <div className="flex gap-5">
                                        <div className="flex flex-col py-1.5">
                                            <span className="py-1.5 mt-[4px]">**** **** **** **48</span>
                                        </div>
                                        <div className="flex flex-col py-1.5 gap-2">
                                            <div className="py-1.5">
                                                <span className="text-[#B5D7D1] px-3 py-0.5 bg-[#2E746E] rounded-lg" style={{ fontSize: '12px', fontWeight: '400' }}>Visa</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex flex-col mt-3">
                                        <span className="text-[#2B3E50]" style={{ fontSize: '14.421px', fontWeight: '700' }}>Choose Your Concept</span>
                                        <span className="text-[#9499A1]" style={{ fontSize: '9px', fontWeight: '400' }}>Link your billing profile to a concept or location.</span>
                                    </div>
                                    <div>
                                        <div className="flex w-100 gap-10 mt-3" >
                                            <div className="flex items-center gap-2">
                                                <input type="checkbox" name="" id="" />
                                                <label htmlFor="" className="text-[#2B3E50]" style={{ fontSize: '12px', fontWeight: '400' }}>1587 Prime</label>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <input type="checkbox" name="" id="" />
                                                <label htmlFor="" className="text-[#2B3E50]" style={{ fontSize: '12px', fontWeight: '400' }}>Casa Madera</label>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <input type="checkbox" name="" id="" />
                                                <label htmlFor="" className="text-[#2B3E50]" style={{ fontSize: '12px', fontWeight: '400' }}>Meduza Mediterannia</label>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <input type="checkbox" name="" id="" />
                                                <label htmlFor="" className="text-[#2B3E50]" style={{ fontSize: '12px', fontWeight: '400' }}>Sparrow Italia</label>
                                            </div>
                                        </div>
                                        <div className="flex mt-3">
                                            <div className="flex items-center gap-2">
                                                <input type="checkbox" name="" id="" />
                                                <label htmlFor="" className="text-[#2B3E50]" style={{ fontSize: '12px', fontWeight: '400' }}>Toca Madera</label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col mt-3">
                                        <span className="text-[#2B3E50]" style={{ fontSize: '14.421px', fontWeight: '700' }}>Choose Your Locations</span>
                                        <span className="text-[#9499A1]" style={{ fontSize: '9px', fontWeight: '400' }}>Link your billing profile to a concept or location.</span>

                                        <div className="flex w-100 gap-10 mt-3">
                                            <div className="flex items-center gap-2">
                                                <input type="checkbox" checked={checkedItems.selectAll} onChange={handleSelectAllChange} />
                                                <label htmlFor="selectAll" className="text-[#2B3E50]" style={{ fontSize: '12px', fontWeight: '400' }}>Select All</label>
                                            </div>
                                        </div>

                                        <div className="flex w-100 gap-10 mt-3">
                                            <div className="flex items-center gap-2">
                                                <input type="checkbox" checked={checkedItems.primeKansasCity} onChange={() => handleCheckboxChange('primeKansasCity')} />
                                                <label htmlFor="primeKansasCity" className="text-[#2B3E50]" style={{ fontSize: '12px', fontWeight: '400' }}>1587 Prime Kansas City</label>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <input type="checkbox" checked={checkedItems.tocaMaderaHouston} onChange={() => handleCheckboxChange('tocaMaderaHouston')} />
                                                <label htmlFor="tocaMaderaHouston" className="text-[#2B3E50]" style={{ fontSize: '12px', fontWeight: '400' }}>Toca Madera Houston</label>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <input type="checkbox" checked={checkedItems.tocaMaderaLasVegas} onChange={() => handleCheckboxChange('tocaMaderaLasVegas')} />
                                                <label htmlFor="tocaMaderaLasVegas" className="text-[#2B3E50]" style={{ fontSize: '12px', fontWeight: '400' }}>Toca Madera Las Vegas</label>
                                            </div>
                                        </div>

                                        <div className="flex w-100 mt-3 gap-[59px]">
                                            <div className="flex items-center gap-2">
                                                <input type="checkbox" checked={checkedItems.tocaMaderaMiami} onChange={() => handleCheckboxChange('tocaMaderaMiami')} />
                                                <label htmlFor="tocaMaderaMiami" className="text-[#2B3E50]" style={{ fontSize: '12px', fontWeight: '400' }}>Toca Madera Miami</label>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <input type="checkbox" checked={checkedItems.tocaMaderaWestHollywood} onChange={() => handleCheckboxChange('tocaMaderaWestHollywood')} />
                                                <label htmlFor="tocaMaderaWestHollywood" className="text-[#2B3E50]" style={{ fontSize: '12px', fontWeight: '400' }}>Toca Madera West Hollywood</label>
                                            </div>
                                        </div>
                                    </div>

                                </div>

                                <div className="flex w-100 justify-end gap-3 mt-5">
                                    <button className="text-[#151A2E] px-3 py-2 rounded-md bg-[#EDE9E7]" style={{ fontSize: '12px', fontWeight: '400' }} onClick={closeModalDailog}>Cancel</button>
                                    <button className="text-[#151A2E] px-3 py-2 rounded-md bg-[#EDE9E7]" style={{ fontSize: '12px', fontWeight: '400' }} onClick={previous}>Previous</button>
                                    <button className="text-[#151A2E] px-3 py-2 rounded-md bg-[#FFB2A4]" style={{ fontSize: '12px', fontWeight: '400' }}>Save Billing Profile</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Dailog*/}

            {isEditDailogOpen && (
                <div id="static-modal" data-modal-backdrop="static" aria-hidden="true" className="fixed inset-0 z-50  flex justify-center items-center backdrop-brightness-50">
                    <div className="textThemeColor relative p-4 w-[47%] h-[90%]  mt-[60px] mb-[50px] flex flex-col px-6 py-7 bg-white rounded-2xl shadow-2xl">
                        <div className="flex flex-col h-100">
                            <div style={{ position: 'sticky', height: '80px' }}>
                                <div className="flex gap-5 justify-between w-full border-b pb-3">
                                    <div className="flex gap-5">
                                        <span className="text-[#2B3E50] text-sm" style={{ fontWeight: '700' }}>Location Information</span>
                                    </div>
                                    <div className="flex gap-4 items-center">
                                        <div className="flex flex-col justify-center items-center px-2 w-full bg-gray-50 rounded-md h-[33px] cursor-pointer">
                                            <img
                                                loading="lazy"
                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/3426b3b6e3472f922e707946e579fe4a01022bfbaa15f02270e994b20baca493?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
                                                className="object-contain w-full aspect-[6.99] "
                                            />
                                        </div>
                                        <img onClick={closeModalDailog}
                                            loading="lazy"
                                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                            className="shrink-0 self-start mt-2.5 w-4 aspect-square cursor-pointer"
                                        />
                                    </div>
                                </div>
                                <div className="ml-6 text-[#2B3E50] flex gap-[20px] mt-2">
                                    {menus.map((tab: any) => (
                                        <button
                                            key={tab}
                                            className={`p-[2px] ${activeDataTabBorder === tab ? 'text-[#2B3E50]' : 'text-[#9499A1]'} font-family`}
                                            style={{
                                                fontSize: '12px',
                                                fontWeight: '500',
                                                borderBottom: activeDataTabBorder === tab ? '2px solid #2B3E50' : 'none'
                                            }}
                                            onClick={() => setActiveDataTabBorder(tab)}
                                        >
                                            {tab}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="contentScroll" style={{ overflowY: 'auto', height: 'calc(100% - 80px)' }}>
                                {activeDataTabBorder === 'About' && (
                                    <div className="pt-4 pr-8 pl-8 pb-4 w-100">
                                        <div className="w-100">
                                            <span className="text-[12px] text-[#3D475C] font-medium">Business Name</span>
                                            <div className="relative">
                                                <div className="px-2 py-1 border border-[#DEE2E6] rounded-md mt-1">
                                                    <input
                                                        type="text"
                                                        placeholder="Enter location"
                                                        value={inputValue}
                                                        onChange={handleChange}
                                                        className="border-none outline-none w-full text-[12px] text-[#737373]"
                                                    />
                                                </div>
                                                {suggestions.length > 0 && (
                                                    <div className="absolute z-10 mt-1 border border-[#DEE2E6] bg-white rounded-md w-full text-[12px]">
                                                        <div
                                                            onClick={() => handleSuggestionClick('Use My Current Location')}
                                                            className="px-2 py-1 cursor-pointer hover:bg-gray-200 flex gap-2 items-center"
                                                        >
                                                            <img
                                                                loading="lazy"
                                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/8cd6eae3605e15492fff7f177264156c992172636dec8bb0f6b0cb491b305503?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
                                                                className="object-contain w-[20px] aspect-square"
                                                            />
                                                            <span>Use My Current Location</span>
                                                        </div>
                                                        {suggestions.map((suggestion, index) => (
                                                            <div
                                                                key={index}
                                                                onClick={() => handleSuggestionClick(suggestion)}
                                                                className="px-2 py-1 cursor-pointer hover:bg-gray-200 flex gap-2 items-center"
                                                            >
                                                                <img
                                                                    loading="lazy"
                                                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/f329bfecde86e91dc9f2532578bad7014e66a3c619c6c07a1f26540d905531a7?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
                                                                    className="object-contain w-[20px] aspect-square"
                                                                />
                                                                {suggestion}
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        <div className="w-100 flex mt-2 justify-between">
                                            <div className="flex flex-col w-100">
                                                <div className="flex justify-between w-100">
                                                    {/* Left */}
                                                    <div className="flex flex-col">
                                                        <div className="w-100">
                                                            <span className="text-[12px] text-[#3D475C] font-medium">Primary Phone Number</span>
                                                            <div className="px-2 py-1  border border-[#DEE2E6] rounded-md mt-1 w-[90%]">
                                                                <input type="text" placeholder="Primary Phone Number" className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                                            </div>
                                                            <div className="mt-3 flex gap-2">
                                                                <div className="px-2 py-1  border border-[#DEE2E6] rounded-md w-[90%]">
                                                                    <input type="text" placeholder="Additional Phone Number" className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                                                </div>
                                                                <img
                                                                    loading="lazy"
                                                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/46b997be736a9e74c24872547e1b81092cf8fc788fd05595335e235f3267c860?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                    className="shrink-0 aspect-square w-[13px] cursor-pointer"
                                                                />
                                                            </div>
                                                            <div>
                                                                <span className="text-[9px] font-medium">+ Add phone number</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    {/* Right */}
                                                    <div className="flex flex-col ">
                                                        <div className="w-100">
                                                            <span className="text-[12px] text-[#3D475C] font-medium">Location Category</span>
                                                            <div className="w-100 gap-2 flex mt-1">
                                                                <span className="text-[#2B3E50] text-[8px] px-3 py-1 rounded-2xl bg-[#B5D7D1]">Restaurant</span>
                                                                <span className="text-[#2B3E50] text-[8px] px-3 py-1 rounded-2xl bg-[#D7C7B5]">Fusion</span>
                                                                <span className="text-[#2B3E50] text-[8px] px-3 py-1 rounded-2xl bg-[#D7B5BB]">Sushi Bar</span>
                                                                <span className="text-[#2B3E50] text-[8px] px-3 py-1 rounded-2xl bg-[#71D1DE]">Steakhouse</span>
                                                                <span className="text-[8px] px-3 items-center pt-1">...Add Category</span>
                                                            </div>
                                                        </div>
                                                        <div className="w-100 mt-3">
                                                            <span className="text-[12px] text-[#3D475C] font-medium">Location Capacity</span>
                                                            <div className="w-100 gap-2 flex mt-1">
                                                                <span className="text-[#2B3E50] text-[8px] px-3 py-1 rounded-2xl bg-[#C1C8D9]">Restaurant</span>
                                                                <span className="text-[#2B3E50] text-[8px] px-3 py-1 rounded-2xl bg-[#DFBFBF]">Fusion</span>
                                                                <span className="text-[#2B3E50] text-[8px] px-3 py-1 rounded-2xl bg-[#EDE0C2]">Sushi Bar</span>
                                                                <span className="text-[#2B3E50] text-[8px] px-3 py-1 rounded-2xl bg-[#BFD8BF]">Steakhouse</span>
                                                                <span className="text-[#2B3E50] text-[8px] px-3 py-1 rounded-2xl bg-[#E0E3E7]">35/40</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="mt-2">
                                                    <div className="w-100">
                                                        <div className="flex gap-1">
                                                            <span className="text-[12px] text-[#3D475C] font-medium">Address</span>
                                                            <span className="text-[#E11D48] text-[12px]">*</span>
                                                        </div>
                                                        <div className="px-2 py-1  border border-[#DEE2E6] rounded-md w-[100%] mt-1">
                                                            <input type="text" placeholder=" 1755 Allen Pkwy, Suite 101" className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                                        </div>
                                                        <div className="flex mt-2">
                                                            <span className="text-[12px] text-[#3D475C] font-medium">+ Add address line (optional)</span>
                                                        </div>
                                                        <div className="flex w-100 mt-2 justify-between gap-4">
                                                            <div className="px-2 py-1  border border-[#DEE2E6] rounded-md w-[35%] mt-1">
                                                                <input type="text" placeholder=" Houston" className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                                            </div>
                                                            <div className="px-2 py-1  border border-[#DEE2E6] rounded-md w-[35%] mt-1 flex items-center">
                                                                <input type="text" placeholder=" TX" className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                                                <div>
                                                                    <img
                                                                        loading="lazy"
                                                                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                        className="shrink-0 my-auto aspect-square w-[13px] cursor-pointer"
                                                                        alt="Dropdown"
                                                                    />
                                                                </div>
                                                            </div>
                                                            <div className="px-2 py-1  border border-[#DEE2E6] rounded-md w-[25%] mt-1 flex items-center">
                                                                <input type="text" placeholder=" 77019" className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                                                <div>
                                                                    <img
                                                                        loading="lazy"
                                                                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                        className="shrink-0 my-auto aspect-square w-[13px] cursor-pointer"
                                                                        alt="Dropdown"
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="flex gap-1 mt-2">
                                                            <span className="text-[12px] text-[#3D475C] font-medium">Website Link</span>
                                                            <span className="text-[#E11D48] text-[12px]">*</span>
                                                        </div>
                                                        <div className="px-2 py-1  border border-[#DEE2E6] rounded-md w-[50%] mt-1">
                                                            <input type="text" placeholder=" www...." className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                                        </div>
                                                        <div className="flex gap-1 mt-2">
                                                            <span className="text-[12px] text-[#3D475C] font-medium">Social Profiles</span>
                                                        </div>
                                                        <div className="flex gap-3">
                                                            <div className="px-2 py-1  border border-[#DEE2E6] rounded-md  mt-1 flex gap-2">
                                                                <img
                                                                    loading="lazy"
                                                                    srcSet="https://cdn.builder.io/api/v1/image/assets/TEMP/4a832f99227c46ba336ccc2e54dc737e51e15f68fab6d3381fbe1786727710f5?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=100 100w, https://cdn.builder.io/api/v1/image/assets/TEMP/4a832f99227c46ba336ccc2e54dc737e51e15f68fab6d3381fbe1786727710f5?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=200 200w, https://cdn.builder.io/api/v1/image/assets/TEMP/4a832f99227c46ba336ccc2e54dc737e51e15f68fab6d3381fbe1786727710f5?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=400 400w, https://cdn.builder.io/api/v1/image/assets/TEMP/4a832f99227c46ba336ccc2e54dc737e51e15f68fab6d3381fbe1786727710f5?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=800 800w, https://cdn.builder.io/api/v1/image/assets/TEMP/4a832f99227c46ba336ccc2e54dc737e51e15f68fab6d3381fbe1786727710f5?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1200 1200w, https://cdn.builder.io/api/v1/image/assets/TEMP/4a832f99227c46ba336ccc2e54dc737e51e15f68fab6d3381fbe1786727710f5?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1600 1600w, https://cdn.builder.io/api/v1/image/assets/TEMP/4a832f99227c46ba336ccc2e54dc737e51e15f68fab6d3381fbe1786727710f5?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=2000 2000w, https://cdn.builder.io/api/v1/image/assets/TEMP/4a832f99227c46ba336ccc2e54dc737e51e15f68fab6d3381fbe1786727710f5?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
                                                                    className="object-contain w-full aspect-square max-w-[20px]"
                                                                />
                                                                <input type="text" placeholder=" www...." className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                                                <img
                                                                    loading="lazy"
                                                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                    className="shrink-0 my-auto aspect-square w-[13px] cursor-pointer"
                                                                    alt="Dropdown"
                                                                />
                                                            </div>
                                                            <div className="px-2 py-1  border border-[#DEE2E6] rounded-md mt-1 w-[40%]">
                                                                <input type="text" placeholder=" Web Address" className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                                            </div>
                                                        </div>
                                                        <div className="flex mt-2">
                                                            <span className="text-[12px] text-[#3D475C] font-medium">+ Add address line (optional)</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="mt-5 w-100 flex justify-end gap-3">
                                                    <button className="text-[#151A2E] text-[12px] bg-[#EDE9E7] px-4 py-1.5 rounded-md" onClick={closeModalDailog}>Cancel</button>
                                                    <button className="text-[#151A2E] text-[12px] bg-[#FFB2A4] px-3 py-1.5 rounded-md">Save About</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                {activeDataTabBorder === 'Contacts' && (
                                    <div className="pt-4 pr-8 pl-8 pb-4 w-100">
                                        {editContacts.map((item, index) => (
                                            <div className="mt-3" key={index}>
                                                <div>
                                                    <div className="flex gap-1 justify-between">
                                                        <span className="text-[12px] text-[#3D475C] font-medium">{item.type}</span>
                                                        <span className="text-[12px] text-[#3D475C] font-medium">Assign to Location</span>
                                                    </div>
                                                    <div className="flex justify-between w-100 gap-3">
                                                        <div className="px-2 py-1  border border-[#DEE2E6] rounded-md w-[40%] mt-1">
                                                            <input type="text" placeholder={item.name} className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                                        </div>
                                                        <div className="px-2 py-1  border border-[#DEE2E6] rounded-md w-[60%] mt-1">
                                                            <input type="text" placeholder=" +01234567890" className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex flex-col mt-2">
                                                    <div className="flex gap-1">
                                                        <span className="text-[11px] text-[#737373] font-normal">Days & Hours Available</span>
                                                        <img
                                                            loading="lazy"
                                                            src={editContactsDropdownHours === index
                                                                ? "https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                : "https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                            }
                                                            className="shrink-0 my-auto aspect-square w-[13px] cursor-pointer"
                                                            alt={editContactsDropdownHours === index ? "DropUp" : "Dropdown"}
                                                            onClick={() => dropDownContactHours(index)}
                                                        />
                                                    </div>
                                                    {editContactsDropdownHours === index && (
                                                        <div className="w-100 px-4 py-2 mt-2">
                                                            <table className="w-100">
                                                                <thead>
                                                                    <tr>
                                                                        <th className="text-[10px] text-[#737373] font-normal">Day</th>
                                                                        <th className="text-center px-4 text-[10px] text-[#737373] font-normal">Available</th>
                                                                        <th className="text-[10px] pl-8 text-[#737373] font-normal">Start Time</th>
                                                                        <th className="text-[10px] px-2 text-[#737373] font-normal">End Time</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {scheduleDataHours.map((item, index) => (
                                                                        <tr key={index}>
                                                                            <td className="text-[12px] text-[#737373] font-bold">{item.day}</td>
                                                                            <td className="py-2 px-2 text-center"><input type="checkbox" /></td>
                                                                            <td className="py-2 px-2 text-center"><span className="border px-4 py-1 rounded-md text-[11px] text-[#737373] font-normal">{item.open}</span></td>
                                                                            <td className="py-2"><div className="flex gap-3"><span className="border px-4 py-1 rounded-md text-[11px] text-[#737373] font-normal">{item.closed}</span>
                                                                                <Image src={plus} alt="plus" width={15} height={15} /></div>
                                                                            </td>
                                                                        </tr>
                                                                    ))}

                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                        <div className="mt-4 w-100 flex justify-end gap-3">
                                            <button className="text-[#151A2E] text-[12px] bg-[#EDE9E7] px-4 py-1.5 rounded-md" onClick={closeModalDailog}>Cancel</button>
                                            <button className="text-[#151A2E] text-[12px] bg-[#FFB2A4] px-3 py-1.5 rounded-md">Save Contacts</button>
                                        </div>
                                    </div>
                                )}
                                {activeDataTabBorder === 'Hours' && (
                                    <div className="pt-4 pr-8 pl-8 pb-4 w-100">
                                        <div>
                                            <span className="text-[12px] text-[#3D475C] font-medium">Location Hours</span>
                                        </div>
                                        <div className="w-full px-4 py-2">
                                            <div className="flex w-[85%] justify-between px-4 py-2">
                                                <div className="flex flex-col">
                                                    <span className="text-[#737373] text-[11px] font-normal">Day</span>
                                                </div>
                                                <div className="flex w-[40%] justify-between items-center">
                                                    <div className="flex flex-col pl-2">
                                                        <span className="text-[#737373] text-[11px] font-normal">Open</span>
                                                    </div>
                                                    <div className="flex flex-col pr-3">
                                                        <span className="text-[#737373] text-[11px] font-normal">Closed</span>
                                                    </div>
                                                </div>
                                            </div>
                                            {scheduleDataHours.map((item, index) => (
                                                <div key={index} className="flex w-full justify-between px-4 py-2">
                                                    <div className="flex flex-col">
                                                        <span className="text-[#737373] text-[12px] font-bold">{item.day}</span>
                                                    </div>
                                                    <div className="flex gap-4">
                                                        <div className="flex flex-col">
                                                            <span className="border px-4 py-1 rounded-md text-[11px] text-[#737373] font-normal">{item.open}</span>
                                                        </div>
                                                        <div className="flex flex-col">
                                                            <div className="flex gap-2 items-center">
                                                                <span className="border px-4 py-1 rounded-md text-[11px] text-[#737373] font-normal">{item.closed}</span>
                                                                {item.closed !== 'Closed' && (
                                                                    <Image src={plus} alt="plus" width={20} height={20} className="ml-3" />
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="mt-4 w-100 flex justify-end gap-3">
                                            <button className="text-[#151A2E] text-[12px] bg-[#EDE9E7] px-4 py-1.5 rounded-md" onClick={closeModalDailog}>Cancel</button>
                                            <button className="text-[#151A2E] text-[12px] bg-[#FFB2A4] px-3 py-1.5 rounded-md">Save Hours</button>
                                        </div>
                                    </div>
                                )}
                                {activeDataTabBorder === 'Menus' && (
                                    <div className="pt-4 pr-8 pl-8 pb-4 w-100">
                                        <div className="flex gap-1">
                                            <span className="text-[12px] text-[#3D475C] font-medium">Location Menu</span>
                                            <Image src={exclamationMenu} alt="exclamationMenu" className="w-[10px] mt-[5px]" />
                                        </div>
                                        {editMenu.map((item, index) => (
                                            <div className="mt-3" key={index}>
                                                <div className="flex gap-3">
                                                    <div className="px-2 py-1  border border-[#DEE2E6] rounded-md w-[20%] mt-1">
                                                        <input type="text" placeholder={item.type} className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                                    </div>
                                                    <div className="px-2 py-1  border border-[#DEE2E6] rounded-md w-[70%] mt-1">
                                                        <input type="text" placeholder={item.url} className="border-none outline-none w-100 text-[12px] text-[#737373]" />
                                                    </div>
                                                    <img
                                                        loading="lazy"
                                                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/77674ad2d3707b4cdc6edc37f3ffd3b06a0db2544122d213a5de23b3f793c7d1?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
                                                        className="object-contain shrink-0 self-stretch my-auto w-3.5 aspect-square"
                                                    />
                                                    <img
                                                        loading="lazy"
                                                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/5984eff8ade53438c33fcbfa0ebce604bc9efaa9ebdb1f5e3deace7a92669fec?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
                                                        className="object-contain shrink-0 self-stretch my-auto w-4 aspect-square"
                                                    />
                                                </div>
                                                {/* dropDown */}
                                                <div className="flex gap-1 mt-3 pl-4">
                                                    <span className="text-[11px] text-[#737373] font-normal">Days & Hours Available</span>
                                                    <img
                                                        loading="lazy"
                                                        src={editDropDownMenu === index
                                                            ? "https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                            : "https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                        }
                                                        className="shrink-0 my-auto aspect-square w-[13px] cursor-pointer"
                                                        alt={editDropDownMenu === index ? "DropUp" : "Dropdown"}
                                                        onClick={() => dropDownEditMenu(index)}
                                                    />
                                                </div>
                                                {editDropDownMenu === index && (
                                                    <div className="w-100 px-4 py-2 mt-2">
                                                        <table className="w-100">
                                                            <thead>
                                                                <tr>
                                                                    <th className="text-[10px] text-[#737373] font-normal">Day</th>
                                                                    <th className="text-center px-4 text-[10px] text-[#737373] font-normal">Available</th>
                                                                    <th className="text-[10px] pl-8 text-[#737373] font-normal">Start Time</th>
                                                                    <th className="text-[10px] px-2 text-[#737373] font-normal">End Time</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {scheduleDataHours.map((item, index) => (
                                                                    <tr key={index}>
                                                                        <td className="text-[12px] text-[#737373] font-bold">{item.day}</td>
                                                                        <td className="py-2 px-2 text-center"><input type="checkbox" /></td>
                                                                        <td className="py-2 px-2 text-center"><span className="border px-4 py-1 rounded-md text-[11px] text-[#737373] font-normal">{item.open}</span></td>
                                                                        <td className="py-2"><div className="flex gap-3"><span className="border px-4 py-1 rounded-md text-[11px] text-[#737373] font-normal">{item.closed}</span>
                                                                            <Image src={plus} alt="plus" width={15} height={15} /></div>
                                                                        </td>
                                                                    </tr>
                                                                ))}

                                                            </tbody>
                                                        </table>
                                                    </div>
                                                )}

                                            </div>
                                        ))}
                                        <div className="mt-4 w-100 flex justify-end gap-3 items-center">
                                            <span className="text-[#3D475C] text-[9px] font-medium items-center">+ Add menu</span>
                                            <button className="text-[#151A2E] text-[12px] bg-[#EDE9E7] px-4 py-1.5 rounded-md" onClick={closeModalDailog}>Cancel</button>
                                            <button className="text-[#151A2E] text-[12px] bg-[#FFB2A4] px-3 py-1.5 rounded-md">Save Menu</button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}           


