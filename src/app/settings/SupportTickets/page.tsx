'use client'

import Spinner from '../../../components/spinner/spinner';
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import connect from '../../../assets/connect.svg';
import emoji from '../../../assets/emoji-icon.svg';
import reply from '../../../assets/reply.svg';
import assistantIcon from '../../../assets/assistantSupport-tickets-icon.svg';
import axiosInterceptor from '@/interceptors/axiosInterceptor';
import { color } from 'framer-motion';
import './SupportTickets.css';
import '../../globals.css';


interface Message {
	type: string;
	text: string;
	sort: number;
	timestamp: string;
}
interface Session {
	id: string;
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
}

interface PhoneCall {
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

interface Location {
	id: string;
	name: string;
}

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
	concept: string;
	location: string;
}

interface SupportTicketPayload {

	description: string;
	email: string;
	issueType: string;
	name: string;
	phoneNumber: string;
	priorityLevel: string;
	title: string;
	concept: string;
	location: string;
}


interface FormData {
	name: string;
	email: string;
	phoneNumber: string;
	concept: string;
	location: string;
	issueType: string;
	priorityLevel: string;
	SessionId: string;
	title: string;
	description: string;
}

interface FormErrors {
	[key: string]: string;
}


export default function Page() {

	const emptySupportTicket: SupportTicketPayload = {
		description: '',
		email: '',
		issueType: '',
		name: '',
		phoneNumber: '',
		priorityLevel: '',
		title: '',
		concept: '',
		location: '',
	};

	const PriorityLevels = ['All', 'High', 'Medium', 'Low'];
	const IssueTypes = ['System Crash', 'Bug Report', 'Feature Request'];
	const [selctedTicketType, setSlectedTicketType] = useState('All Tickets')
	const [loading, setLoading] = useState(false);
	const [savingSupportTicket, setSavingSupportTicket] = useState(false);
	const [newSupportTicket, setNewSupportTicket] = useState<SupportTicketPayload>(emptySupportTicket);
	const ticketsTypes = ['All Tickets', 'New Tickets', 'On-Going', 'Resolved Tickets'];
	const [createTickets, setCreateTickets] = useState(false);
	const [sesions, setSessions] = useState<Session[]>([]);
	const [sesionsLoading, setSesionsLoading] = useState(false);
	const [selectedSessionId, setSelectedSessionId] = useState<string>();
	const [supportTicketLocation, setSupportTicketLocation] = useState<string>();
	const [messages, setMessages] = useState<Message[]>([]);
	const [allMessages, setAllMessages] = useState<Message[]>([]);
	const [sessionSummary, setSessionSummary] = useState<string|null>(null);
	const [sessionDetailsLoading, setSessionDetailsLoading] = useState(false);
	const [fetchSessionId, setFetchSessionId] = useState<string | null>(null);
	const [showLogs, setShowLogs] = useState<boolean>(false);

	const [formData, setFormData] = useState<FormData>({
		name: '',
		email: '',
		phoneNumber: '',
		concept: '',
		location: '',
		issueType: '',
		priorityLevel: '',
		SessionId: '',
		title: '',
		description: '',
	});

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
		const { name, value } = e.target;
		setFormData((prevData) => ({ ...prevData, [name]: value }));
	};

	const handleLocationDropdownChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
		const { value } = e.target;
		setFormData((prevData) => ({ ...prevData, location: value }));
		// Fetch sessions for the selected location
		getSessions(value);
	};

	const handleSessionDropdownChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
		const { value } = e.target;
		setFormData((prevData) => ({ ...prevData, SessionId: value }));
	};

	async function getSessions(venueId: string, loading: boolean = true) {
		setSesionsLoading(loading);
		let venueIdClause = '';
		if(venueId && venueId !== '') {
			venueIdClause = `?venueId=${venueId}`;
		}
		const sessions_res = await axiosInterceptor(`accounts/${localStorage.getItem("accountId")}/sessions` + venueIdClause);
		if (sessions_res && sessions_res.data && sessions_res.data.sessions && sessions_res.data.sessions.length > 0) {
			setSessions(sessions_res.data.sessions)
		} else {
			setSessions([]);
		}
		setSesionsLoading(false);
	}

	const [selectedLocation, setSelectedLocation] = useState<Location>();

	useEffect(() => {
		if (selectedLocation) {
			getSessions(selectedLocation.id);
		}
	}, [selectedLocation]);

	const onClickCreateTicket = () => {
		setCreateTickets(true);
		setCreateTicketError(false);
		setCreateTicketErrorMsg('');
		setNewSupportTicket(emptySupportTicket);
	}

	const formatDate = (timestamp: number) => {
		const date = new Date(timestamp);

		// Extract parts of the date
		const hours = date.getHours();
		const minutes = date.getMinutes();
		const day = date.getDate();
		const year = date.getFullYear();
		const month = date.toLocaleString('default', { month: 'long' });

		// Convert hours to 12-hour format and determine AM/PM
		const formattedHours = hours % 12 || 12; // Convert '0' hours to '12'
		const formattedMinutes = minutes < 10 ? '0' + minutes : minutes; // Add leading zero if needed
		const period = hours >= 12 ? 'PM' : 'AM';

		// Add ordinal suffix to day
		const ordinalSuffix = (day: number) => {
			if (day > 3 && day < 21) return 'th'; // Covers 11th-13th
			switch (day % 10) {
				case 1: return 'st';
				case 2: return 'nd';
				case 3: return 'rd';
				default: return 'th';
			}
		};

		const formattedDay = day + ordinalSuffix(day);

		// Construct formatted date string
		const formattedDate = `${formattedHours}:${formattedMinutes}${period} ${month} ${formattedDay} ${year}`;

		return formattedDate;
	}


	const changeTicketType = (type: string) => {
		setSlectedTicketType(type)
		let filteredList = supportTicketsAll;
		if (selectedPriority && selectedPriority != 'All') {
			filteredList = supportTicketsAll.filter(item => item.priorityLevel == selectedPriority);
		}
		if (type == 'New Tickets') {
			filteredList = filteredList.filter(item => item.closed !== 1 && isWithinTwoDays(item.createdAt));
		} else if (type == 'On-Going') {
			filteredList = filteredList.filter(item => item.closed !== 1 && isMoreThanTwoDays(item.createdAt));
		} else if (type == 'Resolved Tickets') {
			filteredList = filteredList.filter(item => item.closed === 1);
		}
		setSupportTickets(filteredList);
	}

	const getCircleColourForTicket = (ticket: SupportTicket) => {

		if (ticket.closed === 1) {
			return '#4cb32b'
		} else if (ticket.closed !== 1 && isWithinTwoDays(ticket.createdAt)) {
			return '#FBC02D';
		} else if (ticket.closed !== 1 && isMoreThanTwoDays(ticket.createdAt)) {
			return '#CA2430';
		}
	}


	const isWithinTwoDays = (dateInMilli: number) => {
		const now = Date.now();
		const twoDaysAgo = now - 2 * 24 * 60 * 60 * 1000;
		const isWithinTwoDays = dateInMilli >= twoDaysAgo;
		return isWithinTwoDays;
	}

	const isMoreThanTwoDays = (dateInMilli: number) => {
		const now = Date.now();
		const twoDaysAgo = now - 2 * 24 * 60 * 60 * 1000;
		const isMoreThanTwoDaysOld = dateInMilli < twoDaysAgo;
		return isMoreThanTwoDaysOld;
	}

	// drop down 
	const [supportTickets, setSupportTickets] = useState<SupportTicket[]>([]);
	const [supportTicketsAll, setSupportTicketsAll] = useState<SupportTicket[]>([]);
	const [locations, setLocations] = useState<Location[]>([{ id: '', name: 'All' }]);
	const [isOpenDropDownLocations, setIsOpenDropDownLocations] = useState(false);
	const [isOpenSelectPriority, setSelectPriority] = useState(false)
	const [selectedPriority, setSelectedPriority] = useState<string>()
	const dropdownRef = useRef<HTMLDivElement>(null);

	async function getVenues() {
		setLoading(true);
		const venues_res = await axiosInterceptor(`accounts/${localStorage.getItem("accountId")}/venues?All=true`);
		if (venues_res.data && venues_res.data.length && venues_res.data.length > 0) {
			setLocations(venues_res.data)
			setSelectedLocation(venues_res.data[0]);
			getSupportTickets(venues_res.data[0].id);
			getSessions(venues_res.data[0].id);
		} else {
			setLocations([])
			setSelectedLocation({ id: '', name: 'All Locations' });
			setSupportTickets([]);
			setSessions([]);
		}
		setLoading(false);
	}

	async function getSupportTickets(venueId: string | undefined) {
		
		setLoading(true);
		const support_ticket_res = await axiosInterceptor(`accounts/${localStorage.getItem("accountId")}/supportTickets?venueId=` + venueId);
		setSupportTicketsAll(support_ticket_res.data.supportTickets);
		let filteredList: SupportTicket[] = support_ticket_res.data.supportTickets;
		if (selectedPriority && selectedPriority != 'All') {
			filteredList = filteredList.filter(item => item.priorityLevel == selectedPriority);
		}
		
		const type = selctedTicketType;
		if (type == 'New Tickets') {
			filteredList = filteredList.filter(item => item.closed !== 1 && isWithinTwoDays(item.createdAt));
		} else if (type == 'On-Going') {
			filteredList = filteredList.filter(item => item.closed !== 1 && isMoreThanTwoDays(item.createdAt));
		} else if (type == 'Resolved Tickets') {
			filteredList = filteredList.filter(item => item.closed === 1);
		}
		setSupportTickets(filteredList);
		const firstTicket = filteredList[0];
		toggleTicket(firstTicket.id, firstTicket.sessionId);
		setLoading(false);

	}

	const toggleDropdownLocations = () => {
		setIsOpenDropDownLocations(!isOpenDropDownLocations);
	};

	const onClickSelectPriority = () => {
		setSelectPriority(!isOpenSelectPriority)
	}

	async function createSupportTicket(payload: SupportTicketPayload) {
		setSavingSupportTicket(true);
		try {
			await axiosInterceptor.post(
				`accounts/${localStorage.getItem("accountId")}/venues/${supportTicketLocation}/sessions/${selectedSessionId}/supportTicket`,
				payload
			);
			getSupportTickets(selectedLocation?.id);
			setSavingSupportTicket(false);
		} catch (error) {
			setCreateTicketError(true);
			setCreateTicketErrorMsg('Unknow Error occured while creating the Support ticket, Please try again later.');
		}
		setCreateTickets(false);
	}

	const filterSuportTickets = (priorityLevel: string | undefined) => {
		setIsOpenDropDownLocations(false);
		setSelectedPriority(priorityLevel);
		setSelectPriority(false);
		let filteredList = supportTicketsAll;
		if (priorityLevel && priorityLevel != 'All') {
			filteredList = supportTicketsAll.filter(item => item.priorityLevel == priorityLevel);
		}
		const type = selctedTicketType;
		if (type == 'New Tickets') {
			filteredList = filteredList.filter(item => item.closed !== 1 && isWithinTwoDays(item.createdAt));
		} else if (type == 'On-Going') {
			filteredList = filteredList.filter(item => item.closed !== 1 && isMoreThanTwoDays(item.createdAt));
		} else if (type == 'Resolved Tickets') {
			filteredList = filteredList.filter(item => item.closed === 1);
		}
		setSupportTickets(filteredList);
	}

	const handleOptionClickDropDown = (value: any) => {
		setIsOpenDropDownLocations(false);
		setSelectPriority(false);
		setSelectedLocation(value);
		setSupportTicketLocation(value.id)
		getSessions(value.id);
		getSupportTickets(value.id);
	};

	useEffect(() => {
		setSessionDetailsLoading(false);
		setMessages([])
		setAllMessages([])
		setCreateTicketError(false);
		const handleClickOutside = (event: MouseEvent) => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
				setIsOpenDropDownLocations(false);
				setSelectPriority(false);
			}
		};

		getVenues();

		document.addEventListener('mousedown', handleClickOutside);
		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, []);

	const [errors, setErrors] = useState<FormErrors>({});
	const [createTicketError, setCreateTicketError] = useState(false);
	const [createTicketErrorMsg, setCreateTicketErrorMsg] = useState('');

	const validateForm = () => {
		const newErrors: FormErrors = {};
		const requiredFields: Array<keyof FormData> = ['name', 'email', 'phoneNumber', 'location', 'issueType', 'priorityLevel', 'SessionId', 'title'];

		requiredFields.forEach((field) => {
			if (!formData[field]) {
				newErrors[field] = 'This field is required';
			}
		});

		return newErrors;
	};

	const onClickSubmitSupportTicket = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		const validationErrors = validateForm();

		if (Object.keys(validationErrors).length > 0) {
			setErrors(validationErrors);
			setCreateTicketError(true);
			setCreateTicketErrorMsg('Please fill out all required fields.');
			return;
		}

		setCreateTicketError(false);
		setCreateTicketErrorMsg('');

		// Create the new support ticket payload
		const newTicketPayload: SupportTicketPayload = {
			description: formData.description || '',
			email: formData.email,
			issueType: formData.issueType,
			name: formData.name,
			phoneNumber: formData.phoneNumber,
			priorityLevel: formData.priorityLevel,
			title: formData.title,
			concept: formData.concept,
			location: formData.location,
		};

		try {
			setSavingSupportTicket(true);
			// Call the createSupportTicket function
			await createSupportTicket(newTicketPayload);

			// Create a new SupportTicket object
			const newTicket: SupportTicket = {
				...newTicketPayload,
				closed: 0,
				code: `T${Date.now()}`, // Generate a unique code
				createdAt: Date.now(),
				sessionId: formData.SessionId,
				accountId: `${localStorage.getItem("accountId")}`, // Replace with actual account ID if available
				id: `ST${Date.now()}`, // Generate a unique ID
				venueId: formData.location,
				concept: formData.concept || '',
				location: locations.find(loc => loc.id === formData.location)?.name || '',
			};

			// Update the supportTickets and supportTicketsAll state
			setSupportTickets(prevTickets => [newTicket, ...prevTickets]);
			setSupportTicketsAll(prevTickets => [newTicket, ...prevTickets]);

			// Reset the form
			setFormData({
				name: '',
				email: '',
				phoneNumber: '',
				concept: '',
				location: '',
				issueType: '',
				priorityLevel: '',
				SessionId: '',
				title: '',
				description: '',
			});

			// Close the create ticket form
			setCreateTickets(false);
		} catch (error) {
			console.error('Error creating support ticket:', error);
			setCreateTicketError(true);
			setCreateTicketErrorMsg('An error occurred while creating the support ticket. Please try again.');
		} finally {
			setSavingSupportTicket(false);
		}
	};

	const [openTickets, setOpenTickets] = useState<string[]>([]);
	const [showTicketDetails, setShowTicketDetails] = useState<string[]>([]);

	const toggleTicket = (ticketId: string, sessionId: string) => {
		setOpenTickets(prev => {
			if (prev.includes(ticketId)) {
				// If the ticket is already open, remove it
				return prev.filter(id => id !== ticketId);
			} else {
				// If the ticket is not open, call getSessionDetails
				setFetchSessionId(sessionId);
				return [...prev, ticketId];
			}
		});
	};

	useEffect(() => {
		if (fetchSessionId) {
			getSessionDetails(fetchSessionId);
			setFetchSessionId(null); // Reset fetchTicketId after fetching
		}
	}, [fetchSessionId]);

	useEffect(() => {
		let messages1 = allMessages;
		if (!showLogs) {
			messages1 = messages1.filter((item: any) => item.type !== "log");
		}
		setMessages(messages1);
	}, [showLogs]);

	async function getSessionDetails(sessionId: string)  {
		setSessionDetailsLoading(true);
		const res = await axiosInterceptor.get(
			`accounts/${localStorage.getItem("accountId")}/supportTickets/session/${sessionId}`
		);
		let messages = res.data.messages;
		setAllMessages(res.data.messages);
		if (!showLogs) {
			messages = messages.filter((item: any) => item.type !== "log");
		}
		setMessages(messages);
		setSessionSummary(res.data.summary)
		setSessionDetailsLoading(false);
	};

	const toggleTicketDetails = (ticketId: string) => {
		setShowTicketDetails(prev => 
			prev.includes(ticketId) 
				? prev.filter(id => id !== ticketId)
				: [...prev, ticketId]
		);
	};

	useEffect(() => {
		console.log('Support tickets updated:', supportTickets);
	}, [supportTickets]);

	return (

		<div className='pt-[35px] pb-4 w-full mobile-dashboard desktop-padding-2' style={{ backgroundColor: 'var(--hot-main-color)', borderTopRightRadius: '50px'}}>
			<div className='textThemeColor w-100'>
			<div className="flex items-center ">
                                <div className="mr-2">
                                    <div className="flex items-center gap-[10px] ">
                                        
                                            <h1 className="text-3xl font-bold font-family text-color">Support Tickets</h1>
                                        
                                    </div>

                                    <p className="font-p-small green-color font-family">Noble33</p> {/* This needs to be a token for the account brand or name. */}
                                </div>
                            </div>
				<div className='flex justify-between'>
					<div>
						
					</div>
				</div>
			</div>
			{/* Content */}
			<div className="w-full flex flex-col md:flex-row gap-3  mb-4">
				{/* Left - Ticket List */}
				<div className="w-full md:w-[60%] flex flex-col gap-3">
					<div className="w-full shadow-xl rounded-md p-3 dark-card">
						<div className="w-[100%] flex  flex-col justify-between md:flex-row  gap-3 border-b border-[#C9D0D6] pb-4">
							<div className="md:w-[60%] w-[100%] flex justify-between bg-gray-100 rounded-md bg-blend-normal items-center px-2">
								<div className="flex gap-2 my-auto text-xs text-slate-700 items-center">
									<img
										loading="lazy"
										src="https://cdn.builder.io/api/v1/image/assets/TEMP/e38bb31a29b443f9769927b35be98f80c938dddf774966af3f51480b7bf2fddf?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
										className="object-contain shrink-0 aspect-[0.94] w-[17px] cursor-pointer"
									/>
									<div className="flex">
										<input type="text" placeholder="Search Name..." className="border-none outline-none bg-gray-100 text-gray-500 font-p-small" />
									</div>
								</div>
								
							</div>
							
						<div className='flex flex-row  gap-10'>
							<div className=" w-[auto] md:relative flex flex-row gap-10 items-center">
							<div className="w-auto flex justify-between gap-20 gap-1">
    <span className="w-auto text-nowrap font-p-small text-color">
        {selectedPriority && selectedPriority != 'All' ? selectedPriority : 'Select Priority'}
    </span>
    <img
        loading="lazy"
        src="https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
        className="shrink-0 my-auto aspect-square w-[17px] cursor-pointer"
        alt="Dropdown"
        onClick={onClickSelectPriority}
    />
    {isOpenSelectPriority && (
        <div ref={dropdownRef} className="w-[100px] alternate-text-color absolute mt-2 rounded bg-[#2B3E50]" style={{ top: '57%', left: '0%', textWrap: 'wrap' }}>
            {PriorityLevels.filter((item) => item !== selectedPriority).map((item) => (
                <div
                    key={item}
                    className="pl-2 pr-2 pt-2 pb-2 cursor-pointer hover:bg-[#425f7a]"
                    onClick={() => filterSuportTickets(item + '')}
                >
                    <span className="font-p-small alternate-text-color">{item}</span>
                </div>
            ))}
        </div>
    )}
</div>

<div className="w-auto flex md:gap-2 gap-1 items-center">
    <span className="w-auto text-nowrap font-p-small text-color">
        {selectedLocation ? selectedLocation.name : 'Locations Loading....'}
    </span>
    <img
        loading="lazy"
        src={isOpenDropDownLocations
            ? "https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
            : "https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"}
        className="shrink-0 my-auto aspect-square w-[17px] cursor-pointer"
        alt={isOpenDropDownLocations ? "DropUp" : "Dropdown"}
        onClick={toggleDropdownLocations}
    />
    {isOpenDropDownLocations && (
        <div ref={dropdownRef} className="w-[182px] alternate-text-color absolute mt-2 rounded bg-[#2B3E50]" style={{ top: '59%', right: '3px', textWrap: 'wrap' }}>
            {locations?.map((item) => item.name != selectedLocation?.name && (
                <div
                    key={item.id}
                    className="pl-2 pr-2 pt-2 pb-2 cursor-pointer hover:bg-[#425f7a]"
                    onClick={() => handleOptionClickDropDown(item)}
                >
                    <span className="font-p-small alternate-text-color">{item.name}</span>
                </div>
            ))}
        </div>
    )}
</div>
</div>
						
							<div className="md:w-[40%] w-[40%] flex gap-3 justify-end">
								<button className="bg-[#FFB2A4] px-3 py-2 font-button button-text-color salmon-border-color button-shadow" style={{borderRadius: '6px' }} onClick={onClickCreateTicket}>New Ticket</button>
								
							</div>
						</div></div>
						<div className="flex gap-3">
							{ticketsTypes.map((item, index) => (
								<div key={index} onClick={() => { changeTicketType(item); setCreateTickets(false) }} className={`flex font-p-small text-color pl-1 pt-3 pr-1 pb-2 cursor-pointer ${selctedTicketType === item && !createTickets ? 'text-color border-b-2 border-[var(--text-color)]' : 'text-[var(--text-color)]'}`}>
									<span className="text-color font-p-small">{item}</span>
								</div>
							))}
						</div>
					</div>
					<div className="flex flex-col shadow-xl rounded-md p-3 overflow-y-auto dark-card h-[calc(100vh-200px)]">
						{loading && (
							<Spinner />
						)}
						{!loading && !createTickets && supportTickets.length > 0 && (
						<>
							{supportTickets?.map((item, index) => (
								<div key={index} className="pt-3 textThemeColor border-b pb-3 pl-1 pr-1">
									<div 
										className="flex justify-between items-center cursor-pointer" 
										onClick={() => toggleTicket(item.id, item.sessionId)}
									>
										<div className="flex flex-col">
											<div className="flex gap-2 items-center">
												<div className="h-[12px] w-[12px] rounded-full" style={{ backgroundColor: getCircleColourForTicket(item) }} />
												<span className="font-p-medium text-color">Ticket # {item.code}</span>
											</div>
											<span className="font-p-small text-color text-lg">
												{item.title}
											</span>
											{!openTickets.includes(item.id) && (
												<span className="font-p-small text-color">
													{item.description.substring(0, 50)}...
												</span>
											)}
										</div>
										<div className="flex gap-3 items-center">
    <img
        src={openTickets.includes(item.id) 
            ? "https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&" 
            : "https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"}
        alt="Toggle ticket"
        className="w-5 h-5"
    />
</div>

									</div>
										{openTickets.includes(item.id) && (
											<div className="mt-4">
												<div className="flex justify-between">
													<div className="w-[48%]">
														<p className="font-p-small text-color"><strong>Name:</strong> {item.name}</p>
														<p className="font-p-small text-color"><strong>Email:</strong> {item.email}</p>
														<p className="font-p-small text-color"><strong>Phone:</strong> {item.phoneNumber}</p>
													</div>
													<div className="w-[48%]">
														<p className="font-p-small text-color"><strong>Concept:</strong> {item.concept}</p>
														<p className="font-p-small text-color"><strong>Location:</strong> {item.location}</p>
														<p className="font-p-small text-color"><strong>Priority:</strong> {item.priorityLevel}</p>
													</div>
												</div>
												<div className="mt-4">
													<div className="flex items-center justify-between">
														<h4 className="font-p-medium text-color">Ticket Details</h4>
														<button 
															className="bg-[#FFB2A4] px-3 py-1 font-button text-sm salmon-border-color button-shadow rounded"
															onClick={(e) => {
																e.stopPropagation();
																toggleTicketDetails(item.id);
															}}
														>
															{showTicketDetails.includes(item.id) ? 'Hide' : 'Show'}
														</button>
													</div>
													{showTicketDetails.includes(item.id) && (
														<div className="mt-2">
															<p className="font-p-small text-color">{item.description}</p>
														</div>
													)}
													<div className="mt-2">
															<p className="footnote-small text-color mt-2">Posted at: {formatDate(item.createdAt)}</p>
														</div>
												</div>
											</div>
										)}
									</div>
								))}
							</>
						)}
						{!loading && !createTickets && supportTickets.length == 0 && (
							<>
								<div className="flex gap-2 items-center">
									<span className="font-p-small text-color font-bold">No Support Tickets at this moment.</span>
								</div>
							</>
						)}
						{createTickets && !savingSupportTicket && (
							<form className="w-100" onSubmit={onClickSubmitSupportTicket}>
								<div className="flex flex-col">
									<span className="font-p-medium text-color">Create a Jīnnī Ticket</span>
									<span className="font-p-small text-color font-bold pt-1">Write and address new queries and issues</span>
								</div>
								<div className="flex justify-between w-100 pt-8">
									<div className="flex flex-col w-[30%]">
										<label htmlFor="" className="text-color font-p-small font-medium">Name <span className="text-red">*</span></label>
										<input required type="text" name="name" value={formData.name} onChange={handleInputChange} className="text-gray-400 px-2 py-1.5 border rounded-md border-none outline-none mt-2 text-[12px] w-[100%]" />
									</div>
									<div className="flex flex-col w-[30%]">
										<label htmlFor="" className="text-color font-p-small font-medium">Email <span className="text-red">*</span></label>
										<input required type="text" name="email" value={formData.email} onChange={handleInputChange} className="text-gray-400 px-2 py-1.5 border rounded-md border-none outline-none mt-2 text-[12px] w-[100%]" />
										{errors.email && <span className="text-red-500 text-[12px]">{errors.email}</span>}
									</div>
									<div className="flex flex-col w-[30%]">
										<label htmlFor="" className="text-color font-p-small font-medium">Phone Number <span className="text-red">*</span></label>
										<input required type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleInputChange} className="text-gray-400 px-2 py-1.5 border rounded-md border-none outline-none mt-2 text-[12px] w-[100%]" />
										{errors.phoneNumber && <span className="text-red-500 text-[12px]">{errors.phoneNumber}</span>}
									</div>
								</div>

								<div className="flex justify-between w-100 pt-4">
									<div className="flex flex-col w-[46%]">
										<label htmlFor="" className="font-p-small text-color font-medium">Concept <span className="text-red">*</span></label>
										<input type="text" className="text-gray-400 px-2 py-1.5 border rounded-md border-none outline-none mt-2 text-[12px] w-[100%]" />
									</div>
									<div className="flex flex-col w-[46%]">
										<label htmlFor="" className="text-color font-p-small font-medium">Location <span className="text-red">*</span></label>
										<select
											required
											name="location"
											value={formData.location}
											onChange={handleLocationDropdownChange}
											className="text-gray-400 px-2 py-1.5 border rounded-md border-none outline-none mt-2 text-[12px] w-[100%]"
										>
											<option className="text-color font-p-small" value="">Select a Location</option>
											{locations.map((location, index) => (
												<option className="text-color font-p-small" key={index} value={location.id}>
													{location.name}
												</option>
											))}
										</select>
										{errors.location && <span className="text-red font-p-small">{errors.location}</span>}
									</div>
								</div>

								<div className="flex justify-between w-100 pt-4">
									<div className="flex flex-col w-[46%]">
										<label htmlFor="" className="font-p-small text-color font-medium">Session <span className="text-red">*</span> {sesionsLoading ? <i> loading... </i> : ''}</label>
										<select
											required
											name="SessionId"
											value={formData.SessionId}
											onChange={handleSessionDropdownChange}
											className="text-gray-400 px-2 py-1.5 border rounded-md border-none outline-none mt-2 text-[12px] w-[100%]"
										>
											<option className="text-color font-p-small" value="">Select a Session</option>
											{sesions.map((session, index) => (
												<option className="text-color font-p-small" key={index} value={session.id}>
													{session.intent} . From No Name 
													{session.phoneCalls && session.phoneCalls.length > 0
														? `(${session.phoneCalls[0].phoneFrom})`
														: '(No phone number)'}
												</option>
											))}
										</select>
										{errors.SessionId && <span className="text-red font-p-small">{errors.SessionId}</span>}
									</div>
									<div className="flex flex-col w-[46%]">
										<label htmlFor="" className="font-p-small text-color font-medium">Ticket Title <span className="text-red">*</span></label>
										<input required type="text" name="title" value={formData.title} onChange={handleInputChange} className="text-gray-400 px-2 py-1.5 border rounded-md border-none outline-none mt-2 text-[12px] w-[100%]" />
										{errors.title && <span className="text-red-500 text-[12px]">{errors.title}</span>}
									</div>
								</div>

								<div className="flex justify-between w-100 pt-4">
									<div className="flex flex-col w-[46%]">
										<label htmlFor="" className="font-p-small text-color font-medium">Type of Issue <span className="text-red">*</span></label>
										<select
											required
											name="issueType"
											value={formData.issueType}
											onChange={handleInputChange}
											className="text-gray-400 px-2 py-1.5 border rounded-md border-none outline-none mt-2 text-[12px] w-[100%]"
										>
											<option className="text-color font-p-small" value="" >Select Type of Issue</option>
											{IssueTypes.map((type, index) => (
												<option className="text-color font-p-small" key={index} value={type}>
													{type}
												</option>
											))}
										</select>
									</div>

									<div className="flex flex-col w-[46%]">
										<label htmlFor="" className="font-p-small text-color font-medium">Priority Level <span className="text-red">*</span></label>
										<select
											required
											name="priorityLevel"
											value={formData.priorityLevel}
											onChange={handleInputChange}
											className="text-gray-400 px-2 py-1.5 border rounded-md border-none outline-none mt-2 text-[12px] w-[100%]"
										>
											<option className="text-color font-p-small" value="">Select Priority Level</option>
											{PriorityLevels.map((level, index) => level != 'All' && (
												<option className="text-color font-p-small" key={index} value={level}>
													{level}
												</option>
											))}
										</select>
										{errors.priorityLevel && <span className="text-red font-p-small">{errors.priorityLevel}</span>}
									</div>
								</div>

								<textarea name="description" placeholder="Description" id="" cols={10} rows={10} onChange={handleInputChange} className="w-100 mt-4 font-p-small text-gray-500 border rounded-md px-2 pt-2 text-color">

								</textarea>

								<div className="pt-4 flex gap-3 justify-end">
									<Image src={connect} alt="connect" />
									<button className="text-color bg-[#E9ECEF] px-3 py-2 font-button button-shadow" style={{borderRadius: '6px' }} onClick={() => setCreateTickets(false)}>Cancel</button>
									<button className="text-color bg-[#FFB2A4] px-3 py-2 font-button salmon-border-color button-shadow" style={{borderRadius: '6px' }} type="submit">Create Ticket</button>
								</div>
							</form>
						)}
						{createTickets && savingSupportTicket && (
							<Spinner />
						)}
					</div>
				</div>
				{/* Right - Jīnnī Customer Support */}
				<div className="w-full md:w-[40%] shadow-xl rounded-md p-3 flex flex-col dark-card ">
				<div className="flex flex-col mb-3">
					<div className="flex justify-between items-center">
						<div className="flex flex-col">
							<span className="font-p-medium font-bold text-color">
								Talk with Jīnnī Customer Support
							</span>
							<span className="font-p-small font-normal text-color">
								Let us know if there is a problem
							</span>
						</div>
						<label className="flex items-center space-x-2">
							<input
								type="checkbox"
								className="form-checkbox"
								checked={showLogs}
								onChange={(e) => setShowLogs(e.target.checked)} // Update state on change
							/>
							<span className="font-p-small font-normal text-color">
								Show Logs
							</span>
						</label>
					</div>
				</div>

					<div className="flex-1 border rounded-lg overflow-hidden flex flex-col">
					{sessionDetailsLoading && ( <Spinner size={'medium'}/>)}
					{!sessionDetailsLoading && (
						 <>
						{/*}	<div className="flex flex-col mb-3">
								<span className="font-p-medium font-bold text-color">{sessionSummary}</span>
							</div>
						*/}
						 <div className="flex-1 p-4 pb-3 space-y-4 overflow-y-auto">
								{messages.map((message, index) => (
									<div
										key={index}
										className={`flex  flex-col ${message.type === 'assistant' ? 'items-start' : 'items-end'}`}>
										<div className={'md:max-w-[70%] max-w-[100%]'}>
											<div className="flex gap-2">
												{message.type === 'user' && (
													<div className='text-[10px]'>
														{message.text !== 'Purchase New Services' && message.text !== "Help Renew Service" && message.text !== "Support for Existing Products" && (
															<div>
																<Image src={emoji} alt="" className="cursor-pointer" />
															</div>
														)}
													</div>
												)}

												<div
													className={`font-p-small p-2  w-[98%] break-words ${message.type === 'assistant'
														? 'bg-[#2E746E] text-[#fff] rounded-tl-lg rounded-tr-lg rounded-br-lg'
														: message.text === "Purchase New Services" ||
															message.text === "Help Renew Service" ||
															message.text === "Support for Existing Products"
															? 'bg-[#2E746E] w-[98%] text-[#fff] font-p-small rounded-2xl py-2'
															: 'bg-[#2B3E50] w-[98%] text-[#fff] font-p-small rounded-tl-lg rounded-tr-lg rounded-bl-lg'}`}
												>
													{message.text}
												</div>
												{message.type === 'assistant' && (
													<div>
														{message.text !== 'Purchase New Services' && message.text !== "Help Renew Service" && message.text !== "Support for Existing Products" && (
															<div className="flex gap-1">
																<Image src={reply} alt="" className="cursor-pointer" />
																<Image src={emoji} alt="" className="cursor-pointer" />
															</div>
														)}
													</div>
												)}
											</div>
											<div
												className={`font-p-small ${message.type === 'assistant' || message.type === 'log' ? 'text-[#fff]' : 'text-[#fff] flex justify-end'} mt-1`}
											>
												<div className="flex gap-1">
													{message.text !== 'Purchase New Services' && message.text !== "Help Renew Service" && message.text !== "Support for Existing Products" && (
														<div>
															{message.type === 'user' && (
																<img
																	loading="lazy"
																	src="https://cdn.builder.io/api/v1/image/assets/TEMP/d5606cc22f95a5ac99c8ad19553413e65981bfad61a4e12d411c560c2a3800f7?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
																	className="object-contain aspect-[2.33] w-[20px]" />
															)}
														</div>
													)}
													{message.text !== 'Purchase New Services' && message.text !== "Help Renew Service" && message.text !== "Support for Existing Products" && message.text !== 'Thank you for contacting Jīnnī. By continuing you agree to our privacy policy {jīnnī-privacy-policy-url}.' && (
														<div>
															<div>
																{message.type === 'user' && (
																	<span className='text-color'>{message.timestamp}</span>
																)}
															</div>
															<div className="pl-5">

																{message.type === 'assistant' || message.type === 'log' && (
																	<span>{message.timestamp}</span>
																)}
															</div>
														</div>
													)}
												</div>
											</div>
										</div>
									</div>
								))}
								{/*<div className="flex flex-col items-end pt-3">
									<div className="flex gap-2">
										<span className="font-p-small px-2 rounded-2xl bg-[#2B3E50] py-2 alternate-text-color">Product Service #1</span>
										<span className="font-p-small px-2 rounded-2xl bg-[#2B3E50] py-2 alternate-text-color">Product Service #2</span>
									</div>
									<div className="pt-3">
										<span className="font-p-small px-2 rounded-2xl bg-[#2B3E50] py-2 alternate-text-color">Product Service #3</span>
									</div>
								</div>*/}
							</div>
							<div className="p-3">
									<div className="bg-[#fff] border rounded-full w-100">
										<div className="flex justify-between px-3 py-1.5 rounded-2xl items-center ">
											<div className="flex gap-2.5 items-center my-auto text-xs leading-loose text-neutral-400 w-[80%]">
												<img
													loading="lazy"
													src="https://cdn.builder.io/api/v1/image/assets/TEMP/71ec874950edd3bdf0d5652d78a18eaf92f629c056f7ba8447a94ada176483c7?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
													className="object-contain shrink-0 self-stretch my-auto aspect-[0.95] w-[18px] cursor-pointer" />
												<div className="w-100">
													<input type="text" name="" id="" placeholder="Enter Message..." className="border-none outline-none w-100 text-gray-500" />
												</div>
											</div>
											<div className="flex gap-3 items-center">
												<img
													loading="lazy"
													src="https://cdn.builder.io/api/v1/image/assets/TEMP/c7ef51858265a2c2c8745c3381032c7ec9e98d0c8f4685361071ce5c0dd03b59?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
													className="object-contain shrink-0 self-stretch my-auto aspect-square w-[19px] cursor-pointer" />
												<img
													loading="lazy"
													src="https://cdn.builder.io/api/v1/image/assets/TEMP/b05955f74b1fa4fcaa9c1f43dfc4d7dc35c0253d0ec039f4c401c7278b1d2c7f?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
													className="object-contain shrink-0 self-stretch my-auto aspect-square w-[19px] cursor-pointer" />
												<img
													loading="lazy"
													src="https://cdn.builder.io/api/v1/image/assets/TEMP/d8462a6d841556cd6b90e7e769eb39dcff969945fedf934b84dffabd8ec0b15c?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
													className="object-contain shrink-0 self-stretch my-auto w-7 aspect-square cursor-pointer" />
											</div>
										</div>
									</div>
							</div>
						</>)}
					</div>
				</div>
			</div>
			
			<div className='flex gap-3 mt-4'>
				<span className='text-color font-p-small'>Privacy Policy</span>
				<span className='text-color font-p-small'>Terms of Use</span>
			</div>
		</div>
	);
}
