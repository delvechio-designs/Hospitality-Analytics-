'use client'

import axiosInterceptor from "@/interceptors/axiosInterceptor";
import { useEffect, useRef, useState, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import circleSVG from '../../../assets/circle.svg';
import assistance from '../../../assets/assistance.svg';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import dropDown from '../../../assets/dropDown.svg';
import Image from "next/image";
import '../../custom_theme.scss';
import '../../globals.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import './AccountSettings.css';
import '../../theme.scss';
import { Loader } from '@googlemaps/js-api-loader';
import { AxiosError } from "axios";
import axios from "axios";
import SuccessAnimation from './SuccessAnimation.json';
import Lottie from 'react-lottie';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert, { AlertProps } from '@mui/material/Alert';
import React from 'react';
import { config } from '@/config';
import globalAxiosInterceptor from '@/interceptors/globalAxiosInterceptor';


interface CheckedItems {
    selectAll: boolean;
    primeKansasCity: boolean;
    tocaMaderaHouston: boolean;
    tocaMaderaLasVegas: boolean;
    tocaMaderaMiami: boolean;
    tocaMaderaWestHollywood: boolean;
}

interface Venue {
    id: string;
    businessId?: string;
    name: string;
    casualName?: string;
    users?: User[];
    venueGroup?: {
        id: string;
        name: string;
        address: string;
        country: string;
        createdAt: number;
        updatedAt: number;
    };
    venueGroupId?: string;
    conceptId?: string;
    neighborhood?: string;
    state?: string;
    country?: string;
    postalCode?: string;
    phoneNumberFormatted?: string;
    phoneNumber?: string;
    timezone?: string;
    policies?: string;
    currency?: string;
    website?: string;
    createdAt?: number;
    updatedAt?: number;
    schedules?: Schedule[];
    address?: string;
    about?: {
        hours: BusinessHours;
        jinniPhoneNumber?: string;
        days?: string;
        phoneNumber?: string;
        website?: string;
        placeId?: string;
    };
    menu?: {
        website?: string;
    };
    phones?: {
        number?: string;
    }[];
    contacts: {
        host: string;
        operations: string;
        events: string;
        largeParty: string;
    };
    billingProfileId?: string;
    conceptName?: string;
    city?: string;
}

interface EditLocationFormState {
    id?: string;
    name: string;
    casualName: string;
    address: string;
    phoneNumber: string;
    about: {
        website: string;
        hours?: BusinessHours;
        days?: string;
        jinniPhoneNumber?: string;
    };
    menu: {
        website: string;
    };
    contacts: {
        host: string;
        operations: string;
        events: string;
        largeParty: string;
    };
    billingProfileId?: string;
}

interface PaymentGateway {
    name: string;
    logo: string;
    id: string;
    status: 'reconnect' | 'disconnect';
    description: string;
    apiName: string;
    apiKey: string;
}

interface EditGroup {
    id?: string;
    primaryContact: {
        name: string;
        title: string;
        email: string;
        phoneNumber: string;
    };
    name: string;
    address: string;
    country: string;
    tinEinVat: string;
}

interface ConceptFormData {
    name: string;
    menuUrl: string;
    information: string;
    language: string;
    greeting: string;
    selectedVoice: string;
    selectedGreetingId: string;
    promotionalMessage: string;
    social: {
        instagram: string;
        facebook: string;
        twitterx: string;
        tiktok: string;
    };
    metaData: MetaData;
    venueGroupId: string;
}

interface Greeting {
    id: string;
    start: string;
    end: string;
}

interface Concept {
    id?: string;
    name: string;
    menuUrl: string;
    information: string;
    greeting: string;
    language: string;
    selectedVoice: string;
    selectedGreetingId: string;
    selectedGreeting?: string;
    promotionalMessage: string;
    social: {
        instagram: string;
        facebook: string;
        twitterx: string;
        tiktok: string;
    };
    metaData: MetaData;
    venueGroupId: string;
}

type ContactType = 'host desk' | 'operations' | 'events' | 'large party';

type TenantType = 'super admin' | 'admin' | 'manager' | 'user';

interface UserRoles {
    type: ContactType;
}

interface TenantRoles {
    type: TenantType;
}

interface BillingProfile {
    billingProfileId: string;
    userId?: string;
    billingPerson: string;
    billingPersonTitle: string;
    id: string;
    name: string;
    address: string;
    phoneNumber: string;
    website: string;
    primaryContact: string;
    host: string;
    hostPhoneNumber: string;
    menu: string;
    operations: string;
    operationsPhoneNumber: string;
    events: string;
    eventsPhoneNumber: string;
    days: string;
    hours: string;
    paymentMethods: PaymentMethod[];
    paypalEmail: string;
    associatedLocations: string[];
    associatedConcepts: string[];
    contactRole: UserRoles;
}

interface Location {
    id: string;
    name: string;
    venueGroupId: string;
    conceptId: string;
    address: string;
    neighborhood: string;
    state: string;
    country: string;
    postalCode: string;
    phoneNumberFormatted: string;
    phoneNumber: string;
    timezone: string;
    policies: any;
    currency: string;
    website: string;
    createdAt: number;
    updatedAt: number;
    schedules: Schedule[];
    venueGroup: {
        id: string;
        name: string;
        address: string;
        country: string;
        createdAt: number;
        updatedAt: number;
    },
    about: {
        jinniPhoneNumber?: string;
        website: string;
        hours: BusinessHours;
        days: string;
        placeId?: string;
    };
    contacts: {
        host: string;
        operations: string;
        events: string;
        largeParty: string;
    };
    menu: {
        website: string;
    };
    billingProfileId: string;
    casualName: string;
    conceptName: string;
    users: User[];
    city: string;
    phones?: {
        number?: string;
    }[];
}

interface ContactInfo {
    name: string;
    title: string;
    phoneNumber: string;
    hours: string;
    schedules: {
        Monday: { "0": { start: string; end: string; } };
        Tuesday: { "0": { start: string; end: string; } };
        Wednesday: { "0": { start: string; end: string; } };
        Thursday: { "0": { start: string; end: string; } };
        Friday: { "0": { start: string; end: string; } };
        Saturday: { "0": { start: string; end: string; } };
        Sunday: { "0": { start: string; end: string; } };
    };
}

interface LocationData {
    id: string;
    name: string;
    casualName: string;
    venueGroupId: string;
    conceptId: string;
    neighborhood: string;
    state: string;
    country: string;
    postalCode: string;
    phoneNumberFormatted: string;
    phoneNumber: string;
    timezone: string;
    policies: string;
    currency: string;
    website: string;
    createdAt: number;
    updatedAt: number;
    schedules: Schedule[];
    venueGroup: {
        id: string;
        name: string;
        address: string;
        country: string;
        createdAt: number;
        updatedAt: number;
    },
    users: User[];
    about: {
        jinniPhoneNumber: any;
        address: string;
        phoneNumber: string;
        website: string;
        hours: BusinessHours;
        days: string;
        placeId?: string;
    };
    contacts: {
        host: string;
        operations: string;
        events: string;
        largeParty: string;
    };
    phones?: {
        jinniPhoneNumber?: string;
    }[],
    menu: {
        website: string;
    };
    billingProfileId: string;
    billingPerson: string;
    billing: {
        profile: string;
        paymentMethods: PaymentMethod[];
    };
    concepts: Concept[];
    selectedConcept: string;
    conceptName: string;
    address: string;
    city: string;
}



interface TimeRange {
    start: string;
    end: string;
}

interface Schedule {
    id: string;
    venueId: string;
    dayOfWeek: number;
    startTime: string;
    endTime: string;
}

interface User {
    id: string;
    firstname: string;
    lastname: string;
    email: string;
    phone: string;
    profile: string;
    venues: string[];
}

interface UserFormData {
    id?: string;
    firstname: string;
    lastname: string;
    email: string;
    phone: string;
    venues: string[];
    profile: string;
}
interface VoiceCard {
    name: string;
    voiceStatus: string;
    accent: string;
    description: string;
    profileImage: string;
    sampleImage: string;
    playSampleImage: string;
    selected: boolean;
}



// Add this type for the meta data function
type MetaData = {
    description?: string;
    title?: string;
    [key: string]: any;
};

type Account = {
    id: string;
    name: string;
    email: string;
    createdAt: string | Date;
    updatedAt: string | Date;
    status: 'active' | 'inactive' | 'suspended';
    type: 'personal' | 'business' | 'enterprise';
    settings?: {
        notifications: boolean;
        timezone: string;
        language: string;
    };
    billing?: {
        plan: string;
        subscriptionStatus: 'active' | 'cancelled' | 'past_due';
        paymentMethod?: {
            type: 'credit_card' | 'bank_account';
            last4: string;
            expiryDate?: string;
        };
    };
    permissions?: string[];
    metadata?: Record<string, any>;
    organizationId?: string;
    profileImage?: string;
    phoneNumber?: string;
    address?: {
        street: string;
        city: string;
        state: string;
        country: string;
        postalCode: string;
    };
};

interface BillingProfiles {
    id: string;
    name: string;
    billingPerson: string;
    billingPersonTitle: string;
    paymentMethods: PaymentMethod[];
    paypalEmail: string;
}

interface PaymentMethod {
    type: string;
    details: string; // Card number, PayPal email, etc.
    isPrimary: boolean;
    imageUrl: string;
    lastFour?: string;
    accountNumber?: string;
    routingNumber?: string;
}

declare global {
    interface Window {
        google: typeof google;
    }
}

type TabType = 'Location' | 'Billing' | 'Policies' | 'Integrations';
type IntegrationsTabType = 'Locations';
interface PolicyDetails {
    greeting: string;
    greeting_start: string;
    greeting_end: string;
    booking_policies: {
        large_party_max: number;
        large_party_min: number;
        large_party_cutoff: number;
        min_party_size: number;
        reservation_lead_time_in_days: number;
        same_day_reservations: boolean;
        allow_waitlist: boolean;
        reservation_requests: boolean;
    };
    cancellation_policy: {
        cancellation_cutoff_in_hours: number;
        late_cancellation_fee: number;
        require_credit_card: boolean;
        credit_card_details: string;
    };
    offer_text_confirmation: boolean;
    farewell: string;
    /*message_templates: {
        reservation_confirmation: string;
        cancellation_confirmation: string;
    };*/
    custom_policies: {
        details: string;
    }
    pet_policy: {
        allowed: boolean;
        details: string;
    };
    corkage_fee: {
        amount: number;
        details: string;
    };
    outside_dessert_policy: {
        allowed: boolean;
        details: string;
    };
    parking_instructions: {
        details: string;
    };
    dress_code: string;
    facility_description: {
        sections: any;
        additional_details: string;
    };
    kid_friendly: {
        high_chairs_available: boolean;
        kids_menu: boolean;
        stroller_friendly: boolean;
        details: string;
    };
    dining_sections: {
        name: string;
        slug: string;
        details: string;
    }[];
}

interface Policies {
    [locationId: string]: PolicyDetails;
}

type GoogleDay = 0 | 1 | 2 | 3 | 4 | 5 | 6;

type DayOfWeek = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
type BusinessHours = {
    [key in DayOfWeek]: {
        open: string;
        close: string;
    }
};

interface Integration {
    channels: {
        id?: string;
        app: string;
        appId: string;
        name: string;
        settings: {
            clientId: string;
            expireAt: number;
            accessToken: string;
            clientSecret: string;
        };
        createdAt: number;
        updatedAt: number;
    }[];
}

interface Apps {
    id: string;
    name: string;
    categories: 'RESERVATIONS' | 'CUSTOMERS';
    fields: {
        name: string;
        field: string;
        type: "input" | "select" | "password";
        value: string;
        encrypt: boolean;
    }[];
    active: boolean;
    createdAt: number;
    updatedAt: number;
}

export default function Page() {

    const accountId = process.env.NEXT_PUBLIC_ACCOUNT_ID || '';

    // Hooks and state for handling account, venue, and tab selection
    const router = useRouter();
    const dropdownRef = useRef<HTMLDivElement>(null);
    const searchParams = useSearchParams();
    const fetchSEODescription = async (url: string): Promise<string> => {
        try {
            const response = await axios.get(url);
            const html = response.data;

            // Try to get meta description first
            const metaMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
            if (metaMatch) return metaMatch[1];

            // If no meta description, try to get og:description
            const ogMatch = html.match(/<meta\s+property="og:description"\s+content="([^"]+)"/i);
            if (ogMatch) return ogMatch[1];

            return '';
        } catch (error) {
            console.error('Error fetching SEO description:', error);
            return '';
        }
    };



    const fetchSocialLinks = async (url: string) => {
        try {
            const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`;
            const response = await axios.get(proxyUrl);
            const html = response.data.contents;

            const links = {
                instagram: '',
                facebook: '',
                twitterx: '',
                tiktok: ''
            };

            // Extract potential social links
            const instagramMatch = html.match(/https:\/\/(?:www\.)?instagram\.com\/[^\s"'<>]+/i);
            const facebookMatch = html.match(/https:\/\/(?:www\.)?facebook\.com\/[^\s"'<>]+/i);
            const twitterMatch = html.match(/https:\/\/(?:www\.)?(twitter|x)\.com\/[^\s"'<>]+/i);
            const tiktokMatch = html.match(/https:\/\/(?:www\.)?tiktok\.com\/[^\s"'<>]+/i);

            // Assign matches if found
            if (instagramMatch) links.instagram = instagramMatch[0];
            if (facebookMatch) links.facebook = facebookMatch[0];
            if (twitterMatch) links.twitterx = twitterMatch[0];
            if (tiktokMatch) links.tiktok = tiktokMatch[0];

            console.log('Fetched social links:', links);
            return links;
        } catch (error) {

            return { instagram: '', facebook: '', twitterx: '', tiktok: '' };
        }
    };

    const defaultBusinessHours: BusinessHours = {
        Monday: { open: '11:00 AM', close: '10:00 PM' },
        Tuesday: { open: '11:00 AM', close: '10:00 PM' },
        Wednesday: { open: '11:00 AM', close: '10:00 PM' },
        Thursday: { open: '11:00 AM', close: '10:00 PM' },
        Friday: { open: '11:00 AM', close: '11:00 PM' },
        Saturday: { open: '11:00 AM', close: '11:00 PM' },
        Sunday: { open: '11:00 AM', close: '10:00 PM' }
    };

    const [isBillingKebabMenuOpen, setIsBillingKebabMenuOpen] = useState<string | null>(null);

    // Hooks and state for handling tabs and routing
    const currentType = searchParams?.get('type') || 'location';
    const [activeMainTab, setActiveMainTab] = useState(currentType);
    const [activeTabs, setActiveTabs] = useState<Record<string, TabType>>({});

    const [showParticles, setShowParticles] = useState(false);

    const [showLocations, setShowLocations] = useState(true);

    const mainTabs = [
        { name: 'Group', anchor: '#primary-contact-section' },
        { name: 'Location Management', anchor: '#locations-section' },
        { name: 'Integrations', anchor: '#integrations-section' },
        { name: 'Concepts', anchor: '#concepts-section' },
        { name: 'Users', anchor: '#users-section' }
    ];

    const handleGroupTabClick = (anchor: string) => {
        const element = document.querySelector(anchor);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const handleNewUserChange = (e: React.ChangeEvent<HTMLInputElement>, index?: number, field?: string) => {
        if (index !== undefined && field) {
            const updatedHours = [...newUser.hours];
            updatedHours[index] = {
                ...updatedHours[index],
                [field]: e.target.value,
            };
            setNewUser({ ...newUser, hours: updatedHours });
        } else {
            setNewUser({ ...newUser, [e.target.name]: e.target.value });
        }
    };

    const handleCloseAddUserModal = () => {
        setIsAddUserModalOpen(false);
        setNewUser({
            name: '',
            email: '',
            phoneNumber: '',
            location: '',
            hours: Array(7).fill({ open: '', close: '' })
        });
    };

    // Dropdown logic
    const [selectedValueDropDown, setSelectedValueDropDown] = useState('Tocaya');
    const [isOpenDropDown, setIsOpenDropDown] = useState(false);

    // Add this to your state variables
    const [paymentMethods, setPaymentMethods] = useState(['Credit Card', 'ACH']);



    // Add this function to handle adding a new payment method
    const addNewPaymentMethod = (newMethod: string) => {
        setPaymentMethods([...paymentMethods, newMethod]);
    };

    const toggleDropdownBilling = () => setIsOpenDropDown(!isOpenDropDown);

    const handleOptionClickDropDown = (value: any) => {
        setSelectedValueDropDown(value);
        setIsOpenDropDown(false);
    };

    // Modal state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const openModal = () => {
        setIsModalOpen(true);
    };
    const closeModal = () => {
        setIsModalOpen(false);
    };

    // Payment History Modal state
    const [isPaymentHistoryModalOpen, setIsPaymentHistoryModalOpen] = useState(false);
    const openPaymentHistoryModal = () => {
        setIsPaymentHistoryModalOpen(true);
    };
    const closePaymentHistoryModal = () => {
        setIsPaymentHistoryModalOpen(false);
    };

    // Integrations Modal state
    const [isIntegrationsModalOpen, setIsIntegrationsModalOpen] = useState(false);
    const openIntegrationsModal = () => {
        setIsIntegrationsModalOpen(true);
    };
    const closeIntegrationsModal = () => {
        setIsIntegrationsModalOpen(false);
    };

    // Toggle TIN/EIN visibility
    const [isNumberVisible, setIsNumberVisible] = useState(false);
    const fullNumber = "123456789";
    const maskedNumber = "•••••6789";

    const toggleNumberVisibility = () => {
        setIsNumberVisible(!isNumberVisible);
    };

    // Locations Inner Dropdown States
    const [isAboutOpen, setIsAboutOpen] = useState(false);
    const [isContactsOpen, setIsContactsOpen] = useState(false);
    const [isBillingProfileOpen, setIsBillingProfileOpen] = useState(false);
    const [isCurrentPlanOpen, setIsCurrentPlanOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Concepts dropdown
    const [expandedConcept, setExpandedConcept] = useState<number | null>(null);
    const handleDropdownClick = (index: number) => {
        setExpandedConcept(expandedConcept === index ? null : index);
    };

    //Integrations dropdown

    const handleDropdownClickIntegration = (index: number) => {
        console.log({ index }, "handleDropdownClickIntegration")
        setExpandedIntegration(expandedIntegration === index ? null : index);
    };


    const sortedBusinessHours = (businessHours: any) => {
        return {
            Monday: businessHours.Monday,
            Tuesday: businessHours.Tuesday,
            Wednesday: businessHours.Wednesday,
            Thursday: businessHours.Thursday,
            Friday: businessHours.Friday,
            Saturday: businessHours.Saturday,
            Sunday: businessHours.Sunday,
        };
    }


    const [initialVoiceCards, setInitialVoiceCards] = useState([
        {
            name: 'Sarah',
            voiceStatus: '',
            accent: 'American',
            description: 'Speaks with a warm American accent. Her friendly and welcoming tone puts callers at ease.',
            profileImage: 'https://cdn.builder.io/api/v1/image/assets/TEMP/937cc69cbef63a1e0738bfc99c8f214a48dca1f8a76e7471e0ea8c3bcd34deb0?apiKey=ded84b436c6b4100b72c3ab41f926a6e',
            sampleImage: 'https://cdn.builder.io/api/v1/image/assets/TEMP/2b4a2b5fd1901a839fbb748dde1add7cd2b8270da62c51f307ef72dce4c9fe5c?apiKey=ded84b436c6b4100b72c3ab41f926a6e',
            playSampleImage: 'https://cdn.builder.io/api/v1/image/assets/TEMP/def2f271dd783208073bf3f799b0ef3c2cc4afac43a6b328fbe5239f05edc915?apiKey=ded84b436c6b4100b72c3ab41f926a6e',
            selected: false
        },
        {
            name: 'Jessica',
            voiceStatus: '',
            accent: 'American',
            description: 'Projects a bright American accent. Her enthusiastic and personable manner creates engaging conversations.',
            profileImage: 'https://cdn.builder.io/api/v1/image/assets/TEMP/937cc69cbef63a1e0738bfc99c8f214a48dca1f8a76e7471e0ea8c3bcd34deb0?apiKey=ded84b436c6b4100b72c3ab41f926a6e',
            sampleImage: 'https://cdn.builder.io/api/v1/image/assets/TEMP/2b4a2b5fd1901a839fbb748dde1add7cd2b8270da62c51f307ef72dce4c9fe5c?apiKey=ded84b436c6b4100b72c3ab41f926a6e',
            playSampleImage: 'https://cdn.builder.io/api/v1/image/assets/TEMP/def2f271dd783208073bf3f799b0ef3c2cc4afac43a6b328fbe5239f05edc915?apiKey=ded84b436c6b4100b72c3ab41f926a6e',
            selected: false
        },
        {
            name: 'Matilda',
            voiceStatus: '',
            accent: 'American',
            description: 'Communicates with a clear American accent. Her calm and professional demeanor ensures precise communication.',
            profileImage: 'https://cdn.builder.io/api/v1/image/assets/TEMP/937cc69cbef63a1e0738bfc99c8f214a48dca1f8a76e7471e0ea8c3bcd34deb0?apiKey=ded84b436c6b4100b72c3ab41f926a6e',
            sampleImage: 'https://cdn.builder.io/api/v1/image/assets/TEMP/2b4a2b5fd1901a839fbb748dde1add7cd2b8270da62c51f307ef72dce4c9fe5c?apiKey=ded84b436c6b4100b72c3ab41f926a6e',
            playSampleImage: 'https://cdn.builder.io/api/v1/image/assets/TEMP/def2f271dd783208073bf3f799b0ef3c2cc4afac43a6b328fbe5239f05edc915?apiKey=ded84b436c6b4100b72c3ab41f926a6e',
            selected: false
        },
        {
            name: 'Eric',
            voiceStatus: '',
            accent: 'American',
            description: 'Delivers with a confident American accent. His knowledgeable and attentive approach provides thorough assistance.',
            profileImage: 'https://cdn.builder.io/api/v1/image/assets/TEMP/937cc69cbef63a1e0738bfc99c8f214a48dca1f8a76e7471e0ea8c3bcd34deb0?apiKey=ded84b436c6b4100b72c3ab41f926a6e',
            sampleImage: 'https://cdn.builder.io/api/v1/image/assets/TEMP/2b4a2b5fd1901a839fbb748dde1add7cd2b8270da62c51f307ef72dce4c9fe5c?apiKey=ded84b436c6b4100b72c3ab41f926a6e',
            playSampleImage: 'https://cdn.builder.io/api/v1/image/assets/TEMP/def2f271dd783208073bf3f799b0ef3c2cc4afac43a6b328fbe5239f05edc915?apiKey=ded84b436c6b4100b72c3ab41f926a6e',
            selected: false
        },
        {
            name: 'Daniel',
            voiceStatus: '',
            accent: 'British',
            description: 'Conveys with a polished British accent. His professional and inviting tone creates a sophisticated atmosphere.',
            profileImage: 'https://cdn.builder.io/api/v1/image/assets/TEMP/937cc69cbef63a1e0738bfc99c8f214a48dca1f8a76e7471e0ea8c3bcd34deb0?apiKey=ded84b436c6b4100b72c3ab41f926a6e',
            sampleImage: 'https://cdn.builder.io/api/v1/image/assets/TEMP/2b4a2b5fd1901a839fbb748dde1add7cd2b8270da62c51f307ef72dce4c9fe5c?apiKey=ded84b436c6b4100b72c3ab41f926a6e',
            playSampleImage: 'https://cdn.builder.io/api/v1/image/assets/TEMP/def2f271dd783208073bf3f799b0ef3c2cc4afac43a6b328fbe5239f05edc915?apiKey=ded84b436c6b4100b72c3ab41f926a6e',
            selected: false
        },
        {
            name: 'Lily',
            voiceStatus: '',
            accent: 'British',
            description: 'Expresses with a refined British accent. Her personable and warm manner makes every interaction comfortable.',
            profileImage: 'https://cdn.builder.io/api/v1/image/assets/TEMP/937cc69cbef63a1e0738bfc99c8f214a48dca1f8a76e7471e0ea8c3bcd34deb0?apiKey=ded84b436c6b4100b72c3ab41f926a6e',
            sampleImage: 'https://cdn.builder.io/api/v1/image/assets/TEMP/2b4a2b5fd1901a839fbb748dde1add7cd2b8270da62c51f307ef72dce4c9fe5c?apiKey=ded84b436c6b4100b72c3ab41f926a6e',
            playSampleImage: 'https://cdn.builder.io/api/v1/image/assets/TEMP/def2f271dd783208073bf3f799b0ef3c2cc4afac43a6b328fbe5239f05edc915?apiKey=ded84b436c6b4100b72c3ab41f926a6e',
            selected: false
        }
    ]);

    /*const defaultGreetings = [
        { id: 1, start: "Thank you for calling [Concept Name].", end: "How may I assist you today?" },
        { id: 2, start: "Welcome to [Concept Name].", end: "How can we help you?" },
        { id: 3, start: "Hello, you've reached [Concept Name].", end: "What can we do for you?" }
    ];*/

    const fetchDefaultGreetings = async () => {
        try {
            const response = await globalAxiosInterceptor.get(`/admin/greetings`);


            // Access the venues array from the response
            if (response.data && Array.isArray(response.data.greetings)) {
                setConcepts(response.data.greetings);
                console.log('Greetings set:', response.data.greetings);
            } else {
                console.error('Unexpected data structure:', response.data);
                toast.error('Unexpected data structure received');
            }
        } catch (error) {
            console.error('Error fetching default greetings:', error);
            return []; // Return an empty array or handle the error as needed
        }
    };

    const [defaultGreetings, setDefaultGreetings] = useState<Greeting[]>([]);


    useEffect(() => {
        const loadDefaultGreetings = async () => {
            const greetings = await fetchDefaultGreetings();
            if (greetings) {
                setDefaultGreetings(greetings);
            } else {
                setDefaultGreetings([]); // Set to an empty array if greetings is undefined
            }
        };
        loadDefaultGreetings();
    }, []);
    const CONCEPTS_STORAGE_KEY = "storedConcepts";

    /*const [concepts, setConcepts] = useState<Concept[]>(() => {
        if (typeof window === "undefined") return []; // Handle SSR
 
        const stored = localStorage.getItem(CONCEPTS_STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    });*/



    // Save concepts to localStorage whenever they change

    const [concepts, setConcepts] = useState<Concept[]>([]);
    useEffect(() => {
        const fetchConcepts = async () => {
            try {
                const accountId = localStorage.getItem("accountId");
                if (!accountId) {
                    console.error('Account ID is missing');
                    return;
                }

                console.log('Fetching locations...');
                const response = await globalAxiosInterceptor.get(`/admin/accounts/${accountId}/concepts`);
                console.log('Fetched concepts:', response.data);

                // Access the venues array from the response
                if (response.data && Array.isArray(response.data.concepts)) {
                    setConcepts(response.data.concepts);
                    console.log('Concepts set:', response.data.concepts);
                } else {
                    console.error('Unexpected data structure:', response.data);
                    toast.error('Unexpected data structure received');
                }
            } catch (error) {
                console.error('Error fetching concepts:', error);
                toast.error('Failed to fetch concepts');
            }
        };

        fetchConcepts();
    }, []); // Ensure dependencies are correct





    useEffect(() => {
        if (typeof window === 'undefined' || concepts.length === 0) return;
        try {
            localStorage.setItem(CONCEPTS_STORAGE_KEY, JSON.stringify(concepts));
        } catch (error) {
            console.error('Error saving concepts:', error);
        }
    }, [concepts]);




    const [billingProfiles, setBillingProfiles] = useState<BillingProfile[]>([]); // Shared billing profiles


    const [isSelectBillingProfileModalOpen, setIsSelectBillingProfileModalOpen] = useState(false);
    const [tempSelectedProfile, setTempSelectedProfile] = useState<number | null>(null);
    const [locationBillingProfiles, setLocationBillingProfiles] = useState<number[]>([]);
    const [currentLocationIndex, setCurrentLocationIndex] = useState<number | null>(null);
    const [currentIntegrationIndex, setCurrentIntegrationIndex] = useState<number | null>(null);




    const handleSelectBillingProfile = (locationIndex: number, profileIndex: number) => {
        console.log('Selecting profile:', profileIndex, 'for location:', locationIndex);
        setTempSelectedProfile(profileIndex);
    };

    const [renderKey, setRenderKey] = useState(0);

    const handleConfirmBillingProfile = () => {
        if (currentLocationIndex === null || tempSelectedProfile === null) return;

        setLocations((prevLocations) => {
            const updatedLocations = prevLocations.map((location, index) => {
                if (index === currentLocationIndex) {
                    return {
                        ...location,
                        billingProfileId: billingProfiles[tempSelectedProfile]?.billingProfileId || '',
                    };
                }
                return location;
            });

            // Save updated state to localStorage for persistence
            localStorage.setItem(LOCATIONS_STORAGE_KEY, JSON.stringify(updatedLocations));
            return updatedLocations; // Ensure React state is updated
        });

        // Close modal and reset temporary state
        setIsSelectBillingProfileModalOpen(false);
        setTempSelectedProfile(null);
    };



    // When opening the modal, make sure to set the current location index
    const openBillingProfileModal = (locationIndex: number) => {
        setCurrentLocationIndex(locationIndex);
        setIsSelectBillingProfileModalOpen(true);
    };



    // Checkbox logic
    const [checkedItems, setCheckedItems] = useState<CheckedItems>({
        selectAll: false,
        primeKansasCity: false,
        tocaMaderaHouston: false,
        tocaMaderaLasVegas: false,
        tocaMaderaMiami: false,
        tocaMaderaWestHollywood: false,
    });



    const handleLocationTabClick = (locationId: string, tab: TabType) => {
        setActiveTabs((prev) => ({
            ...prev,
            [locationId]: tab,
        }));
    };


    const [expandedConceptLocation, setExpandedConceptLocation] = useState<number>(-1);



    const handleIntegrationTabClick = (tab: string) => {
        setActiveIntegrationTab(tab);
    };

    const [activeIntegrationTab, setActiveIntegrationTab] = useState('Reservation System Integrations');
    const [expandedIntegration, setExpandedIntegration] = useState<number | null>(null);

    const integrationTabs = [
        "Phone System Integrations",
        "Reservation System Integrations",
        "CRM & POS Integrations",
        "Web & Social Media Integrations"
    ];

    const [expandedGateway, setExpandedGateway] = useState<number | null>(null);

    const openIntegrationModal = (index: number) => {
        if (expandedGateway === index) {
            setExpandedGateway(null); // Collapse if already expanded
        } else {
            setExpandedGateway(index); // Expand if not already expanded
        }
    };

    const closeIntegrationModal = () => {
        setExpandedGateway(null); // Collapse the dropdown
    };


    // Card dropdown

    // Billing plan dropdown logic
    const [isContentVisible, setContentVisible] = useState(false);
    const handleDropdownClickBilling = () => {
        setContentVisible(!isContentVisible);
    };

    // Additional billing dropdown
    const [isPrimaryBilling, setPrimaryBilling] = useState(false);
    const handleDropDownClickPrimaryBilling = () => {
        setPrimaryBilling(!isPrimaryBilling);
    };

    // Additional billing dropdown
    const [isPaymentMethodOpen, setIsPaymentMethodOpen] = useState(false);

    const handleDropDownClickPaymentMethod = () => {
        setIsPaymentMethodOpen(prev => !prev);
    };
    const getStatusStyle = (status: any) => {
        switch (status) {
            case 'Paid':
                return 'bg-[#CFF1E6] text-color';
            case 'Unpaid':
                return 'bg-[#F9D2DA] text-color';
            case 'Change':
                return 'bg-[#FFB2A4] text-color';
            default:
                return 'button-gray text-color';
        }
    };
    const [locationVoices, setLocationVoices] = useState<{ [locationId: string]: number }>({});
    const [locationVoiceSelections, setLocationVoiceSelections] = useState<{ [key: number]: number }>(() => {
        const savedSelections = localStorage.getItem('locationVoiceSelections');
        return savedSelections ? JSON.parse(savedSelections) : {};
    });
    // Initialize voiceCards state with localStorage data
    const [voiceCards, setVoiceCards] = useState<VoiceCard[]>(() => {
        const savedCards = localStorage.getItem('voiceCardsOrder');
        return savedCards ? JSON.parse(savedCards) : initialVoiceCards;
    });

    // Save voiceCards state changes to localStorage
    useEffect(() => {
        localStorage.setItem('voiceCardsOrder', JSON.stringify(voiceCards));
    }, [voiceCards]);
    useEffect(() => {
        const savedCards = localStorage.getItem('voiceCardsOrder');
        if (savedCards) {
            setVoiceCards(JSON.parse(savedCards));
        }
    }, []);
    const handleSelectVoice = (index: number, card: VoiceCard) => {
        // Store the selection for this location
        setLocationVoiceSelections(prev => {
            const newSelections = {
                ...prev,
                [expandedConceptLocation!]: 0  // Always 0 since selected card moves to first position
            };
            localStorage.setItem('locationVoiceSelections', JSON.stringify(newSelections));
            return newSelections;
        });

        // Update the voice cards state
        setVoiceCards(prevCards => {
            // Move selected card to first position
            const newCards = [...prevCards];
            const selectedCard = newCards.splice(index, 1)[0];
            selectedCard.selected = true;
            selectedCard.voiceStatus = 'Selected';

            // Reset other cards
            newCards.forEach(card => {
                card.selected = false;
                card.voiceStatus = '';
            });

            const updatedCards = [selectedCard, ...newCards];
            localStorage.setItem('voiceCardsOrder', JSON.stringify(updatedCards));
            return updatedCards;
        });
    };


    const [expandedUserId, setExpandedUserId] = useState<string | null>(null);
    const [editingUserId, setEditingUserId] = useState<string | null>(null);
    const [activeUserTab, setActiveUserTab] = useState<{ [key: number]: string }>({});


    const [newUser, setNewUser] = useState({
        name: '',
        email: '',
        phoneNumber: '',
        location: '',
        hours: Array(7).fill({ open: '', close: '' })
    });

    const toggleUserExpansion = (userId: string) => {
        setExpandedUserId(expandedUserId === userId ? null : userId);
    };

    const handleUserTabClick = (userId: number, tab: string) => {
        setActiveUserTab(prev => ({ ...prev, [userId]: tab }));
    };

    const [usersData, setUsersData] = useState<User[]>([]);
    const [userBeingEdited, setUserBeingEdited] = useState<User | null>(null);

    const [users, setUsers] = useState<User[]>([]);

    const fetchUsers = async () => {
        try {
            const response = await globalAxiosInterceptor.get(`/admin/accounts/${localStorage.getItem("accountId")}/users`);
            console.log('Fetched users:', response.data.users); // Log the response data

            setUsersData(response.data.users);
            setUsers(response.data.users);
            console.log('Fetched users:', response.data.users);
        } catch (error) {
            console.error('Error fetching users:', error);
            toast.error('Failed to fetch users');
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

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

    // Routing

    const currentLocationType = searchParams?.get('type') || 'Locations';

    const innerLocationTabs = ['Locations', 'Billing', 'Integrations'];

    const handleMainTabClick = (tab: string) => {
        setActiveMainTab(tab);
        if (tab === 'Locations') {
            setShowLocations(true);
        } else {
            setShowLocations(false);
        }
        router.push(`/settings/GroupSettings?type=${tab.toLowerCase()}`);
    };




    // billing 
    const [activeBilling, setActiveBilling] = useState('Billing History');
    const billingTabs = ['Billing History', 'Billing Profiles'];

    // ProgressBar
    const particleStyles = `
    @keyframes particle {
        0% { 
            transform: translate(0, 0) scale(1); 
            opacity: 1; 
        }
        100% { 
            transform: translate(var(--tx), var(--ty)) scale(0); 
            opacity: 0; 
        }
    }
    
    @keyframes particleRotate {
        0% { 
            transform: translate(0, 0) rotate(0deg) scale(1); 
            opacity: 1; 
        }
        100% { 
            transform: translate(var(--tx), var(--ty)) rotate(360deg) scale(0); 
            opacity: 0; 
        }
    }
    
    .particle {
        position: absolute;
        width: var(--size);
        height: var(--size);
        border-radius: 50%;
        animation: var(--animation) var(--duration) ease-out forwards;
        right: 0;  /* Align to the right edge */
        top: 50%;  /* Center vertically */
        transform: translateY(-50%);  /* Adjust for vertical centering */
    }
    `;

    // Enhanced createParticles function with more variety
    const createParticles = () => {
        const particles = [];
        const numParticles = 24; // Increased number of particles

        // Expanded color palette
        const colors = [
            '#B5D7D1', // Original teal
            '#FFB2A4', // Salmon
            '#FFC3D8', // Pink
            '#B8E0D2', // Mint
            '#D4A5A5', // Dusty Rose
            '#9ED2BE', // Sage
        ];

        // Different particle sizes
        const sizes = [3, 4, 5, 6];

        // Different animation durations
        const durations = ['0.8s', '1s', '1.2s'];

        // Different animation types
        const animations = ['particle', 'particleRotate'];

        for (let i = 0; i < numParticles; i++) {
            // Create two layers of particles with different radiuses
            const radius = i % 2 === 0 ? 20 : 30;
            const angle = (i / (numParticles / 2)) * Math.PI * 2;

            const tx = Math.cos(angle) * radius;
            const ty = Math.sin(angle) * radius;

            particles.push(
                <div
                    key={i}
                    className="particle"
                    style={{
                        '--tx': `${tx}px`,
                        '--ty': `${ty}px`,
                        '--size': `${sizes[i % sizes.length]}px`,
                        '--duration': durations[i % durations.length],
                        '--animation': animations[i % animations.length],
                        background: colors[i % colors.length],
                        animationDelay: `${(i * 0.05)}s`
                    } as React.CSSProperties}
                />
            );
        }
        return particles;
    };
    const [daysCompleted, setDaysCompleted] = useState(16);
    const totalDays = 30;

    const progressPercentage = (daysCompleted / totalDays) * 100;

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
    // Update these state and constants
    const ITEMS_PER_PAGE = 6;
    const [currentPage, setCurrentPage] = useState(1);

    // Calculate pagination values
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    const totalPages = Math.ceil(tableData.length / ITEMS_PER_PAGE);
    const currentItems = tableData.slice(startIndex, endIndex);

    // Update pagination functions
    const goToPage = (pageNumber: number) => {
        setCurrentPage(Math.min(Math.max(1, pageNumber), totalPages));
    };

    const goToFirstPage = () => goToPage(1);
    const goToLastPage = () => goToPage(totalPages);
    const goToNextPage = () => goToPage(currentPage + 1);
    const goToPreviousPage = () => goToPage(currentPage - 1);


    const [selectedPayment, setSelectedPayment] = useState<PaymentItem | null>(null);


    interface PaymentItem {
        date: string;
        time: string;
        description: string;
        billingProfile: string;
        amount: string;
        status: string;
        invoice: string;
    }

    const handlePaymentClick = (item: PaymentItem) => {
        setSelectedPayment(item); // Set the clicked item to display in the modal
        openPaymentHistoryModal(); // Open the modal
    };
    // Dailog Box

    // Dailog
    const [isModalOpenUpgradePlan, setIsModalOpenUpgradePlan] = useState(false);
    const [isDeleteLocationModalOpen, setIsDeleteLocationModalOpen] = useState(false);
    const [openKebabMenuId, setOpenKebabMenuId] = useState<string | null>(null);

    const openModalUpgradePlan = () => {
        setIsModalOpenUpgradePlan(true);
    };
    const [isOpenPaymentMethod, setIsOpenPaymentMethod] = useState(false);

    const closeModalDailog = () => {
        setIsModalOpenUpgradePlan(false);

        setIsOpenPaymentMethod(false);
        setIsEditLocationModalOpen(false);
        setIsDeleteLocationModalOpen(false);

    };


    const handleEditLocation = (venue: Venue) => {
        const locationData: Location = {
            id: venue.id,
            name: venue.name || '',
            casualName: venue.casualName || '',
            venueGroupId: venue.venueGroupId || '',
            phones: venue.phones || [],
            conceptId: venue.conceptId || '',
            neighborhood: venue.neighborhood || '',
            state: venue.state || '',
            country: venue.country || '',
            postalCode: venue.postalCode || '',
            phoneNumberFormatted: venue.phoneNumberFormatted || '',
            phoneNumber: venue.phoneNumber || '',
            timezone: venue.timezone || '',
            policies: venue.policies || '',
            currency: venue.currency || '',
            website: venue.website || '',
            createdAt: venue.createdAt || 0,
            updatedAt: venue.updatedAt || 0,
            schedules: venue.schedules || [],
            venueGroup: venue.venueGroup || {
                id: '',
                name: '',
                address: '',
                country: '',
                createdAt: 0,
                updatedAt: 0
            },
            about: {
                jinniPhoneNumber: venue.phones?.[0]?.number || '',
                website: venue.about?.website || '',
                hours: venue.about?.hours || defaultBusinessHours,
                days: venue.about?.days || '',
                placeId: venue.about?.placeId || undefined,
            },
            contacts: {
                host: venue.contacts?.host || '',
                operations: venue.contacts?.operations || '',
                events: venue.contacts?.events || '',
                largeParty: venue.contacts?.largeParty || '',
            },
            menu: {
                website: venue.menu?.website || '',
            },
            billingProfileId: venue.billingProfileId || '',
            conceptName: venue.conceptName || '',
            users: venue.users || [],
            address: venue.address || '',
            city: venue.city || '',
        };

        setEditLocationForm(locationData);
        setIsEditLocationModalOpen(true);
        setEditingLocation(locationData);
    };


    const handleDeleteLocationClick = (location: Location) => {
        setLocationToDelete(location);
        setIsDeleteLocationModalOpen(true);
    };

    const handleDeleteIntegrationClick = (integration: Integration) => {
        console.log({ integration }, "handleDeleteIntegrationClick")
        setIntegrationToDelete(integration);
        setIsDeleteIntegrationModalOpen(true);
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
        setPaymentMethods([option]);
        setCardIsOpen(false);
    };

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

    // Groups START
    useEffect(() => {
        const fetchGroups = async () => {
            try {
                const response = await globalAxiosInterceptor.get(`/admin/accounts/${localStorage.getItem("accountId")}/venues/groups`);
                console.log(response.data, "response.dataGroup")
                if (response.data && Array.isArray(response.data.venueGroups)) {
                    const venueGroups = response.data.venueGroups;

                    if (venueGroups.length > 0) {
                        setEditGroup({ ...venueGroups[0] }); // Update display data with form data
                    }
                    console.log('Groups fetched:', response.data.venueGroups);
                    // You can set the groups to state or handle them as needed
                } else {
                    console.error('Unexpected data structure:', response.data);
                    toast.error('Unexpected data structure received');
                }
            } catch (error) {
                console.error('Error fetching groups:', error);
                toast.error('Failed to fetch groups');
            }
        };

        fetchGroups();
    }, []); // Ensure dependencies are correct

    const [editGroupModal, setEditGroupModal] = useState(false);
    const [editGroup, setEditGroup] = useState({
        // Primary Contact Information
        primaryContact: {
            name: "",
            title: "",
            email: "",
            phoneNumber: "",
        },
        id: "",
        name: "",
        address: "",
        country: "",
        tinEinVat: ""
    });

    // Add a new state for the form
    const [formData, setFormData] = useState({
        primaryContact: {
            name: "",
            title: "",
            email: "",
            phoneNumber: "",
        },
        id: "",
        name: "",
        address: "",
        country: "",
        tinEinVat: ""
    });

    // Update the modal open handler to initialize form data
    const openEditContactModal = () => {
        setFormData({
            ...editGroup, id: editGroup.id || '' // Add id property with fallback
        }); // Copy current values to form
        setEditGroupModal(true);
    };


    const handleEditGroupChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let { name, value } = e.target;
        console.log({ name, value }, "handleEditGroupChange")

        if (name.startsWith("primaryContact.")) {
            const [section, field] = name.split('.');
            setFormData(prev => ({
                ...prev,
                primaryContact: {
                    ...prev.primaryContact,
                    [field]: value
                }
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };

    // Update the submit handler to update the display data only on save
    const handleEditGroupSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setEditGroup({ ...formData }); // Update display data with form data
        setEditGroupModal(false);
        try {
            console.log('Request Data:', formData);
            console.log({ formData });
            const updateGroupResponse = await globalAxiosInterceptor.put(`/admin/accounts/${localStorage.getItem("accountId")}/venues/groups/${formData.id}`, formData);

            console.log('API Location Update Response:', updateGroupResponse);

            if (updateGroupResponse.status === 200 || updateGroupResponse.status === 201) {
                const updatedGroup = {
                    ...formData,
                    //id: updateGroupResponse.data.venue.id
                };

                // Update your state for "venues"
                //setLocations((prevLocations) => [...prevLocations, createdLocation]);
                //setFormData(formData)
                console.log('Venue group updated successfully:', updatedGroup);
                toast.success('Venue group updated successfully');
            } else {
                throw new Error('Failed to update group');
            }
        } catch (error: unknown) {
            console.error('Error updating venue group:', error);
            if (axios.isAxiosError(error)) {
                const errorMessage = error.response?.data?.message || 'Failed to update venue group';
                toast.error(errorMessage);
                console.error('Axios Error Details:', {
                    message: error.message,
                    status: error.response?.status,
                    statusText: error.response?.statusText,
                    headers: error.response?.headers,
                    data: error.response?.data, // Log the response data for more insight
                    config: error.config
                });
            } else {
                toast.error('An unexpected error occurred');
                console.error('Non-Axios Error:', error);
            }
        }


    };
    // Groups END
    const [editContactsDropdownHours, seteditContactsDropdownHours] = useState(null);


    // ... rest of the code ...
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

    const [locationIndex, setLocationIndex] = useState<number>(-1);



    const [expandedBillingProfile, setExpandedBillingProfile] = useState<number | null>(null);
    const handleDropdownClickBillingProfile = (index: number) => {
        setExpandedBillingProfile(expandedBillingProfile === index ? null : index);
    };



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



    const [isAddConceptModalOpen, setIsAddConceptModalOpen] = useState(false);
    const [newConceptData, setNewConceptData] = useState<ConceptFormData>({
        name: '',
        menuUrl: '',
        information: '',
        greeting: '',
        language: '',
        selectedVoice: '',
        selectedGreetingId: "01JJ7NDAHK3061ES1AR6C565ME",
        promotionalMessage: '',
        social: {
            instagram: '',
            facebook: '',
            twitterx: '',
            tiktok: ''
        },
        metaData: {},
        venueGroupId: ''
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        if (name.startsWith('links.')) {
            const linkType = name.split('.')[1];
            setNewConceptData(prev => ({
                ...prev,
                social: {
                    ...prev.social,
                    [linkType]: value
                }
            }));
        } else {
            setNewConceptData(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };

    const handleAddConcept = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const newConcept: Concept = {
                name: newConceptData.name,
                menuUrl: newConceptData.menuUrl,
                greeting: newConceptData.greeting,
                information: newConceptData.information || "No description available",
                language: "en",
                selectedVoice: newConceptData.selectedVoice || initialVoiceCards[0].name,
                selectedGreetingId: newConceptData.selectedGreetingId,
                promotionalMessage: newConceptData.promotionalMessage || "",
                social: {
                    instagram: newConceptData.social.instagram || "",
                    facebook: newConceptData.social.facebook || "",
                    twitterx: newConceptData.social.twitterx || "",
                    tiktok: newConceptData.social.tiktok || "",
                },
                metaData: {},
                venueGroupId: ''
            };

            setConcepts((prevConcepts) => {
                const updatedConcepts = [...prevConcepts, newConcept];
                localStorage.setItem(CONCEPTS_STORAGE_KEY, JSON.stringify(updatedConcepts)); // Save to local storage
                return updatedConcepts;
            });

            setNewConceptData({
                name: "",
                menuUrl: "",
                information: "",
                greeting: "",
                language: "en",
                selectedVoice: "",
                selectedGreetingId: "01JJ7NDAHK3061ES1AR6C565ME",
                promotionalMessage: "",
                social: {
                    instagram: "",
                    facebook: "",
                    twitterx: "",
                    tiktok: "",
                },
                metaData: {},
                venueGroupId: ''
            });

            setIsAddConceptModalOpen(false);
            toast.success("Concept created successfully");
        } catch (error) {
            console.error("Error creating concept:", error);
            toast.error("Failed to create concept");
        }
    };
    useEffect(() => {
        localStorage.setItem(CONCEPTS_STORAGE_KEY, JSON.stringify(concepts));
    }, [concepts]);


    // Add this debug useEffect to help track concept changes
    useEffect(() => {
        console.log('Concepts updated:', concepts);
    }, [concepts]);



    const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);



    const [isEditConceptModalOpen, setIsEditConceptModalOpen] = useState(false);
    const [editingConceptIndex, setEditingConceptIndex] = useState<number | null>(null);
    const [editConceptForm, setEditConceptForm] = useState<Concept | null>(null);
    const [editingConceptData, setEditingConceptData] = useState<ConceptFormData>({
        name: '',
        menuUrl: '',
        information: '',
        greeting: '',
        language: 'en',
        selectedVoice: '',
        selectedGreetingId: "01JJ7NDAHK3061ES1AR6C565ME",
        promotionalMessage: '',
        social: {
            instagram: '',
            facebook: '',
            twitterx: '',
            tiktok: ''
        },
        metaData: {},
        venueGroupId: ''
    });



    const openEditConceptModal = (index: number) => {
        const conceptToEdit = concepts[index];
        setEditingConceptData({
            name: conceptToEdit.name,
            menuUrl: conceptToEdit.menuUrl,
            greeting: conceptToEdit.greeting,
            information: conceptToEdit.information,
            language: conceptToEdit.language,
            selectedVoice: conceptToEdit.selectedVoice,
            selectedGreetingId: conceptToEdit.selectedGreetingId,
            promotionalMessage: conceptToEdit.promotionalMessage,
            social: { ...conceptToEdit.social },
            metaData: conceptToEdit.metaData || {} as MetaData,
            venueGroupId: conceptToEdit.venueGroupId
        });
        setEditingConceptIndex(index);
        setIsEditConceptModalOpen(true);
    };

    const platforms: (keyof ConceptFormData['social'])[] = ['instagram', 'facebook', 'twitterx', 'tiktok'];

    const handleSaveConceptEdit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (editingConceptIndex === null) return;

        // Get the existing concept
        const existingConcept = concepts[editingConceptIndex];

        // Create updated concept by merging existing with changes
        const updatedConcept: Concept = {
            ...existingConcept, // Keep all existing values
            ...editingConceptData, // Override with any changed values
            // Special handling for greeting
            selectedGreeting: defaultGreetings.find(
                (g) => g.id === editingConceptData.selectedGreetingId
            )
                ? defaultGreetings
                    .find((g) => g.id === editingConceptData.selectedGreetingId)!
                    .start.replace('[Concept Name]', editingConceptData.name) +
                (editingConceptData.promotionalMessage
                    ? ` ${editingConceptData.promotionalMessage}`
                    : '') +
                ' ' +
                defaultGreetings.find((g) => g.id === editingConceptData.selectedGreetingId)!.end
                : existingConcept.selectedGreeting,
            // Explicitly update the promotional message
            promotionalMessage: editingConceptData.promotionalMessage || '',
            // Special handling for links
            social: {
                ...existingConcept.social, // Keep existing links
                ...editingConceptData.social, // Override only changed links
            },
        };

        // Update concepts array
        const updatedConcepts = concepts.map((concept, idx) =>
            idx === editingConceptIndex ? updatedConcept : concept
        );

        // Save to state and localStorage
        setConcepts(updatedConcepts);
        localStorage.setItem(CONCEPTS_STORAGE_KEY, JSON.stringify(updatedConcepts));

        // Reset form state
        setIsEditConceptModalOpen(false);
        setEditingConceptData(initialConceptData);
        setEditingConceptIndex(null);
    };




    const handleSocialMediaClick = (platform: string, url: string) => {
        if (!url) return; // Don't open empty URLs
        window.open(url, '_blank');
    };

    const handleSocialMediaChange = (platform: keyof ConceptFormData['social'], value: string) => {
        setNewConceptData(prev => ({
            ...prev,
            social: {
                ...prev.social,
                [platform]: value
            }
        }));
    };
    const [expandedLocations, setExpandedLocations] = useState<Record<number, boolean>>({});

    const [expandedIntegrations, setExpandedIntegrations] = useState<Record<number, boolean>>({});
    // Your handler function

    const handleDropdownClickIntegrations = (index: number) => {
        // Toggle dropdown state
        setExpandedIntegrations(prev => {
            const newState = { ...prev };
            newState[index] = !newState[index];
            return newState;
        });
    };


    const handleDropdownClickLocation = (index: number) => {
        // Toggle dropdown state
        setExpandedLocations(prev => {
            const newState = { ...prev };
            newState[index] = !newState[index];
            return newState;
        });

        // Voice selection logic
        if (locationVoiceSelections[index] === undefined) {
            setLocationVoiceSelections(prev => ({
                ...prev,
                [index]: 0
            }));

            setVoiceCards(prevCards => prevCards.map((card, i) => ({
                ...card,
                selected: i === 0,
                voiceStatus: i === 0 ? 'Selected' : ''
            })));
        } else {
            setVoiceCards(prevCards => prevCards.map((card, i) => ({
                ...card,
                selected: i === locationVoiceSelections[index],
                voiceStatus: i === locationVoiceSelections[index] ? 'Selected' : ''
            })));
        }
    };

    const [isAddLocationModalOpen, setIsAddLocationModalOpen] = useState(false);

    const LOCATIONS_STORAGE_KEY = 'locations';



    const saveToStorage = (key: string, data: any) => {
        try {
            const serializedData = JSON.stringify(data);
            localStorage.setItem(key, serializedData);
        } catch (error) {
            console.error('Error saving to storage:', error);
        }
    };

    const getLocationCity = (address: string | undefined): string => {
        if (!address) return '';

        // Split address by commas and get the city part
        const parts = address.split(',');
        if (parts.length >= 2) {
            return parts[1].trim();
        }
        return '';
    };

    const generateLocationName = (baseName: string, address: string, existingLocations: Venue[]): string => {
        const city = getLocationCity(address);

        // Filter locations with same name and city
        const matchingLocations = existingLocations.filter(location => {
            const locationCity = getLocationCity(location?.address);
            return location.name.startsWith(baseName) && locationCity === city;
        });

        if (matchingLocations.length === 0) {
            return baseName;
        }

        // Find the highest number used
        const numbers = matchingLocations.map(location => {
            const match = location.name.match(new RegExp(`${baseName}\\s*(\\d+)`));
            return match ? parseInt(match[1]) : 0;
        });

        const highestNumber = Math.max(...numbers, 0);
        return `${baseName} ${highestNumber + 1}`;
    };


    const convertGooglePlaceHours = (placeHours: any): BusinessHours => {
        const daysMap: Record<GoogleDay, DayOfWeek> = {
            0: 'Sunday',
            1: 'Monday',
            2: 'Tuesday',
            3: 'Wednesday',
            4: 'Thursday',
            5: 'Friday',
            6: 'Saturday'
        };

        const defaultHours = {
            Monday: { open: '', close: '' },
            Tuesday: { open: '', close: '' },
            Wednesday: { open: '', close: '' },
            Thursday: { open: '', close: '' },
            Friday: { open: '', close: '' },
            Saturday: { open: '', close: '' },
            Sunday: { open: '', close: '' }
        };

        if (!placeHours?.periods) return defaultHours;

        const businessHours: Partial<BusinessHours> = {};

        placeHours.periods.forEach((period: any) => {
            if (period.open && period.close) {
                const day = daysMap[period.open.day as GoogleDay];
                const openTime = `${period.open.time.slice(0, 2)}:${period.open.time.slice(2)}`;
                const closeTime = `${period.close.time.slice(0, 2)}:${period.close.time.slice(2)}`;

                businessHours[day] = { open: openTime, close: closeTime };
            }
        });

        // Fill in any missing days with default hours
        Object.keys(defaultHours).forEach((day) => {
            if (!businessHours[day as DayOfWeek]) {
                businessHours[day as DayOfWeek] = defaultHours[day as DayOfWeek];
            }
        });

        return businessHours as BusinessHours;
    };







    const defaultSchedules = {
        Monday: { "0": { start: "9:00", end: "17:00" } },
        Tuesday: { "0": { start: "9:00", end: "17:00" } },
        Wednesday: { "0": { start: "9:00", end: "17:00" } },
        Thursday: { "0": { start: "9:00", end: "17:00" } },
        Friday: { "0": { start: "9:00", end: "17:00" } },
        Saturday: { "0": { start: "9:00", end: "17:00" } },
        Sunday: { "0": { start: "9:00", end: "17:00" } }
    };

    const defaultContact: ContactInfo = {
        name: '',
        title: '',
        phoneNumber: '',
        hours: '',
        schedules: defaultSchedules
    };

    const createNewHoursObject = (): BusinessHours => ({
        Monday: { open: '', close: '' },
        Tuesday: { open: '', close: '' },
        Wednesday: { open: '', close: '' },
        Thursday: { open: '', close: '' },
        Friday: { open: '', close: '' },
        Saturday: { open: '', close: '' },
        Sunday: { open: '', close: '' }
    });

    const fetchNewJinniPhoneNumber = async (phoneNumber: string) => {
        try {
            const accountId = localStorage.getItem("accountId");
            if (!accountId) {
                console.error('Account ID is missing');
                return;
            }


            const response = await globalAxiosInterceptor.post(`/admin/accounts/${accountId}/telephony/phones/numbers/search`, {
                country: "US",
                state: "CA"
            });
            const { data } = response;
            if (data) {
                const jinniPhoneNumber = data.data[0]?.phone_number
                console.log({ data }, "AAAAA", jinniPhoneNumber)
                setNewLocationData((prevData: any) => ({
                    ...prevData,
                    about: {
                        jinniPhoneNumber,
                        ...prevData.about,
                    },
                }));
                return jinniPhoneNumber
            } else {
                alert("No phone number found for the specified location.");
            }
        } catch (error) {
            console.error("Error fetching Jinni phone number:", error);
            alert("Failed to fetch Jinni phone number.");
        }
        return ''
    };


    // Function to handle Jinni Phone Number update in Add Location Modal
    const handleJinniPhoneNumberUpdate = async () => {

        if (!newLocationData.phoneNumber) {
            alert("Base phone number is required to generate a Jinni phone number.");
            return;
        }
        const generatedNumber = await fetchNewJinniPhoneNumber(editLocationForm.phoneNumber);

        setNewLocationData((prevData) => ({
            ...prevData,
            about: {
                ...prevData.about,
                jinniPhoneNumber: generatedNumber,
            },
        }));
    };

    // Function to handle Jinni Phone Number update in Edit Location Modal
    const handleEditJinniPhoneNumberUpdate = async () => {
        if (!editLocationForm.phoneNumber) {
            alert("Base phone number is required to generate a Jinni phone number.");
            return;
        }

        const generatedNumber = await fetchNewJinniPhoneNumber(editLocationForm.phoneNumber);
        console.log({ generatedNumber });
        setEditLocationForm((prevData: any) => ({
            ...prevData,
            about: {
                ...prevData.about,
                jinniPhoneNumber: generatedNumber || '',
            },
        }));
    };

    const initialLocationData: LocationData = {
        id: '',
        name: '',
        casualName: '',
        venueGroupId: '',
        conceptId: '',
        neighborhood: '',
        state: '',
        country: '',
        postalCode: '',
        phoneNumberFormatted: '',
        phoneNumber: '',
        timezone: '',
        policies: '',
        currency: '',
        website: '',
        createdAt: 0,
        updatedAt: 0,
        schedules: [],
        venueGroup: {
            id: '',
            name: '',
            address: '',
            country: '',
            createdAt: 0,
            updatedAt: 0
        },
        users: [],
        about: {
            address: '',
            phoneNumber: '',
            jinniPhoneNumber: '',
            website: '',
            hours: createNewHoursObject(),
            days: '',
            placeId: ''
        },
        phones: [],
        contacts: {
            host: '',
            operations: '',
            events: '',
            largeParty: ''
        },
        menu: {
            website: ''
        },
        billingProfileId: '',
        billingPerson: '',
        billing: {
            profile: '',
            paymentMethods: []
        },
        concepts: [],
        selectedConcept: '',
        conceptName: '',
        address: '',
        city: '',
    };

    const [newLocationHours, setNewLocationHours] = useState<BusinessHours>({
        Monday: { open: '', close: '' },
        Tuesday: { open: '', close: '' },
        Wednesday: { open: '', close: '' },
        Thursday: { open: '', close: '' },
        Friday: { open: '', close: '' },
        Saturday: { open: '', close: '' },
        Sunday: { open: '', close: '' }
    });

    const [newLocationData, setNewLocationData] = useState<LocationData>(initialLocationData);

    const updateContact = (
        contactType: keyof LocationData['contacts'],
        field: string,
        value: string
    ) => {
        setNewLocationData((prev: LocationData): LocationData => ({
            ...prev,
            contacts: {
                ...prev.contacts,
                [contactType]: value
            }
        }));
    };

    const [currentStep, setCurrentStep] = useState(1);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [transitionMessage, setTransitionMessage] = useState('');
    const [isSuccessAnimationVisible, setIsSuccessAnimationVisible] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false); // Track success state


    const successLottieOptions = {
        loop: false,
        autoplay: true,
        animationData: SuccessAnimation,
        rendererSettings: {
            preserveAspectRatio: 'xMidYMid slice',
        },
    };

    const [messageIndex, setMessageIndex] = useState(0);

    const totalSteps = 4;

    const stepTitles = {
        1: "Search Location",
        2: "Location Details",
        3: "Menu & Billing",
        4: "Contacts",

    };



    // Validation functions for each step
    const validateStep1 = () => {
        return newLocationData.name.length > 0;
    };

    const validateStep2 = () => {
        const { address, phoneNumber, website, hours } = newLocationData.about;
        // Check if hours object exists and has all required days
        const hasValidHours = hours &&
            Object.keys(hours).length === 7 &&
            Object.values(hours).every(({ open, close }) => open && close);

        return address.length > 0 &&
            phoneNumber.length > 0 &&
            website.length > 0 &&
            hasValidHours;
    };

    const validateStep4 = () => {
        const { host, operations, events, largeParty } = newLocationData.contacts;
        return [host, operations, events, largeParty].every(contact =>
            contact.length > 0
        );
    };

    const validateStep3 = () => {
        return newLocationData.billing.profile.length > 0;
        return newLocationData.menu.website.length > 0;
    };



    const validateCurrentStep = () => {
        const validations = {
            1: validateStep1,
            2: validateStep2,
            3: validateStep3,
            4: validateStep4,
        };
        return validations[currentStep as keyof typeof validations]();
    };

    // const showTransitionMessages = async (step: number) => {
    //     const messages = transitionMessages[step as keyof typeof transitionMessages] || [];

    //     for (const message of messages) {
    //         setTransitionMessage(message);
    //         await new Promise(resolve => setTimeout(resolve, 800)); // Show each message for 800ms
    //     }
    // };





    const handleNextStep = async () => {
        // Reset particles first
        setShowParticles(false);

        // Scroll to top if needed
        const modalContent = document.querySelector('.modal-content-scroll');
        if (modalContent) {
            modalContent.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }

        setIsTransitioning(true);
        const nextStep = currentStep + 1;

        // // Show transition messages
        // await showTransitionMessages(currentStep);

        // Update step
        setCurrentStep(nextStep);

        // Show particles after progress bar transition
        setTimeout(() => {
            setShowParticles(true);
        }, 300); // Adjust timing to match your transition duration

        setIsTransitioning(false);
    };

    const handlePreviousStep = async () => {
        setIsTransitioning(true);
        const prevStep = currentStep - 1;



        setCurrentStep(prevStep);
        setIsTransitioning(false);
    };

    const getCleanBusinessName = (name: string): string => {
        if (!name) return "";

        // Allowable directional words that are part of legitimate business names
        const whitelistRegex = /\b(?:east los|west coast|south street|north end)\b/i;

        // Regex to identify location indicators (e.g., "Houston", "Downtown")
        const locationRegex = /\b(?:west|east|north|south|northeast|northwest|southeast|southwest|central|houston|las vegas|miami|scottsdale|new york|san francisco|chicago|hollywood|downtown|uptown|midtown|district|heights|village|plaza|market|valley|commons|park|station|ridge|square|garden|hills|lake|point|terrace)\b.*$/i;

        // If the name matches a legitimate pattern, skip cleaning
        if (whitelistRegex.test(name)) {
            return name.trim();
        }

        // Clean the business name by removing location indicators
        const cleanedName = name.split(/[-:,]/)[0].replace(locationRegex, "").trim();

        console.log(`Original name: "${name}" -> Cleaned: "${cleanedName}"`); // Debugging
        return cleanedName;
    };



    const Alert = React.forwardRef<HTMLDivElement, AlertProps>(function Alert(props, ref) {
        return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
    });

    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");

    const handleSnackbarClose = (event?: React.SyntheticEvent | Event, reason?: string) => {
        if (reason === "clickaway") return;
        setSnackbarOpen(false);
    };

    const handleSnackbarClick = () => {
        const conceptsSection = document.getElementById("concepts-section");
        if (conceptsSection) {
            conceptsSection.scrollIntoView({ behavior: "smooth" });
            setSnackbarOpen(false);
        }
    };

    const triggerSnackbar = (message: string) => {
        setSnackbarMessage(message);
        setSnackbarOpen(true);
    };

    const fetchBusinessNameFromGoogle = async (placeId: string | undefined): Promise<string | null> => {
        if (!placeId) return null;

        const service = new google.maps.places.PlacesService(document.createElement("div"));
        return new Promise((resolve, reject) => {
            service.getDetails({ placeId }, (place, status) => {
                if (status === google.maps.places.PlacesServiceStatus.OK && place?.name) {
                    console.log({ place })
                    resolve(place.name);
                } else {
                    reject("Failed to fetch business name.");
                }
            });
        });
    };

    const [tempSelectedUser, setTempSelectedUser] = useState<User | null>(null);

    const [currentLocationUserIndex, setCurrentLocationUserIndex] = useState<string | null>(null);


    const fetchBrandMetaData = async (url: string): Promise<MetaData> => {
        try {
            const response = await fetch(`/api/meta-data?url=${encodeURIComponent(url)}`);
            if (!response.ok) throw new Error("Failed to fetch brand metadata");
            return await response.json();
        } catch (error) {
            console.error("Error fetching brand metadata:", error);
            return {};
        }
    };

    const handleAddLocation = async (e: React.FormEvent) => {
        e.preventDefault();
        /*if (!validateCurrentStep()) {
            alert("Please complete all required fields for this step.");
            return;
        }
 
        if (currentStep < totalSteps) {
            setCurrentStep((prevStep) => prevStep + 1);
            return;
        }*/

        setIsTransitioning(true);
        setTransitionMessage("Creating your new location");
        await new Promise((resolve) => setTimeout(resolve, 3000));

        try {
            console.group('Location Creation Process');
            console.log('Starting location creation process');

            const extractCityFromAddress = (address: string): string => {
                const parts = address.split(",");
                return parts.length > 1 ? parts[1].trim().toLowerCase() : "";
            };

            const fetchedBusinessName = await fetchBusinessNameFromGoogle(newLocationData.about.placeId);
            const businessName = fetchedBusinessName || getCleanBusinessName(newLocationData.name?.trim() || "");
            if (!businessName) throw new Error("Business name is missing or invalid.");

            const baseConceptName = getCleanBusinessName(businessName);
            console.log(`Base Concept Name: ${baseConceptName}`);

            // =================== COMMENTING OUT CONCEPT CREATION START ===================
            /*
            let concept = concepts.find(
                (c) => getCleanBusinessName(c.name).toLowerCase() === baseConceptName.toLowerCase()
            );
    
            let isNewConceptCreated = false;
    
            if (!concept) {
                setTransitionMessage("Creating Concept Profile...");
                await new Promise((resolve) => setTimeout(resolve, 2000));
    
                console.log(`Creating new concept: ${baseConceptName}`);
                const websiteUrl = newLocationData.about.website;
    
                let brandInfo = `${baseConceptName} - A premier dining destination.`;
                let metaData = null;
    
                if (websiteUrl) {
                    try {
                        metaData = await fetchBrandMetaData(websiteUrl);
                        console.log("Fetched Meta Data:", metaData);
                        brandInfo = metaData?.description || metaData?.title || brandInfo;
                    } catch (error) {
                        console.error("Error fetching meta data:", error);
                    }
                }
    
                const socialLinks = websiteUrl
                    ? await fetchSocialLinks(websiteUrl)
                    : {
                        instagram: '',
                        facebook: '',
                        twitterx: '',
                        tiktok: '',
                    };
    
                concept = {
                    name: baseConceptName,
                    menuUrl: newLocationData.menu.website || "",
                    information: brandInfo,
                    language: "en",
                    selectedVoice: initialVoiceCards[0].name,
                    selectedGreetingId: 1,
                    selectedGreeting: `Welcome to ${baseConceptName}! How may we assist you today?`,
                    promotionalMessage: "",
                    social: socialLinks,
                    metaData: metaData || {},
                };
    
                try {
                    console.log('Attempting to create concept in API:', concept);
                    const conceptResponse = await axiosInterceptor.post(
                        `accounts/${localStorage.getItem("accountId")}/concepts`,
                        concept
                    );
                    console.log('API Concept Creation Response:', conceptResponse.data);
                    
                    if (conceptResponse.data.success) {
                        concept = conceptResponse.data.concept;
                        console.log('Concept created successfully in API');
                    }
                } catch (error: unknown) {
                    const apiError = error as ApiError;
                    console.error("API Concept Creation Error:", apiError.response?.data);
                    // Continue with local storage as backup
                }
    
                // Update local storage as backup
                setConcepts((prevConcepts) => {
                    const updatedConcepts = [...prevConcepts, concept!];
                    localStorage.setItem(CONCEPTS_STORAGE_KEY, JSON.stringify(updatedConcepts));
                    return updatedConcepts;
                });
    
                isNewConceptCreated = true;
            }
            */
            // =================== COMMENTING OUT CONCEPT CREATION END ===================

            // Test GET request first
            /*try {
                console.log('Testing GET venues endpoint...');
                const testGet = await axiosInterceptor.get(`/accounts/${localStorage.getItem("accountId")}/venues`);
                console.log('Full GET URL:', testGet.config.url);  // Add this line
                console.log('GET venues test successful:', testGet.data);
            } catch (error) {
                console.error('GET venues test failed:', error);
            }*/


            setTransitionMessage("Verifying Location Configuration");
            await new Promise((resolve) => setTimeout(resolve, 2000));

            const newLocationCity = extractCityFromAddress(newLocationData.address);
            const matchingLocations = locations.filter(
                (location) =>
                    getCleanBusinessName(location.name).toLowerCase() === baseConceptName.toLowerCase()
            );
            const sameCityLocations = matchingLocations.filter(
                (location) => extractCityFromAddress(location.address) === newLocationCity
            );

            const suffix = sameCityLocations.length > 0 ? ` #${sameCityLocations.length + 1}` : "";
            const selectedBillingProfileId = newLocationData.billingProfileId || selectedBillingProfile?.billingProfileId || '';
            const selectedHostUser = tempSelectedUser?.firstname || newLocationData.contacts.host;

            const newLocation = {
                id: `loc_${Date.now()}`,
                name: `${businessName}${suffix}`,
                conceptName: baseConceptName, // Changed from concept?.name to use baseConceptName directly
                venueGroupId: newLocationData.venueGroupId || '',
                conceptId: newLocationData.conceptId || '',
                neighborhood: newLocationData.neighborhood || '',
                state: newLocationData.state || '',
                country: newLocationData.country || '',
                postalCode: newLocationData.postalCode || '',
                phoneNumberFormatted: newLocationData.phoneNumberFormatted || '',
                phoneNumber: newLocationData.phoneNumber || '',
                timezone: newLocationData.timezone || '',
                policies: newLocationData.policies || '',
                currency: newLocationData.currency || '',
                website: newLocationData.website || '',
                createdAt: newLocationData.createdAt || 0,
                updatedAt: newLocationData.updatedAt || 0,
                schedules: newLocationData.schedules || [],
                venueGroup: newLocationData.venueGroup || {
                    id: '',
                    name: '',
                    address: '',
                    country: '',
                    createdAt: 0,
                    updatedAt: 0
                },
                users: newLocationData.users || [],
                about: {
                    address: newLocationData.address,
                    phoneNumber: newLocationData.phoneNumber,
                    jinniPhoneNumber: newLocationData.about.jinniPhoneNumber,
                    website: newLocationData.about.website,
                    hours: businessHours,
                    days: newLocationData.about.days,
                },
                contacts: {
                    host: selectedHostUser,
                    operations: newLocationData.contacts.operations,
                    events: newLocationData.contacts.events,
                    largeParty: newLocationData.contacts.largeParty,
                },
                menu: {
                    website: newLocationData.menu.website,
                },
                billingProfileId: selectedBillingProfileId,
                businessName: baseConceptName,
                casualName: newLocationData.casualName,
                policy: newLocationData.policies,
                address: newLocationData.address,
                city: newLocationData.city,
            };

            try {
                console.log('Request Data:', newLocation);
                const locationResponse = await globalAxiosInterceptor.post(`/admin/accounts/${localStorage.getItem("accountId")}/venues`, newLocation);

                console.log('API Location Creation Response:', locationResponse);

                if (locationResponse.status === 200 || locationResponse.status === 201) {
                    const createdLocation = {
                        ...newLocation,
                        id: locationResponse.data.venue.id
                    };

                    // Update your state for "venues"
                    setLocations((prevLocations: any) => [...prevLocations, createdLocation]);
                    console.log('Location created successfully:', createdLocation);
                    toast.success('Location created successfully');
                    throw new Error('Failed to create location');
                }
            } catch (error: unknown) {
                console.error('Error creating location:', error);
                if (axios.isAxiosError(error)) {
                    const errorMessage = error.response?.data?.message || 'Failed to create location';
                    toast.error(errorMessage);
                    console.error('Axios Error Details:', {
                        message: error.message,
                        status: error.response?.status,
                        statusText: error.response?.statusText,
                        headers: error.response?.headers,
                        data: error.response?.data, // Log the response data for more insight
                        config: error.config
                    });
                } else {
                    toast.error('An unexpected error occurred');
                    console.error('Non-Axios Error:', error);
                }
            }

            console.groupEnd();

            // Remove concept-related snackbar
            // if (isNewConceptCreated) {
            //     setSnackbarMessage(`Concept successfully created for ${businessName}.`);
            //     setSnackbarOpen(true);
            // }

            setNewLocationData(initialLocationData);
            setSelectedBillingProfile(null);
            setCurrentStep(1);
            setIsAddLocationModalOpen(false);
            setTransitionMessage("");
            toast.success('Location created successfully');

        } catch (error) {
            console.error("Error in handleAddLocation:", error);
            toast.error("Failed to create location.");
        } finally {
            setIsTransitioning(false);
        }
    };



    const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
    const [newUserData, setNewUserData] = useState<UserFormData>({
        firstname: '',
        lastname: '',
        email: '',
        phone: '',
        profile: '',
        venues: [],
    });

    // Add these handler functions
    const handleUserInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setNewUserData(prev => ({
            ...prev,
            [name]: value
        }));
    };




    const handleAddUser = async (e: React.FormEvent) => {
        e.preventDefault();


        let userDataToCreate = {
            ...newUserData,
            venues: newUserData.venues
        };

        console.log({ userDataToCreate })
        const usersResponse = await globalAxiosInterceptor.post(`/admin/accounts/${localStorage.getItem("accountId")}/users`, userDataToCreate);

        console.log('API Users create Response:', usersResponse);
        if (usersResponse.status === 200 || usersResponse.status === 201) {


            const newUser: User = {
                firstname: newUserData.firstname,
                lastname: newUserData.lastname,
                profile: newUserData.profile,
                email: newUserData.email,
                phone: newUserData.phone,
                venues: newUserData.venues,
                id: ''
            };

            const updatedUsers = [...usersData, newUser];
            setUsersData(updatedUsers);

            // Save to localStorage
            localStorage.setItem('usersData', JSON.stringify(updatedUsers));

            // Reset form
            setNewUserData({
                firstname: '',
                lastname: '',
                email: '',
                phone: '',
                venues: [],
                profile: '',
            });
            setIsAddUserModalOpen(false);
            fetchUsers();

        }
    };

    useEffect(() => {
        const storedUsers = JSON.parse(localStorage.getItem('usersData') || '[]');
        setUsersData(storedUsers);
    }, []);



    const [isEditUserModalOpen, setIsEditUserModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [deleteConfirmText, setDeleteConfirmText] = useState('');
    const [isKebabMenuOpen, setIsKebabMenuOpen] = useState<boolean>(false);

    const handleEditUser = (userId: string) => {
        const userToEdit = usersData.find(user => user.id === userId);
        if (userToEdit) {
            setNewUserData({
                id: userToEdit.id,
                firstname: userToEdit.firstname,
                lastname: userToEdit.lastname,
                email: userToEdit.email,
                phone: userToEdit.phone,
                venues: userToEdit.venues,
                profile: userToEdit.profile,
            });
            setEditingUserId(userId);
            setIsEditUserModalOpen(true);
            setIsKebabMenuOpen(false);
        }
    };


    const transitionStyles = `
    @keyframes slideIn {
        0% {
            transform: translateY(20px);
            opacity: 0;
        }
        100% {
            transform: translateY(0);
            opacity: 1;
        }
    }

    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }

    .transition-message {
        animation: slideIn 0.3s ease-out forwards;
    }

    .loading-dot {
        animation: pulse 1s infinite;
    }

    .step-transition {
        transition: all 0.3s ease-in-out;
    }
`;





    const handleUpdateUser = async (e: React.FormEvent) => {
        e.preventDefault();
        console.log({ newUserData })

        const userId = editingUserId || newUserData.id;
        if (!userId) return;

        let userDataToUpdate = {
            ...newUserData,
            venues: newUserData.venues
        }

        console.log({ userId, userDataToUpdate })
        try {
            const usersResponse = await globalAxiosInterceptor.put(`/admin/accounts/${localStorage.getItem("accountId")}/users/${userId}`, userDataToUpdate);

            console.log('API Users Update Response:', usersResponse);

            if (usersResponse.status === 200 || usersResponse.status === 201) {

                setUsersData(prev => prev.map(user => {
                    if (user.id === userId) {
                        return {
                            ...user,
                            firstname: newUserData.firstname,
                            lastname: newUserData.lastname,
                            profile: newUserData.profile,
                            email: newUserData.email,
                            phone: newUserData.phone,
                            location: newUserData.venues.join(', '),
                        };
                    }
                    return user;
                }));



                setIsEditUserModalOpen(false);
                setEditingUserId(null);
                setNewUserData({
                    firstname: '',
                    lastname: '',
                    email: '',
                    phone: '',
                    venues: [],
                    profile: '',
                    id: '',
                });
                fetchUsers();

            }
        } catch (e) {
            console.log(e, "Error")
        }

    };

    const handleDeleteUser = (userId: string) => {
        if (deleteConfirmText.toLowerCase() === 'delete') {
            setUsersData(prev => prev.filter(user => user.id !== userId));
            setIsDeleteModalOpen(false);
            setDeleteConfirmText('');
            setIsEditUserModalOpen(false);
        }
    };

    const handleDeleteConcept = (conceptName: string) => {
        setIsDeleteConceptModalOpen(true);
        setConceptToDelete(conceptName);
        setDeleteConfirmText('');
    };

    const confirmDeleteConcept = () => {
        if (deleteConfirmText.toLowerCase() !== "delete concept") {
            toast.error('Please type "delete concept" to confirm deletion.');
            return;
        }

        if (!conceptToDelete) {
            toast.error("No concept selected for deletion.");
            return;
        }

        const cleanConceptName = getCleanBusinessName(conceptToDelete);

        // Remove the concept
        const updatedConcepts = concepts.filter((concept) => getCleanBusinessName(concept.name) !== cleanConceptName);
        setConcepts(updatedConcepts);
        localStorage.setItem(CONCEPTS_STORAGE_KEY, JSON.stringify(updatedConcepts));

        // Remove associated locations
        const updatedLocations = locations.filter(
            (location) => getCleanBusinessName(location.name) !== cleanConceptName
        );
        setLocations(updatedLocations);
        localStorage.setItem(LOCATIONS_STORAGE_KEY, JSON.stringify(updatedLocations));


        // Reset modal state
        setIsDeleteConceptModalOpen(false);
        setConceptToDelete(null);
        setDeleteConfirmText("");

        toast.success(`Concept "${conceptToDelete}" and all associated locations have been deleted.`);
    };




    const [isDeleteConceptModalOpen, setIsDeleteConceptModalOpen] = useState(false);
    const [conceptToDelete, setConceptToDelete] = useState<string | null>(null);
    const [deleteConceptConfirmText, setDeleteConceptConfirmText] = useState('');


    const [newBillingProfiles, setNewBillingProfiles] = useState<BillingProfiles>({
        id: '',
        name: '',
        billingPerson: '',
        billingPersonTitle: '',
        paymentMethods: [],
        paypalEmail: ''
    });



    const [openAddBillingProfiles, setOpenAddBillingProfiles] = useState(false);
    const [newBillingProfile, setNewBillingProfile] = useState<BillingProfile>({
        billingProfileId: '',
        billingPerson: '',
        billingPersonTitle: '',
        id: '',
        name: '',
        address: '',
        phoneNumber: '',
        website: '',
        primaryContact: '',
        host: '',
        hostPhoneNumber: '',
        menu: '',
        operations: '',
        operationsPhoneNumber: '',
        events: '',
        eventsPhoneNumber: '',
        days: '',
        hours: '',
        paymentMethods: [],
        paypalEmail: '',
        associatedLocations: [],
        associatedConcepts: [],
        contactRole: { type: 'host desk' }
    });

    const [newPaymentMethod, setNewPaymentMethod] = useState({
        type: 'Credit Card',
        details: '',
        routingNumber: '',
        accountNumber: '',
        isPrimary: false,
        imageUrl: 'path/to/credit-card-icon.png'
    });

    const planId = 'P-6US894887R779882UM5RUVLQ'

    useEffect(() => {
        const paypal = (window as any).paypal;
        console.log('useEffect triggered:', paypal, newPaymentMethod.type);

        if (newPaymentMethod.type === 'PayPal' && paypal && document.getElementById('paypal-button-container')) {
            console.log('Rendering PayPal button...');
            paypal.Buttons({
                createSubscription: (data: any, actions: any) => {
                    return actions.subscription.create({
                        plan_id: planId
                    });
                },
                onApprove: async (data: { subscriptionID: string }) => {
                    console.log('Subscription approved:', data.subscriptionID);

                    // Fetch subscriber email from your server
                    const res = await fetch('/api/save-subscription', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ subscriptionId: data.subscriptionID })
                    });

                    if (!res.ok) {
                        console.error('Failed to retrieve subscriber email');
                        return;
                    }

                    const { buyerEmail } = await res.json();
                    console.log('Subscriber Email:', buyerEmail);

                    // Update newPaymentMethod.details with the subscriber's PayPal email
                    setNewPaymentMethod((prev) => ({
                        ...prev,
                        details: buyerEmail
                    }));
                },
                onError: (err: any) => {
                    console.error('PayPal Button error:', err);
                }
            }).render('#paypal-button-container').catch((err: any) => {
                console.error('Failed to render PayPal button:', err);
            });
        } else {
            console.log('PayPal not ready or container missing:', newPaymentMethod.type, paypal, document.getElementById('paypal-button-container'));
        }
    }, [newPaymentMethod.type]);

    // Add this constant for payment types
    const PAYMENT_TYPES = [
        { type: 'Credit Card', imageUrl: 'path/to/credit-card-icon.png' },
        { type: 'ACH', imageUrl: 'path/to/ach-icon.png' },
        { type: 'PayPal', imageUrl: 'path/to/paypal-icon.png' }
    ];

    const BILLING_PROFILES_STORAGE_KEY = 'billingProfiles';

    useEffect(() => {
        // Load initial profiles from localStorage or default to billingProfileInfo
        const storedProfiles = JSON.parse(localStorage.getItem(BILLING_PROFILES_STORAGE_KEY) || '[]');
        setBillingProfiles(storedProfiles.length > 0 ? storedProfiles : billingProfileInfo);
    }, []);

    useEffect(() => {
        // Save profiles to localStorage whenever they change
        localStorage.setItem(BILLING_PROFILES_STORAGE_KEY, JSON.stringify(billingProfiles));
    }, [billingProfiles]);

    // States for concepts and locations
    const [selectedLocationsState, setSelectedLocationsState] = useState<string[]>([]);

    // Filter locations based on selectedConcepts
    const [selectedConcepts, setSelectedConcepts] = useState<string[]>([]);
    const [showConceptDropdown, setShowConceptDropdown] = useState(false);


    const handleConceptChange = (conceptName: string) => {
        setSelectedConcepts(prev => {
            if (prev.includes(conceptName)) {
                return prev.filter(c => c !== conceptName);
            } else {
                return [...prev, conceptName];
            }
        });
    };
    const handleLocationSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        console.log("handleLocationSelectChange", e.target.selectedOptions)
        const selectedLocations = Array.from(e.target.selectedOptions, option => option.value);
        console.log({ selectedLocations })
        setNewUserData(prev => ({
            ...prev,
            venues: selectedLocations
        }));
    };
    // Handle checkbox changes for locations
    const handleLocationCheckboxChange = (locationId: string) => {
        setSelectedLocationsState(prev => {
            if (prev.includes(locationId)) {
                return prev.filter(id => id !== locationId);
            } else {
                return [...prev, locationId];
            }
        });
    };



    // Function to add a new billing profile
    const handleAddBillingProfiles = (e: React.FormEvent) => {
        e.preventDefault();

        // Ensure there is a primary payment method
        if (
            !newBillingProfile.paymentMethods.some((m) => m.isPrimary) &&
            newBillingProfile.paymentMethods.length > 0
        ) {
            newBillingProfile.paymentMethods[0].isPrimary = true;
        }

        // Determine the primary payment method
        const primaryMethod = newBillingProfile.paymentMethods.find((m) => m.isPrimary);

        let billingProfileName = newBillingProfile.name;

        if (primaryMethod) {
            if (primaryMethod.type === 'PayPal') {
                const email = primaryMethod.details;
                const [localPart, domain] = email.split('@');
                const maskedEmail = `${localPart[0]}xxxx@${domain}`;
                billingProfileName = `PayPal - ${maskedEmail}`;
            } else if (primaryMethod.type === 'Credit Card') {
                const cardNumber = primaryMethod.details;
                const lastDigits = cardNumber.length === 16 ? cardNumber.slice(-4) : cardNumber.slice(-5);
                billingProfileName = `Credit Card - ${lastDigits}`;
            } else if (primaryMethod.type === 'ACH') {
                const bankName = primaryMethod.details;
                const acctNumber = primaryMethod.accountNumber || '';
                const last4 = acctNumber.slice(-4);
                billingProfileName = `${bankName} - ${last4}`;
            }
        }

        // Filter locations based on selectedLocationsState
        const associatedLocations = locations.filter((loc) =>
            selectedLocationsState.includes(loc.id)
        );

        // Find the selected user to get contactRole
        const selectedUser = usersData.find((user) => user.firstname === newBillingProfile.billingPerson);

        const newProfile: BillingProfile = {
            ...newBillingProfile,
            name: billingProfileName,
            billingProfileId: Date.now().toString(),
            phoneNumber: newBillingProfile.phoneNumber,
            associatedLocations: associatedLocations.map((loc) => loc.casualName),
        };

        setBillingProfiles((prev) => [...prev, newProfile]);
        setOpenAddBillingProfiles(false);

        // Reset form state
        setNewBillingProfile({
            billingProfileId: '',
            billingPerson: '',
            phoneNumber: '',
            billingPersonTitle: '',
            id: '',
            name: '',
            address: '',
            website: '',
            primaryContact: '',
            host: '',
            hostPhoneNumber: '',
            menu: '',
            operations: '',
            operationsPhoneNumber: '',
            events: '',
            eventsPhoneNumber: '',
            days: '',
            hours: '',
            paymentMethods: [],
            paypalEmail: '',
            associatedLocations: [],
            contactRole: {
                type: 'host desk', // Reset to default or handle as needed
            },
            associatedConcepts: [],
        });

        setSelectedConcepts([]);
        setSelectedLocationsState([]);
    };






    const [searchBillingProfile, setSearchBillingProfile] = useState('');

    // Function to filter profiles based on search input
    const filteredBillingProfiles = billingProfiles.filter((profile) =>
        profile.name.toLowerCase().includes(searchBillingProfile?.toLowerCase() || '')
    );

    const [editingBillingProfile, setEditingBillingProfile] = useState<BillingProfile | null>(null);
    const [isEditBillingProfileOpen, setIsEditBillingProfileOpen] = useState(false);

    // Add this function to handle opening the edit modal
    const handleEditBillingProfile = (profile: BillingProfile) => {
        setEditingBillingProfile(profile);
        setIsEditBillingProfileOpen(true);
    };

    // Add this function to handle the edit form submission
    const handleEditBillingProfileSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingBillingProfile) return;

        // Update the billing profiles array with the edited profile
        const updatedProfiles = billingProfiles.map(profile =>
            profile.billingProfileId === editingBillingProfile.billingProfileId
                ? editingBillingProfile
                : profile
        );
        setBillingProfiles(updatedProfiles);
        setIsEditBillingProfileOpen(false);
        setEditingBillingProfile(null);
    };








    // Define the state for editing mode
    const [isEditingPolicies, setIsEditingPolicies] = useState(false);

    // State initialization
    const [policies, setPolicies] = useState<Policies>({});

    /*
    setPolicies((prev) => ({
        ...prev,
        [location.id]: {
            ...prev[location.id],
            cancellation_policy: {
                ...prev[location.id]?.cancellation_policy,
                fee_cost: parseFloat(e.target.value),
            },
        },
    }))
    */

    const [channels, setChannels] = useState<any[]>([]);
    const [isAddIntegrationModalOpen, setIsAddIntegrationModalOpen] = useState(false);
    const [isAddIntegrationLocationMatchModalOpen, setIsAddIntegrationLocationMatchModalOpen] = useState(false);
    const [isEditIntegrationModalOpen, setIsEditIntegrationModalOpen] = useState(false);


    const [selectedIntegrationLocationSettings, setSelectedIntegrationLocationSettings] = useState<any | null>(null);
    const [isEditIntegrationLocationSettingsModalOpen, setIsEditIntegrationLocationSettingsModalOpen] = useState(false);

    const [isDeleteIntegrationModalOpen, setIsDeleteIntegrationModalOpen] = useState(false);

    const [isDeleteIntegrationLocationModalOpen, setIsDeleteIntegrationLocationModalOpen] = useState(false);

    const [newIntegration, setNewIntegration] = useState({ id: '', appId: '', app: '', name: '', settings: {} });
    const [selectedIntegration, setSelectedIntegration] = useState<any | null>(null);
    const [selectedIntegrationLocation, setSelectedIntegrationLocation] = useState<Integration["channels"][0] | null>(null);

    const [deleteConfirmation, setDeleteConfirmation] = useState('');

    const [selectedChannel, setSelectedChannel] = useState('');

    const [selectedChannelLocation, setSelectedLocationChannel] = useState('');


    const openAddIntegrationModal = () => setIsAddIntegrationModalOpen(true);
    const openAddLocationMatchModal = () => setIsAddIntegrationLocationMatchModalOpen(true);
    const closeAddIntegrationModal = () => setIsAddIntegrationModalOpen(false);
    const closeAddLocationMatchModal = () => setIsAddIntegrationLocationMatchModalOpen(false);

    const [editChannel, setEditChannel] = useState<any | null>(null);


    const getIntegrationChannel = async (integrationId: string) => {
        try {
            const accountId = localStorage.getItem("accountId");
            if (!accountId) {
                console.error("Account ID is missing");
                return;
            }

            const response = await globalAxiosInterceptor.get(`/admin/accounts/${accountId}/channels/${integrationId}`);
            console.log("Channels", response.data);

            if (Array.isArray(response.data.channel)) {
                setEditChannel(response.data.channel); // Assuming channels is used to store integrations
            } else {
                setEditChannel({}); // Ensure channels is always an array
            }
        } catch (error) {
            console.error("Error fetching integrations:", error);
            setEditChannel({});
        }
    };
    const openEditIntegrationModal = (integration: any) => {
        setSelectedIntegration(integration.channel[0]);
        console.log({ integration });
        setNewIntegration(integration.channel[0]);
        setIsEditIntegrationModalOpen(true);
    };
    const closeEditIntegrationModal = () => setIsEditIntegrationModalOpen(false);

    const closeEditIntegrationLocationSettingsModal = () => setIsEditIntegrationLocationSettingsModalOpen(false);
    const openEditIntegrationLocationSettingsModal = (integrationChannel: any) => {
        setSelectedIntegrationLocationSettings(integrationChannel);

        setIsEditIntegrationLocationSettingsModalOpen(true);
    };

    const openDeleteIntegrationLocationModal = (integration: Integration["channels"][0]) => {
        console.log({ integration })
        setSelectedIntegrationLocation(integration);
        setDeleteConfirmation('');
        setIsDeleteIntegrationLocationModalOpen(true);
    };
    const closeDeleteIntegrationModal = () => setIsDeleteIntegrationModalOpen(false);
    const closeDeleteIntegrationLocationModal = () => setIsDeleteIntegrationLocationModalOpen(false);

    const [apps, setApps] = useState<Apps[]>([]);

    const refreshApps = async () => {
        try {
            const accountId = localStorage.getItem("accountId");
            if (!accountId) {
                console.error("Account ID is missing");
                return;
            }

            const response = await globalAxiosInterceptor.get(`/admin/accounts/${accountId}/apps`);
            console.log("APPS", response.data)

            if (Array.isArray(response.data.apps)) {
                setApps(response.data.apps);
            } else {
                console.error("API did not return an array", response.data);
                setApps([]); // Ensure apps is always an array
            }
        } catch (error) {
            console.error("Error fetching apps:", error);
            setApps([]);
        }
    };


    const [channelLocations, setChannelLocations] = useState<any[]>([]);
    const [channelLocationsLocations, setChannelLocationsLocations] = useState<any[]>([]);

    const refeshChannelLocations = async (channelId: string) => {
        try {
            const accountId = localStorage.getItem("accountId");
            if (!accountId) {
                console.error("Account ID is missing");
                return;
            }

            // Make the API call to fetch channel stores
            const response = await globalAxiosInterceptor.get(
                `/admin/accounts/${accountId}/channels/${channelId}/channelVenues`
            );

            console.log('Channel stores:', response.data);
            setChannelLocations(response.data.channelVenues)
            return response.data.channelVenues;

        } catch (error) {
            console.error("Error fetching channel stores:", error);
            setChannelLocations([])
            return [];
        }
    };

    const refreshChannelLocations = async () => {
        try {
            const accountId = localStorage.getItem("accountId");
            if (!accountId) {
                console.error("Account ID is missing");
                return;
            }

            const response = await globalAxiosInterceptor.get(
                `/admin/accounts/${accountId}/channels/venues/channels`
            );
            console.log("setChannelLocationsLocations", response.data)
            setChannelLocationsLocations(response.data.venueChannels)
            return response.data.venueChannels;

        } catch (error) {
            console.error("Error fetching channel stores:", error);
            setChannelLocationsLocations([])
            return [];
        }
    };


    useEffect(() => {
        refreshApps();
    }, []);

    useEffect(() => {
        refreshChannelLocations();
    }, []);










    const handleAddIntegration = async () => {
        try {
            const accountId = localStorage.getItem("accountId");
            const locationId = localStorage.getItem("locationId"); // Get the specific location ID

            if (!accountId) {
                console.error("Account ID is missing");
                return;
            }

            console.log(newIntegration)

            // Find the selected app
            /*const selectedApp = apps.find((app: Apps) =>
                app.name.toLowerCase() === newIntegration.name.toLowerCase()
            );
 
            if (!selectedApp) {
                console.error("Selected app does not exist");
                return;
            }
*/
            // Post integration to the specific location
            const res = await globalAxiosInterceptor.post(
                `/admin/accounts/${accountId}/channels`,
                {
                    ...newIntegration,
                }
            );

            refreshApps();
            closeAddIntegrationModal();
            fetchIntegrations();
        } catch (error) {
            console.error("Error adding integration:", error);
        }
    };


    const handleAddIntegrationLocationMatch = async (locationId: string) => {
        console.log("handleAddIntegrationLocationMatch", { locationId, selectedChannelLocation, selectedChannel });
        try {
            const accountId = localStorage.getItem("accountId");

            if (!accountId) {
                console.error("Account ID is missing");
                return;
            }

            const selectedLocation = channelLocations.find(location => location.channelVenue === selectedChannelLocation);
            if (!selectedLocation) {
                console.error("Selected location does not exist");
                return;
            }
            console.log("Selected Location:", selectedLocation);


            const newChannelLocation = {
                ...selectedLocation,
                venueId: locationId
            }
            console.log({ newChannelLocation })

            const res = await globalAxiosInterceptor.post(
                `/admin/accounts/${accountId}/channels/${selectedChannel}/venues`,
                {
                    ...newChannelLocation,
                }
            );

            closeAddLocationMatchModal();
            toast.success("Integration location added successfully!");
            console.log("res", res.data)
            refreshChannelLocations();

        } catch (error) {
            console.error("Error adding integration:", error);
        }
    };


    const fetchIntegrations = async () => {
        try {
            const accountId = localStorage.getItem("accountId");
            if (!accountId) {
                console.error("Account ID is missing");
                return;
            }

            // Fetch the list of channels
            const response = await globalAxiosInterceptor.get(`/admin/accounts/${accountId}/channels`);
            const channels = response.data?.channels;

            if (!Array.isArray(channels)) {
                console.error("API response is not an array:", response.data);
                setChannels([]); // Fallback to an empty array
                return;
            }

            // Fetch detailed information for each channel
            const detailedChannels = await Promise.all(
                channels.map(async (channel) => {
                    if (!channel.id) return channel; // Skip if no ID
                    const detailsResponse = await globalAxiosInterceptor.get(
                        `/admin/accounts/${accountId}/channels/${channel.id}`
                    );
                    return { ...channel, ...detailsResponse.data }; // Merge channel and its details
                })
            );
            console.log({ detailedChannels })

            setChannels(detailedChannels); // Update state with detailed channels
        } catch (error) {
            console.error("Error fetching integrations:", error);
            setChannels([]); // Fallback to an empty array on error
        }
    };




    useEffect(() => {
        fetchIntegrations();
    }, []);


    const handleEditIntegration = async () => {
        console.log({ newIntegration })
        if (!newIntegration) return;
        try {
            const res = await globalAxiosInterceptor.put(
                `/admin/accounts/${accountId}/channels/${newIntegration.id}`,
                {
                    ...newIntegration
                }
            );
            setChannels(channels.map((ch) => (ch.id === selectedIntegration.id ? res.data : ch)));
            closeEditIntegrationModal();
        } catch (error) {
            console.error('Error editing integration:', error);
        }
    };

    const handleDeleteIntegrationLocation = async () => {
        console.log(deleteConfirmation.toLowerCase(), selectedIntegration, selectedIntegrationLocation)
        if (deleteConfirmation.toLowerCase() !== 'delete' || !selectedIntegrationLocation) {
            console.error("Delete confirmation text is incorrect or no integration selected.");
            return;
        }

        try {
            const accountId = localStorage.getItem("accountId");
            if (!accountId) {
                console.error("Account ID is missing");
                return;
            }

            console.log("handleDeleteIntegration", `/admin/accounts/${accountId}/channels/${selectedIntegrationLocation.id}`)
            // Perform the delete operation
            await globalAxiosInterceptor.delete(`/admin/accounts/${accountId}/channels/venues/${selectedIntegrationLocation.id}`);

            // Remove the deleted channel from the state
            setChannelLocationsLocations((prevChannelLocations) =>
                prevChannelLocations.filter((cl) => cl.id !== selectedIntegrationLocation.id)
            );

            // Close the modal after successful deletion
            closeDeleteIntegrationLocationModal();
        } catch (error) {
            console.error("Error deleting channel:", error);
        }
    };

    const handleDeleteIntegration = async () => {
        if (deleteConfirmation.toLowerCase() !== 'delete' || !selectedIntegration) {
            console.error("Delete confirmation text is incorrect or no integration selected.");
            return;
        }

        try {
            const accountId = localStorage.getItem("accountId");
            if (!accountId) {
                console.error("Account ID is missing");
                return;
            }

            console.log("handleDeleteIntegration", `/admin/accounts/${accountId}/channels/${selectedIntegration.id}`)
            // Perform the delete operation
            await globalAxiosInterceptor.delete(`/admin/accounts/${accountId}/channels/${selectedIntegration.id}`);

            // Remove the deleted channel from the state
            setChannels((prevChannels) =>
                prevChannels.filter((channel) => channel.id !== selectedIntegration.id)
            );

            // Close the modal after successful deletion
            closeDeleteIntegrationModal();
        } catch (error) {
            console.error("Error deleting channel:", error);
        }
    };

    // State to control the new "Select Integration Type" modal

    const [isSelectIntegrationMatchModalOpen, setIsSelectIntegrationMatchModalOpen] = useState(false);

    const openSelectIntegrationMatchModal = () => {
        setIsSelectIntegrationMatchModalOpen(true);
    };

    const closeSelectIntegrationMatchModal = () => {
        setIsSelectIntegrationMatchModalOpen(false);
    };
    const handleSelectIntegrationMatch = () => {

        console.log({ selectedChannel })
        if (!selectedChannel) return;


        // 1. Switch the tab to whatever user selected
        //setActiveIntegrationTab(selectedApp);
        // 2. Close the "Select Type" modal
        closeSelectIntegrationMatchModal();
        // 3. Open your existing "Add Integration" modal

        refeshChannelLocations(selectedChannel)
        openAddLocationMatchModal();
    };


    const [isSelectIntegrationTypeModalOpen, setIsSelectIntegrationTypeModalOpen] = useState(false);
    const [selectedIntegrationType, setSelectedIntegrationType] = useState('');

    const [selectedApp, setSelectedApp] = useState('');

    const openSelectIntegrationTypeModal = () => {
        setIsSelectIntegrationTypeModalOpen(true);
    };

    const closeSelectIntegrationTypeModal = () => {
        setIsSelectIntegrationTypeModalOpen(false);
    };

    /**
     * Once the user selects a type (CRM, Phone, etc.), jump to that tab 
     * and open the existing Add Integration modal.
     */
    const handleSelectIntegrationType = () => {
        console.log({ selectedIntegrationType, selectedApp })

        if (!selectedApp) return;
        // 1. Switch the tab to whatever user selected
        //setActiveIntegrationTab(selectedApp);
        // 2. Close the "Select Type" modal
        closeSelectIntegrationTypeModal();
        // 3. Open your existing "Add Integration" modal


        openAddIntegrationModal();
    };

    const [selectedPlace, setSelectedPlace] = useState<google.maps.places.PlaceResult | null>(null);
    const [isSearching, setIsSearching] = useState(false);
    const mapRef = useRef<google.maps.Map | null>(null);
    const googleSearchInputRef = useRef<HTMLInputElement>(null);

    const handlePlaceChanged = (place: google.maps.places.PlaceResult) => {
        console.log("handlePlaceChanged", place)
        if (!place.geometry?.location) return;

        const location = {
            lat: place.geometry.location.lat(),
            lng: place.geometry.location.lng(),
        };

        // Helper function to extract city from address
        const extractCityFromAddress = (address: string): string => {
            const parts = address.split(",");
            return parts.length > 1 ? parts[1].trim().toLowerCase() : "";
        };

        // Get city and business name
        //const city = extractCityFromAddress(place.formatted_address || "");
        const businessName = place.name || "";

        const postalCode = place.address_components?.find(
            (address) => address.types.includes('postal_code')
        )?.long_name || "";

        const city = place.address_components?.find((address) =>
            address.types.includes('locality')
        )?.long_name || "";

        const state = place.address_components?.find((address) =>
            address.types.includes('administrative_area_level_1')
        )?.short_name || "";

        const neighborhood = place.address_components?.find(
            (address) => address.types.includes('neighborhood')
        )?.long_name || "";

        const country = place.address_components?.find(
            (address) => address.types.includes('country')
        )?.short_name || "";
        //get phone number

        // Fetch stored locations
        const storedLocations = JSON.parse(localStorage.getItem(LOCATIONS_STORAGE_KEY) || "[]");

        // Check for same business name in the same city
        const sameBusinessInCity = storedLocations.filter(
            (loc: any) =>
                loc.name?.toLowerCase() === businessName.toLowerCase() &&
                extractCityFromAddress(loc.about?.address || "").toLowerCase() === city
        );

        // Generate store number if duplicates exist
        const storeNumber = sameBusinessInCity.length > 0 ? sameBusinessInCity.length + 1 : null;

        const finalBusinessName = storeNumber
            ? `${businessName} #${storeNumber}` // Append number if duplicates exist
            : businessName; // Use business name as-is if unique

        // Handle business hours
        let newBusinessHours: BusinessHours = {
            Monday: { open: "", close: "" },
            Tuesday: { open: "", close: "" },
            Wednesday: { open: "", close: "" },
            Thursday: { open: "", close: "" },
            Friday: { open: "", close: "" },
            Saturday: { open: "", close: "" },
            Sunday: { open: "", close: "" },
        };

        if (place.opening_hours?.periods) {
            place.opening_hours.periods.forEach((period: any) => {
                if (period.open && period.close) {
                    const day = googleDayToWeekday(period.open.day as GoogleDay);
                    const openTime = formatGoogleTime(period.open.time);
                    const closeTime = formatGoogleTime(period.close.time);

                    newBusinessHours[day] = {
                        open: openTime,
                        close: closeTime,
                    };
                }
            });
        }

        setBusinessHours(newBusinessHours);

        // Update state


        setNewLocationData((prev) => ({
            ...prev,
            name: finalBusinessName || "",
            casualName: place.name || "",
            phoneNumber: place.formatted_phone_number || "",
            address: place.formatted_address || "",
            city,
            neighborhood,
            state,
            country,
            about: {
                ...prev.about,
                website: place.website || "",
                latitude: location.lat,
                longitude: location.lng,
                placeId: place.place_id || "",
            },
        }));

        // Update localStorage
        try {
            const storedVenues = JSON.parse(localStorage.getItem("venues") || "[]");

            console.log("Location saved to localStorage successfully");
        } catch (error) {
            console.error("Error saving location to localStorage:", error);
        }
    };


    const loader = new Loader({
        apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!,
        version: "weekly",
        libraries: ["places", "geometry", "drawing"],
        region: 'US'
    });

    useEffect(() => {
        if (isAddLocationModalOpen) {
            const initializeGoogleMaps = async () => {
                try {
                    const google = await loader.load();

                    const mapElement = document.getElementById("map");
                    if (!mapElement) return;

                    const downtownLA = { lat: 34.0522, lng: -118.2437 };
                    const map = new google.maps.Map(mapElement, {
                        center: downtownLA,
                        zoom: 13,
                        mapTypeControl: false,
                        streetViewControl: false,
                        fullscreenControl: false
                    });
                    mapRef.current = map;

                    // Initialize Autocomplete with more specific options
                    if (googleSearchInputRef.current) {
                        const autocomplete = new google.maps.places.Autocomplete(
                            googleSearchInputRef.current,
                            {
                                // Request specific place details
                                fields: [
                                    'name',
                                    'formatted_address',
                                    'address_components',
                                    'geometry',
                                    'place_id',
                                    'formatted_phone_number',
                                    'website',
                                    'opening_hours',
                                    'business_status',
                                    'types'
                                ],
                                // Focus on businesses
                                types: ['restaurant', 'bar', 'food'],
                                // Restrict to US
                                componentRestrictions: { country: 'us' },
                                // Include nearby places
                                strictBounds: false,
                                bounds: new google.maps.LatLngBounds(
                                    new google.maps.LatLng(33.7037, -118.6682), // SW
                                    new google.maps.LatLng(34.3373, -118.1553)  // NE
                                )
                            }
                        );

                        // Clear any previous value
                        googleSearchInputRef.current.value = '';

                        // Handle place selection
                        autocomplete.addListener('place_changed', () => {
                            const place = autocomplete.getPlace();

                            if (!place.geometry?.location) {
                                console.error('No location found for input');
                                return;
                            }

                            // Center map and add marker
                            map.setCenter(place.geometry.location);
                            map.setZoom(17);

                            new google.maps.Marker({
                                map: map,
                                position: place.geometry.location,
                                title: place.name
                            });

                            // Pass the raw place data to handlePlaceChanged
                            handlePlaceChanged(place);
                        });

                        // Make sure the dropdown appears above everything
                        const pacContainers = document.getElementsByClassName('pac-container');
                        Array.from(pacContainers).forEach(container => {
                            (container as HTMLElement).style.zIndex = '9999';
                        });
                    }

                } catch (error: unknown) {
                    console.error('Maps initialization error:', error);
                    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
                    console.error('Detailed error:', errorMessage);
                }
            };

            initializeGoogleMaps();
        }
    }, [isAddLocationModalOpen]);

    const [billingProfileInfo, setBillingProfileInfo] = useState<BillingProfile[]>([]);
    const [isDeleteBillingProfileModalOpen, setIsDeleteBillingProfileModalOpen] = useState(false);
    const [profileToDelete, setProfileToDelete] = useState<string | null>(null);
    const [deleteBillingProfileConfirmText, setDeleteBillingProfileConfirmText] = useState('');

    const handleDeleteBillingProfile = (profileId: string) => {
        if (deleteBillingProfileConfirmText.toLowerCase() === 'delete') {
            setBillingProfiles((prev) => prev.filter((profile) => profile.billingProfileId !== profileId));
            setIsDeleteBillingProfileModalOpen(false);
            setDeleteBillingProfileConfirmText('');
        }
    };



    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    useEffect(() => {
        const fetchBillingProfiles = async () => {
            try {
                const response = await axiosInterceptor.get('/api/billing-profiles');
                console.log('Fetched billing profiles:', response.data);
                setBillingProfiles(response.data);
            } catch (error) {
                console.error('Error fetching billing profiles:', error);
                toast.error('Failed to fetch billing profiles');
            }
        };

        fetchBillingProfiles();
    }, []);

    const [searchQuery, setSearchQuery] = useState(""); // State for search input
    const [locations, setLocations] = useState<Location[]>([]);
    const refreshLocations = async () => {
        try {
            const accountId = localStorage.getItem("accountId");
            if (!accountId) {
                console.error('Account ID is missing');
                return;
            }

            console.log('Fetching locations...');
            const response = await globalAxiosInterceptor.get(`/admin/accounts/${accountId}/venues`);
            console.log('Fetched locations:', response.data);

            // Access the venues array from the response
            if (response.data && Array.isArray(response.data.venues)) {
                setLocations(response.data.venues);
                response.data.venues.forEach((location: Location) => {
                    setPolicies((prev) => ({
                        ...prev,
                        [location.id]: {
                            ...prev[location.id],
                            ...location.policies,
                        },
                    }))

                })

                console.log('Locations set:', response.data.venues);
            } else {
                console.error('Unexpected data structure:', response.data);
                toast.error('Unexpected data structure received');
            }
        } catch (error) {
            console.error('Error fetching locations:', error);
            toast.error('Failed to fetch locations');
        }
    };


    useEffect(() => {
        refreshLocations();
    }, []); // Ensure dependencies are correct

    console.log('Rendering locations:', locations);



    const filteredLocations = useMemo(() => {
        return locations.filter((location: Location) => {
            const businessName = location.name || '';
            const casualName = location.casualName || '';
            return (
                businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                casualName.toLowerCase().includes(searchQuery.toLowerCase())
            );
        });
    }, [locations, searchQuery]);


    const [searchIntegrationsQuery, setIntegrationsSearchQuery] = useState("");

    const filteredIntegrations = useMemo(() => {
        return channels.filter((integration: any) => {
            const name = integration.name || '';
            const app = integration.app || '';
            return (
                name.toLowerCase().includes(searchIntegrationsQuery.toLowerCase()) ||
                app.toLowerCase().includes(searchIntegrationsQuery.toLowerCase())
            );
        });
    }, [channels, searchIntegrationsQuery]);


    const [selectedBillingProfile, setSelectedBillingProfile] = useState<{
        id: string;
        name: string;
        primaryContact: string;
        address: string;
        phoneNumber: string;
        billingPerson: string;
        billingPersonTitle: string;
        billingProfileId: string;
        paymentMethods: Array<{
            type: string;
            details: string;
            isPrimary: boolean;
            routingNumber?: string;
            accountNumber?: string;
            imageUrl: string;
        }>;
    } | null>(null);

    useEffect(() => {
        console.log('Locations changed:', locations); // Debug log
        try {
            localStorage.setItem(LOCATIONS_STORAGE_KEY, JSON.stringify(locations));
            console.log('Saved locations in useEffect:', locations); // Debug log

            // Verify the save
            const stored = localStorage.getItem(LOCATIONS_STORAGE_KEY);
            console.log('Verification - Read back from localStorage:', stored); // Debug log
        } catch (error) {
            console.error('Error saving locations to localStorage:', error);
        }
    }, [locations]);



    useEffect(() => {
        // Loop through all locations if needed
        locations.forEach(loc => {
            if (!activeTabs[loc.id]) {
                setActiveTabs((prev) => ({
                    ...prev,
                    [loc.id]: 'Location',
                }));
            }
        });
    }, [locations, activeTabs]);


    const [activeIntegrationsTabs, setActiveIntegrationsTabs] = useState<Record<string, IntegrationsTabType>>({});

    const handleIntegrationsTabClick = (integrationId: string, tab: IntegrationsTabType) => {
        setActiveIntegrationsTabs((prev) => ({
            ...prev,
            [integrationId]: tab,
        }));
    };

    useEffect(() => {
        // Loop through all locations if needed
        channels.forEach(cha => {
            if (!activeIntegrationsTabs[cha.id]) {
                setActiveIntegrationsTabs((prev) => ({
                    ...prev,
                    [cha.id]: 'Locations',
                }));
            }
        });
    }, [channels, activeIntegrationsTabs]);

    const [businessHours, setBusinessHours] = useState<BusinessHours>({
        Monday: { open: '', close: '' },
        Tuesday: { open: '', close: '' },
        Wednesday: { open: '', close: '' },
        Thursday: { open: '', close: '' },
        Friday: { open: '', close: '' },
        Saturday: { open: '', close: '' },
        Sunday: { open: '', close: '' }
    });

    const googleDayToWeekday = (day: GoogleDay): DayOfWeek => {
        const days: Record<GoogleDay, DayOfWeek> = {
            0: 'Sunday',
            1: 'Monday',
            2: 'Tuesday',
            3: 'Wednesday',
            4: 'Thursday',
            5: 'Friday',
            6: 'Saturday'
        };
        return days[day];
    };

    // Helper function to format Google's time to 24hr format
    const formatGoogleTime = (time: string): string => {
        // Google returns time in 24hr format like "0900"
        const hours = time.substring(0, 2);
        const minutes = time.substring(2);
        return `${hours}:${minutes}`;
    };

    const initialConceptData: ConceptFormData = {
        name: '',
        menuUrl: '',
        greeting: '',
        information: '',
        language: '',
        selectedVoice: '',
        selectedGreetingId: "01JJ7NDAHK3061ES1AR6C565ME",
        promotionalMessage: '',
        social: {
            instagram: '',
            facebook: '',
            twitterx: '',
            tiktok: ''
        },
        metaData: {},
        venueGroupId: ''
    };

    const handleCloseAddConceptModal = () => {
        setNewConceptData({ ...initialConceptData });
        setIsAddConceptModalOpen(false);
    };

    const handleCloseEditConceptModal = () => {
        setEditingConceptData({ ...initialConceptData });
        setIsEditConceptModalOpen(false);
    };



    const kebabMenuRef = useRef<HTMLDivElement | null>(null);

    // Add this function before the return statement
    const toggleKebabMenu = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        setOpenKebabMenuId(openKebabMenuId === id ? null : id);
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                kebabMenuRef.current &&
                !kebabMenuRef.current.contains(event.target as Node)
            ) {
                setOpenKebabMenuId(null); // Close kebab menu if clicked outside
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);


    const [isUpdating, setIsUpdating] = useState(false);
    const [isEditLocationModalOpen, setIsEditLocationModalOpen] = useState(false);
    const [editingLocation, setEditingLocation] = useState<Location | null>(null);
    const [editLocationForm, setEditLocationForm] = useState<EditLocationFormState>({
        id: '',
        name: '',
        casualName: '',
        phoneNumber: '',
        address: '',
        about: {
            jinniPhoneNumber: '',
            website: '',
            hours: defaultBusinessHours,
        },
        menu: {
            website: '',
        },
        contacts: {
            host: '',
            operations: '',
            events: '',
            largeParty: '',
        },
    });


    const handleEditPolicies = async (venueId: string, policies: any) => {
        try {
            console.log({ venueId, policies })
            const venueResponse = await globalAxiosInterceptor.put(`/admin/accounts/${localStorage.getItem("accountId")}/venues/${venueId}`, { policies });

            console.log('API Venue Update Response:', venueResponse);

            if (venueResponse.status === 200 || venueResponse.status === 201) {
                const createdLocation = {
                    ...editingLocation,
                    id: venueResponse.data.venue.id
                };

                // Update your state for "venues"
                //setLocations((prevLocations) => [...prevLocations, createdLocation]);

                console.log('Location created successfully:', createdLocation);
                toast.success('Location created successfully');
            } else {
                throw new Error('Failed to create location');
            }
        } catch (error: unknown) {
            console.error('Error creating location:', error);
            if (axios.isAxiosError(error)) {
                const errorMessage = error.response?.data?.message || 'Failed to create location';
                toast.error(errorMessage);
                console.error('Axios Error Details:', {
                    message: error.message,
                    status: error.response?.status,
                    statusText: error.response?.statusText,
                    headers: error.response?.headers,
                    data: error.response?.data, // Log the response data for more insight
                    config: error.config
                });
            } else {
                toast.error('An unexpected error occurred');
                console.error('Non-Axios Error:', error);
            }
        }


    }

    const handleEditLocationSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        console.log({ editingLocation }, "EDIT!!!!!!")
        if (!editingLocation) return;

        try {
            setIsUpdating(true);

            const formattedHours = {
                Monday: {
                    open: editLocationForm.about?.hours?.Monday.open || defaultBusinessHours.Monday.open,
                    close: editLocationForm.about?.hours?.Monday.close || defaultBusinessHours.Monday.close
                },
                Tuesday: {
                    open: editLocationForm.about?.hours?.Tuesday.open || defaultBusinessHours.Tuesday.open,
                    close: editLocationForm.about?.hours?.Tuesday.close || defaultBusinessHours.Tuesday.close
                },
                Wednesday: {
                    open: editLocationForm.about?.hours?.Wednesday.open || defaultBusinessHours.Wednesday.open,
                    close: editLocationForm.about?.hours?.Wednesday.close || defaultBusinessHours.Wednesday.close
                },
                Thursday: {
                    open: editLocationForm.about?.hours?.Thursday.open || defaultBusinessHours.Thursday.open,
                    close: editLocationForm.about?.hours?.Thursday.close || defaultBusinessHours.Thursday.close
                },
                Friday: {
                    open: editLocationForm?.about?.hours?.Friday.open || defaultBusinessHours.Friday.open,
                    close: editLocationForm?.about?.hours?.Friday.close || defaultBusinessHours.Friday.close
                },
                Saturday: {
                    open: editLocationForm.about?.hours?.Saturday.open || defaultBusinessHours.Saturday.open,
                    close: editLocationForm.about?.hours?.Saturday.close || defaultBusinessHours.Saturday.close
                },
                Sunday: {
                    open: editLocationForm.about?.hours?.Sunday.open || defaultBusinessHours.Sunday.open,
                    close: editLocationForm.about?.hours?.Sunday.close || defaultBusinessHours.Sunday.close
                }
            };

            // Create updatedLocation that matches Venue interface
            const updatedLocation: Venue = {
                id: editingLocation.id,
                name: editLocationForm.name,
                casualName: editLocationForm.casualName,
                phoneNumber: editLocationForm.phoneNumber,
                address: editLocationForm.address,
                about: {
                    website: editLocationForm.about?.website,
                    jinniPhoneNumber: editLocationForm.about?.jinniPhoneNumber,
                    hours: formattedHours,
                    days: editLocationForm.about?.days
                },
                contacts: {
                    host: editLocationForm.contacts?.host ?? '',
                    operations: editLocationForm.contacts?.operations ?? '',
                    events: editLocationForm.contacts?.events ?? '',
                    largeParty: editLocationForm.contacts?.largeParty ?? '',
                },
                menu: {
                    website: editLocationForm.menu.website
                },
                billingProfileId: editLocationForm.billingProfileId
            };

            console.log({ updatedLocation })

            // // Update venuesD state and localStorage
            // setVenuesD(prevVenues => {
            //     const newVenues = prevVenues.map(venue =>
            //         venue.id === editingLocation.id ? updatedLocation : venue
            //     );
            //     localStorage.setItem('venues', JSON.stringify(newVenues));
            //     return newVenues;
            // });

            try {
                console.log('Request Data:', editingLocation);
                console.log({ updatedLocation });
                const locationResponse = await globalAxiosInterceptor.put(`/admin/accounts/${localStorage.getItem("accountId")}/venues/${updatedLocation.id}`, updatedLocation);

                console.log('API Location Update Response:', locationResponse);

                if (locationResponse.status === 200 || locationResponse.status === 201) {
                    const createdLocation = {
                        ...editingLocation,
                        id: locationResponse.data.venue.id
                    };

                    // Update your state for "venues"
                    //setLocations((prevLocations) => [...prevLocations, createdLocation]);

                    console.log('Location created successfully:', createdLocation);
                    toast.success('Location created successfully');
                } else {
                    throw new Error('Failed to create location');
                }
            } catch (error: unknown) {
                console.error('Error creating location:', error);
                if (axios.isAxiosError(error)) {
                    const errorMessage = error.response?.data?.message || 'Failed to create location';
                    toast.error(errorMessage);
                    console.error('Axios Error Details:', {
                        message: error.message,
                        status: error.response?.status,
                        statusText: error.response?.statusText,
                        headers: error.response?.headers,
                        data: error.response?.data, // Log the response data for more insight
                        config: error.config
                    });
                } else {
                    toast.error('An unexpected error occurred');
                    console.error('Non-Axios Error:', error);
                }
            }



            // Update locations in localStorage
            const storedLocations = JSON.parse(localStorage.getItem(LOCATIONS_STORAGE_KEY) || '[]');
            const updatedLocations = storedLocations.map((loc: Location) =>
                loc.id === editingLocation.id ? updatedLocation : loc
            );
            localStorage.setItem(LOCATIONS_STORAGE_KEY, JSON.stringify(updatedLocations));

            setIsEditLocationModalOpen(false);
            toast.success('Location updated successfully');
        } catch (error) {
            console.error('Error updating location:', error);
            toast.error('Failed to update location');
        } finally {
            setIsUpdating(false);
        }
    };

    function convertTo12HourFormat(time: string | undefined): string {
        if (!time) return '';

        // If already in 12-hour format, return as is
        if (time.includes('AM') || time.includes('PM')) {
            return time;
        }

        try {
            // Handle 24-hour format
            const [hours, minutes] = time.split(':');
            const hour = parseInt(hours, 10);

            if (hour === 0) {
                return `12:${minutes} AM`;
            } else if (hour < 12) {
                return `${hour}:${minutes} AM`;
            } else if (hour === 12) {
                return `12:${minutes} PM`;
            } else {
                return `${hour - 12}:${minutes} PM`;
            }
        } catch (error) {
            console.error('Error converting time:', error);
            return defaultBusinessHours.Monday.open; // Return default if conversion fails
        }
    }


    const [deleteLocationConfirmText, setDeleteLocationConfirmText] = useState('');
    const [locationToDelete, setLocationToDelete] = useState<Location | null>(null);

    const [deleteIntegrationConfirmText, setDeleteIntegrationConfirmText] = useState('');
    const [integrationToDelete, setIntegrationToDelete] = useState<any | null>(null);

    const confirmDeleteLocation = async () => {
        if (!locationToDelete || deleteLocationConfirmText.toLowerCase() !== 'delete location') {
            console.log('Delete confirmation text is incorrect or no location selected.');
            return;
        }

        try {
            const accountId = localStorage.getItem("accountId");
            const venueId = locationToDelete.id;
            const deleteUrl = `/admin/accounts/${accountId}/venues/${venueId}`;

            console.log(`Attempting to delete location with ID: ${venueId}`);
            console.log(`DELETE request URL: ${deleteUrl}`);

            // Call the API to delete the location
            await globalAxiosInterceptor.delete(deleteUrl);

            // // Update venuesD state to remove the deleted location
            // setVenuesD((prevVenues) =>
            //     prevVenues.filter((venue) => venue.id !== venueId)
            // );

            // Reset modal and confirmation state
            setIsDeleteLocationModalOpen(false);
            setDeleteLocationConfirmText('');
            setLocationToDelete(null);
            refreshLocations();
            toast.success('Location deleted successfully');
        } catch (error) {
            console.error('Error deleting location:', error);

            if (axios.isAxiosError(error)) {
                console.error('Axios error details:', error.response);
            }

            toast.error('Failed to delete location');
        }
    };

    const confirmDeleteIntegration = async () => {
        console.log("confirmDeleteIntegration", deleteIntegrationConfirmText)
        if (!integrationToDelete || deleteIntegrationConfirmText.toLowerCase() !== 'delete integration') {
            console.log('Delete confirmation text is incorrect or no integration selected.');
            return;
        }

        try {
            const accountId = localStorage.getItem("accountId");
            const venueId = integrationToDelete.id;
            const deleteUrl = `/admin/accounts/${accountId}/channels/${venueId}`;

            console.log(`Attempting to delete location with ID: ${venueId}`);
            console.log(`DELETE request URL: ${deleteUrl}`);

            // Call the API to delete the location
            const deleteIntegration = await globalAxiosInterceptor.delete(deleteUrl);

            console.log("deleteIntegration", deleteIntegration)
            // // Update venuesD state to remove the deleted location
            // setVenuesD((prevVenues) =>
            //     prevVenues.filter((venue) => venue.id !== venueId)
            // );

            // Reset modal and confirmation state
            setIsDeleteIntegrationModalOpen(false);
            setDeleteIntegrationConfirmText('');
            setIntegrationToDelete(null);
            fetchIntegrations();
            toast.success('Integration deleted successfully');
        } catch (error) {
            console.error('Error deleting location:', error);

            if (axios.isAxiosError(error)) {
                console.error('Axios error details:', error.response);
            }

            toast.error('Failed to delete location');
        }
    };

    /*const normalizeVenue = (venue: Venue): Location => ({
        ...venue,
        venueGroupId: venue.venueGroupId || '',
        conceptId: venue.conceptId || '',
        neighborhood: venue.neighborhood || '',
        city: venue.city || '',
        state: venue.state || '',
        postalCode: venue.postalCode || '',
        country: venue.country || '',
        currency: venue.currency || '',
        address: venue.address || '',
        phoneNumberFormatted: venue.phoneNumberFormatted || '',
        policies: venue.policies || '',
        phoneNumber: venue.phoneNumber || '',
        timezone: venue.timezone || '',
        website: venue.website || '',
        createdAt: venue.createdAt || 0,
        updatedAt: venue.updatedAt || 0,
        schedules: venue.schedules || [],
        venueGroup: venue.venueGroup || { id: '', name: '', address: '', country: '', createdAt: 0, updatedAt: 0 },
        about: {
            jinniPhoneNumber: (venue.phones && venue.phones.length > 0) ? venue.phones[0].number : '',
            website: venue.about?.website || '',
            hours: venue.about?.hours || defaultBusinessHours,
            days: venue.about?.days || '',
            placeId: venue.about?.placeId || '',
        },
        contacts: {
            host: venue.contacts?.host || '',
            operations: venue.contacts?.operations || '',
            events: venue.contacts?.events || '',
            largeParty: venue.contacts?.largeParty || '',
        },
        menu: {
            website: venue.menu?.website || '',
        },
        billingProfileId: venue.billingProfileId || '',
        name: venue.name || '',
        casualName: venue.casualName || '',
        conceptName: venue.conceptName || '',
        users: venue.users || [],
    });
*/

    function savePaymentMethodToBillingProfile(event: React.MouseEvent<HTMLButtonElement>): void {
        throw new Error("Function not implemented.");
    }



    return (
        <>
            <div className="p-[35px] h-full mobile-dashboard desktop-padding-2" style={{ backgroundColor: 'var(--hot-main-color)', borderTopRightRadius: '50px' }}>

                <div className="flex flex-col w-[100%] max-md:ml-0 max-md:w-full">
                    <div className="font-manrope" style={{ backgroundColor: 'var(--hot-main-color)', borderTopRightRadius: '50px' }}>
                        {/* Header */}
                        <div className='text-color'>
                            <div className="flex items-center ">
                                <div className="mr-2">
                                    <div className="flex items-center gap-[10px] ">

                                        <h1 className="text-3xl font-bold font-family text-color">Settings</h1>

                                    </div>

                                    <p className="font-p-small green-color font-family">{editGroup.name}</p> {/* This needs to be a token for the account brand or name. */}
                                </div>
                            </div>
                        </div>


                        <div className="text-color cardColor shadow rounded w-xl p-4 flex flex-col" >
                            <div className='flex flex-col md:flex-row'>
                                <div className="relative rounded-full object:contain mb-4 mt-3 md:mb-0">
                                    <div
                                        className="rounded-full w-24 h-24 flex items-center justify-center bg-gray-500"
                                    >
                                        <span className="text-white text-3xl font-bold">
                                            {editGroup.name[0]}
                                        </span>
                                    </div>

                                    {/*<img
                                        loading="lazy"
                                        srcSet="https://cdn.builder.io/api/v1/image/assets/TEMP/283d034a-ab2f-4e2c-be3c-8cc77cc71a13?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=100 100w, https://cdn.builder.io/api/v1/image/assets/TEMP/283d034a-ab2f-4e2c-be3c-8cc77cc71a13?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=200 200w, https://cdn.builder.io/api/v1/image/assets/TEMP/283d034a-ab2f-4e2c-be3c-8cc77cc71a13?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=400 400w, https://cdn.builder.io/api/v1/image/assets/TEMP/283d034a-ab2f-4e2c-be3c-8cc77cc71a13?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=800 800w, https://cdn.builder.io/api/v1/image/assets/TEMP/283d034a-ab2f-4e2c-be3c-8cc77cc71a13?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1200 1200w, https://cdn.builder.io/api/v1/image/assets/TEMP/283d034a-ab2f-4e2c-be3c-8cc77cc71a13?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1600 1600w, https://cdn.builder.io/api/v1/image/assets/TEMP/283d034a-ab2f-4e2c-be3c-8cc77cc71a13?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=2000 2000w, https://cdn.builder.io/api/v1/image/assets/TEMP/283d034a-ab2f-4e2c-be3c-8cc77cc71a13?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                        className=" mr-5 mt-3 w-full aspect-square fill-black md:max-w-[100px] max-w-[175px]"
                                    />*/}

                                </div>
                                <div className="ml-4 flex-grow flex flex-col justify-between w-3/4">
                                    {/*
                                    <div className="flex justify-end space-x-5">    
                                    </div>
                                    */}

                                    <div className="flex flex-col mt-4">
                                        <div className='flex flex-row gap-2 items-center'>
                                            <div className="font-bold text-[21px] font-family text-color">{editGroup.name}</div>
                                            <button className='bg-[#B5D7D1] text-[16px] px-3 py-1 button-text-color rounded-full font-family'>Pro</button>

                                        </div>
                                        <div className='mb-4 font-family'><span className="font-family text-color">{/*Hospitality Management Group*/}</span></div>

                                        <div className='flex md:flex-row flex-col gap-4 text-color'>
                                            <div className='flex items-center'>
                                                <svg className='mr-2' width="15" height="17" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path fillRule="evenodd" clipRule="evenodd" d="M9.78481 5.57275C9.78481 8.81821 5.39247 11.6 5.39247 11.6C5.39247 11.6 1.00012 8.81821 1.00012 5.57275C1.00012 3.26822 2.96664 1.40002 5.39247 1.40002C7.81829 1.40002 9.78481 3.26822 9.78481 5.57275V5.57275Z" stroke="var(--text-color)" strokeWidth="1.27053" strokeLinecap="round" strokeLinejoin="round" />
                                                    <ellipse cx="5.39246" cy="5.57273" rx="1.46411" ry="1.39091" stroke="var(--text-color)" strokeWidth="1.27053" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                                <span className="font-family text-color">{locations[0]?.city}, {locations[0]?.state}</span>
                                            </div>
                                            <div className='flex items-center '>
                                                {/*<svg className='mr-2' width="17" height="17" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M5.27661 7.01344C5.74442 7.60986 6.4608 7.98312 7.23982 8.03632C8.01884 8.08953 8.78368 7.81744 9.33584 7.29068L10.9509 5.75044C11.971 4.74319 11.9564 3.1421 10.9181 2.1519C9.87981 1.1617 8.20092 1.14779 7.14472 2.12063L6.21874 2.99856" stroke="var(--text-color)" strokeWidth="1.27053" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path d="M7.43005 5.98661C6.96224 5.39018 6.24586 5.01693 5.46684 4.96372C4.68782 4.91051 3.92298 5.1826 3.37082 5.70936L1.75574 7.2496C0.735626 8.25686 0.750215 9.85794 1.78853 10.8481C2.82685 11.8383 4.50574 11.8523 5.56194 10.8794L6.48254 10.0015" stroke="var(--text-color)" strokeWidth="1.27053" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                                <span className="font-family text-color">billing@noble33.com</span>*/}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className=" pt-3 text-color flex border-t  gap-[20px]">
                                {mainTabs.map((tab) => (
                                    <button
                                        key={tab.name}
                                        className={`p-2 font-p-small ${activeMainTab === tab.name ? 'border-b-2 border-[#2B3E50]' : 'text-color'}`}
                                        onClick={() => handleGroupTabClick(tab.anchor)} // Use tab.anchor here

                                    >
                                        {tab.name}
                                    </button>
                                ))}
                            </div>


                        </div>

                        {/* primary Contact */}
                        {currentType === 'account' && (
                            <div id="primary-contact-section" className="text-color p-4 mt-4 cardColor rounded-md shadow-2xl mt-2">
                                <div className="flex flex-col md:flex-row md:gap-[10rem]">
                                    <div>
                                        <div>
                                            <span className="accountSetting-form-heading text-color font-[800]">Primary Contact Information</span>
                                        </div>
                                        <div className="flex mt-2 gap-[136px]">
                                            <div className="flex flex-col md:w-[150px]">
                                                <span className="text-color font-p-small py-2">Name</span>
                                                <span className="text-color font-p-small py-2">Company</span>
                                                <span className="text-color font-p-small py-2">Email</span>
                                                <span className="text-color font-p-small py-2">Phone Number</span>
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-color font-p-small py-2">{editGroup.primaryContact?.name}</span>
                                                <span className="text-color font-p-small py-2">{editGroup.name}</span>
                                                <span className="text-color font-p-small py-2">{editGroup.primaryContact?.email}</span>
                                                <span className="text-color font-p-small py-2">{editGroup.primaryContact?.phoneNumber}</span>
                                            </div>
                                        </div>
                                    </div>
                                    {/*
                                    <div>
                                        <div className="md:mt-[0px]">
                                            <span className="accountSetting-form-heading text-color font-[800]">Group Information</span>
                                        </div>
                                        <div className="flex mt-2 gap-[136px]">
                                            <div className="flex flex-col md:w-[150px]">
                                                <span className="text-color font-p-small py-2">Group Name</span>
                                                <span className="text-color font-p-small py-2">Group Mailing Address</span>
                                                <span className="text-color font-p-small py-2">Country</span>
                                                <span className="text-color font-p-small py-2">Group TIN/EIN</span>
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-color font-p-small py-2">{editGroup.name}</span>
                                                <span className="text-color font-p-small py-2">{editGroup.address}</span>
                                                <span className="text-color font-p-small py-2">{editGroup.country}</span>
                                                <span className="text-color font-p-small py-2 flex flex-row gap-2">
                                                    {isNumberVisible
                                                        ? editGroup && editGroup.tinEinVat
                                                        : editGroup && editGroup.tinEinVat && editGroup.tinEinVat.slice(0, -4).replace(/./g, '*') + editGroup.tinEinVat.slice(-4)}
                                                    <img
                                                        loading="lazy"
                                                        src={isNumberVisible
                                                            ? "https://cdn.builder.io/api/v1/image/assets%2F30d4beefa4e34f04b1c767f4598e057f%2F62797da0595e40ca8945804d8bd6f14b"
                                                            : "https://cdn.builder.io/api/v1/image/assets%2F30d4beefa4e34f04b1c767f4598e057f%2F45bab08e7d2f43c8ba6553c963597059"}
                                                        className="w-full aspect-[1.08] max-w-[17px] stroke-[0.989px] stroke-zinc-400 cursor-pointer"
                                                        onClick={toggleNumberVisibility}
                                                    />
                                                </span>
                                            </div>
                                        </div>
                                    </div>*/}
                                </div>
                                <div className="flex md:justify-between justify-start mt-2">
                                    <div></div>
                                    <div><button onClick={() => openEditContactModal()} className="bg-[#ffb2a4] rounded-md font-button button-shadow p-[10px] button-text-color font-family salmon-border-color " >Edit Contact</button></div>
                                </div>
                            </div>
                        )}

                        {/* Locations Section */}n
                        <div id="locations-section" className="p-4 cardColor rounded-md shadow-2xl mt-4">
                            <div className="text-color mb-3 text-[19px] fw-bold leading-4 max-md:max-w-full">
                                Location Management
                            </div>
                            <div className="w-full flex gap-4 items-center mb-4 flex-col md:flex-row ">
                                <div className="flex-grow flex items-center modal-input-bg rounded pl-2 p-2.5 border border-gray-300 md:w-auto w-full">
                                    <svg width="17" height="17" className="shrink-0 aspect-[0.94]" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <circle cx="6.6001" cy="6.59998" r="6" stroke="var(--search-icon)" stroke-width="1.2" />
                                        <path d="M11 11L15.2426 15.2426" stroke="var(--search-icon)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                    <input
                                        type="text"
                                        placeholder="Search Locations..."
                                        value={searchQuery} // Bind input value to searchQuery
                                        onChange={(e) => setSearchQuery(e.target.value)} // Update searchQuery on input change
                                        className="flex-grow w-full bg-gray-100 border-none outline-none font-p-small text-black pl-2 modal-input-bg"
                                    />
                                </div>
                                <button
                                    onClick={() => {
                                        setNewLocationData(initialLocationData); // Reset data
                                        setIsSuccessAnimationVisible(false); // Ensure success animation is off
                                        setIsAddLocationModalOpen(true); // Open modal
                                    }}
                                    className="px-4 py-2.5 rounded-md salmon-border-color bg-[#FFB2A4] button-text-color button-shadow cursor-pointer font-button md:w-auto w-full"
                                >
                                    Add New Location
                                </button>
                            </div>

                            {filteredLocations.map((location: Location, index: number) => (
                                <div key={location.id} className="border-b">
                                    <div
                                        className={`w-100 px-3 flex gap-5 py-6 text-sm font-bold leading-5 text-slate-700 max-md:flex-wrap cursor-pointer ${expandedLocations[index] === true ? "hover-active" : "hover-bg"
                                            }`}
                                        onClick={() => handleDropdownClickLocation(index)}
                                    >
                                        <div className="flex flex-col w-100">
                                            <div className="flex w-100 justify-between gap-3">
                                                <div className="flex gap-2">
                                                    <div className="flex flex-col">
                                                        <span className="text-color font-p-medium">
                                                            {getCleanBusinessName(location.name || "") ||
                                                                location.casualName}{" "}
                                                            •{" "}
                                                            <span className="secondary-text font-p-small text-color">
                                                                {location.casualName ||
                                                                    getCleanBusinessName(location.name || "")}
                                                            </span>
                                                        </span>
                                                        <span className="secondary-text font-p-small mt-1 text-color">
                                                            {location?.address}
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="flex gap-3 items-center">
                                                    {expandedLocations[index] === true ? (
                                                        <>
                                                            <div ref={kebabMenuRef} className="relative">
                                                                <button
                                                                    onClick={(e) => toggleKebabMenu(location.id, e)}
                                                                    className="p-1"
                                                                >
                                                                    <img
                                                                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/3e89a78bb690fa523eabf48cfc9cb9a01429c7818b176eb2da7ac42efb267f64?placeholderIfAbsent=true&apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                        alt="Menu"
                                                                        className="w-[40px] h-[40px] md:w-5 md:h-5 cursor-pointer"
                                                                    />
                                                                </button>

                                                                {openKebabMenuId === location.id && (
                                                                    <div className="absolute right-0 top-8 dark-card shadow-lg rounded-lg z-50 py-2 min-w-[175px]">
                                                                        <button
                                                                            className="w-full px-4 py-2 text-left text-color text-sm"
                                                                            onClick={(e) => {
                                                                                e.stopPropagation(); // Prevent event bubbling
                                                                                handleEditLocation(location as Venue); // Cast location to Venue type
                                                                                setOpenKebabMenuId(null); // Close the kebab menu
                                                                            }}
                                                                        >
                                                                            Edit
                                                                        </button>
                                                                        <button
                                                                            onClick={() => handleDeleteLocationClick(location)}
                                                                            className="w-full px-4 py-2 text-left text-red-600 hover:text-red-800"
                                                                        >
                                                                            Delete Location
                                                                        </button>
                                                                    </div>
                                                                )}
                                                            </div>
                                                            <img
                                                                loading="lazy"
                                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                className="shrink-0 w-3 aspect-[0.93] w-[17px]"
                                                                alt="DropUp"
                                                            />
                                                        </>
                                                    ) : (
                                                        <img
                                                            loading="lazy"
                                                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                            className="shrink-0 my-auto aspect-square w-[17px]"
                                                            alt="Dropdown"
                                                        />
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Expanded content section */}
                                    {expandedLocations[index] === true && (
                                        <div className="px-4 pb-4 expanded-content">

                                            <div className="flex border-b font-p-small mb-4">
                                                {['Location', /*'Billing',*/ 'Integrations', 'Policies'].map((tab) => (
                                                    <button
                                                        key={tab}
                                                        className={`p-2 ${(activeTabs[location.id] || 'Location') === tab
                                                            ? ' border-b-active text-color font-[800]'
                                                            : 'secondary-text'
                                                            }`}
                                                        onClick={() => handleLocationTabClick(location.id, tab as TabType)}
                                                    >
                                                        {tab}
                                                    </button>
                                                ))}
                                            </div>

                                            {activeTabs[location.id] === 'Location' && (
                                                <div>
                                                    {/* Mobile View */}
                                                    <div className="md:hidden">
                                                        {/* About Section Mobile */}
                                                        <div className="border-b">
                                                            <div
                                                                className="flex items-center justify-between w-full text-left font-p-small font-mobile text-color font-black py-4 cursor-pointer"
                                                                onClick={() => setIsAboutOpen(!isAboutOpen)}
                                                            >
                                                                <span className='text-color font-mobile'>About</span>
                                                                <img
                                                                    loading="lazy"
                                                                    src={isAboutOpen
                                                                        ? "https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                        : "https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                    }
                                                                    className="shrink-0 w-[17px] cursor-pointer"
                                                                    alt={isAboutOpen ? "DropUp" : "Dropdown"}
                                                                />
                                                            </div>
                                                            {isAboutOpen && (
                                                                <div className="p-3">
                                                                    <div className="flex flex-col gap-2 font-p-small text-color">
                                                                        <span className="text-color mobile-bold">Address:</span>
                                                                        <span className="text-color mobile-response">{location.address}</span>

                                                                        <span className="text-color mobile-bold">Phone Number:</span>
                                                                        <span className="text-color mobile-response">{location.phoneNumber}</span>
                                                                        <span className="text-color mobile-bold">Jīnnī Phone Number:</span>
                                                                        <span className="text-color mobile-response">{location?.phones?.[0]?.number}</span>

                                                                        <span className="text-color mobile-bold">Website:</span>
                                                                        <span className="text-color mobile-response">
                                                                            <a href={location.about?.website} target="_blank" rel="noopener noreferrer">
                                                                                {location.about?.website}
                                                                            </a>
                                                                        </span>
                                                                    </div>

                                                                    <div className="font-p-small font-black text-color w-[145px] py-3">Hours</div>
                                                                    <div className="flex flex-col">
                                                                        {location?.about?.hours && Object.entries(location.about.hours)
                                                                            .sort((a, b) => {
                                                                                const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
                                                                                return days.indexOf(a[0]) - days.indexOf(b[0]);
                                                                            })
                                                                            .map(([day, hours]: [string, any]) => {
                                                                                // Debug log to see what's coming in
                                                                                console.log('Day:', day, 'Hours:', hours);

                                                                                return (
                                                                                    <div key={day} className="flex justify-between gap-8">
                                                                                        <span className="text-color font-p-small">{day}</span>
                                                                                        <span className="text-color font-p-small">
                                                                                            {hours && typeof hours.open === 'string' && typeof hours.close === 'string' && hours.open.length > 0 && hours.close.length > 0 ? (
                                                                                                `${convertTo12HourFormat(hours.open)} - ${convertTo12HourFormat(hours.close)}`
                                                                                            ) : (
                                                                                                'Closed'
                                                                                            )}
                                                                                        </span>
                                                                                    </div>
                                                                                );
                                                                            })}
                                                                    </div>
                                                                </div>


                                                            )}
                                                        </div>

                                                        {/* Contacts Section Mobile */}
                                                        <div className="border-b">
                                                            <div
                                                                className="flex items-center justify-between w-full text-left font-p-small font-mobile text-color font-black py-4 cursor-pointer"
                                                                onClick={() => setIsContactsOpen(!isContactsOpen)}
                                                            >
                                                                <span className='text-color font-mobile'>Contacts</span>
                                                                <img
                                                                    loading="lazy"
                                                                    src={isContactsOpen
                                                                        ? "https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                        : "https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                    }
                                                                    className="shrink-0 w-[17px] cursor-pointer"
                                                                    alt={isContactsOpen ? "DropUp" : "Dropdown"}
                                                                />
                                                            </div>
                                                            {isContactsOpen && (
                                                                <div className="p-3 flex-1">
                                                                    <div className="flex flex-col gap-2">
                                                                        {['Host', 'Operations', 'Events', 'Large Party'].map((type) => {
                                                                            // Get the contact name based on type
                                                                            const contactName =
                                                                                type === 'Host'
                                                                                    ? location.contacts?.host
                                                                                    : type === 'Operations'
                                                                                        ? location.contacts?.operations
                                                                                        : type === 'Events'
                                                                                            ? location.contacts?.events
                                                                                            : location.contacts?.largeParty;

                                                                            // Find the user object that matches this contact name (optional)
                                                                            const contactUser = usersData.find(user => user.firstname === contactName);

                                                                            return (
                                                                                <div key={type} className="flex flex-col mb-4">
                                                                                    <span className="text-color font-p-small font-semibold">
                                                                                        {type} Contact
                                                                                    </span>
                                                                                    <span className="text-color font-p-small">
                                                                                        {contactName}
                                                                                        {contactUser && ` | ${contactUser.phone}`}
                                                                                    </span>
                                                                                </div>
                                                                            );
                                                                        })}
                                                                    </div>
                                                                </div>

                                                            )}
                                                        </div>

                                                        {/* Menu Section Mobile */}
                                                        <div className="border-b">
                                                            <div
                                                                className="flex items-center justify-between w-full text-left font-p-small font-mobile text-color font-black py-4 cursor-pointer"
                                                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                                            >
                                                                <span className='text-color font-mobile'>Menu</span>
                                                                <img
                                                                    loading="lazy"
                                                                    src={isMenuOpen
                                                                        ? "https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                        : "https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                    }
                                                                    className="shrink-0 w-[17px] cursor-pointer"
                                                                    alt={isMenuOpen ? "DropUp" : "Dropdown"}
                                                                />
                                                            </div>
                                                            {isMenuOpen && (
                                                                <div className="p-3">
                                                                    <div className="flex flex-col font-p-small">
                                                                        <a
                                                                            href={location.menu?.website}
                                                                            target="_blank"
                                                                            rel="noopener noreferrer"
                                                                            className="underline text-color font-p-small cursor-pointer"
                                                                        >
                                                                            View Full Menu
                                                                        </a>
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>

                                                    {/* Desktop View */}
                                                    <div className="desktop-state mobile-response">
                                                        <div className="flex flex-col gap-6 w-100">
                                                            {/* Full Section Here */}
                                                            <div>
                                                                {/* About Section Desktop */}
                                                                <div className="flex w-full gap-8">
                                                                    {/* About Section */}
                                                                    <div className="flex gap-3">
                                                                        <div className="font-p-small font-black text-color w-[170px]">About</div>
                                                                        <div className="flex flex-col w-full">
                                                                            <div className="flex flex-col md:flex-row w-full gap-8">
                                                                                <div className="flex flex-col gap-2">
                                                                                    <span className="text-color font-p-small font-semibold">Address</span>
                                                                                    <span className="text-color font-p-small font-semibold">Phone Number</span>
                                                                                    <span className="text-color font-p-small font-semibold">Jīnnī Phone Number</span>
                                                                                    <span className="text-color font-p-small font-semibold">Website</span>
                                                                                </div>
                                                                                <div className="flex flex-col gap-2 w-7/8">
                                                                                    <span className="text-color font-p-small">{location.address}, {location.city}, {location.state}, {location.postalCode}</span>
                                                                                    <span className="text-color font-p-small">{location.phoneNumber}</span>
                                                                                    <span className="text-color font-p-small">{location?.phones?.[0]?.number}</span>
                                                                                    <a href={location.about?.website} target="_blank" rel="noopener noreferrer" className="font-p-small underline">
                                                                                        {location.about?.website}
                                                                                    </a>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>

                                                                    {/* Hours Section */}
                                                                    <div className="flex gap-3">
                                                                        <div className="font-p-small font-black text-color w-[145px]">Hours</div>
                                                                        <div className="flex flex-col">
                                                                            {location?.about?.hours && Object.entries(location.about.hours)
                                                                                .sort((a, b) => {
                                                                                    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
                                                                                    return days.indexOf(a[0]) - days.indexOf(b[0]);
                                                                                })
                                                                                .map(([day, hours]: [string, any]) => {
                                                                                    // Debug log to see what's coming in
                                                                                    console.log('Day:', day, 'Hours:', hours);

                                                                                    return (
                                                                                        <div key={day} className="flex justify-between gap-8">
                                                                                            <span className="text-color font-p-small">{day}</span>
                                                                                            <span className="text-color font-p-small">
                                                                                                {hours && typeof hours.open === 'string' && typeof hours.close === 'string' && hours.open.length > 0 && hours.close.length > 0 ? (
                                                                                                    `${convertTo12HourFormat(hours.open)} - ${convertTo12HourFormat(hours.close)}`
                                                                                                ) : (
                                                                                                    'Closed'
                                                                                                )}
                                                                                            </span>
                                                                                        </div>
                                                                                    );
                                                                                })}
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                {/* Contacts Section Desktop */}
                                                                <div className="flex gap-3 mt-4">
                                                                    <div className="font-p-small font-black text-color w-[132px]">Contacts</div>
                                                                    <div className="flex-1">
                                                                        <div className="flex flex-col gap-2">
                                                                            {['Host', 'Operations', 'Events', 'Large Party'].map((type) => {
                                                                                // Get the contact based on type

                                                                                const contactId = type === 'Host' ? location.contacts?.host :
                                                                                    type === 'Operations' ? location.contacts?.operations :
                                                                                        type === 'Events' ? location.contacts?.events :
                                                                                            location.contacts?.largeParty;

                                                                                // Find the user object that matches this contact
                                                                                const contactUser = usersData.find(user => user.id === contactId);

                                                                                return (
                                                                                    <div key={type} className="flex gap-8">
                                                                                        <div className="w-1/6">
                                                                                            <span className="text-color font-p-small font-semibold">{type} Contact</span>
                                                                                        </div>
                                                                                        <div className="w-1/2">
                                                                                            <span className="text-color font-p-small">
                                                                                                {contactUser?.firstname} {contactUser?.lastname} {`${contactUser?.phone ? "| " + contactUser?.phone : ''}`}
                                                                                            </span>
                                                                                        </div>
                                                                                    </div>
                                                                                );
                                                                            })}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            {/* Menu Section Desktop */}
                                                            <div className="flex gap-3">
                                                                <div className="font-p-small font-black text-color w-[132px]">Menu</div>
                                                                <div className="flex-1">
                                                                    <a
                                                                        href={location.menu?.website}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        className="underline text-color font-p-small cursor-pointer"
                                                                    >
                                                                        View Full Menu
                                                                    </a>
                                                                </div>
                                                            </div>
                                                        </div>

                                                    </div>
                                                    {/* Voice Section Desktop */}
                                                    <div className="mt-4">
                                                        <label className="text-color font-p-small font-black">Select Voice</label>
                                                        <div className="relative pb-4">
                                                            <button className="absolute left-2 top-1/2 z-10 transform -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-lg cursor-pointer hover:bg-gray-50 transition-all duration-300 border border-gray-100">
                                                                <svg width="8" height="12" viewBox="0 0 8 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                    <path
                                                                        d="M7 1L1 7L7 13"
                                                                        stroke="#2B3E50"
                                                                        strokeWidth="2"
                                                                    />
                                                                </svg>
                                                            </button>
                                                            <button className="absolute right-2 top-1/2 z-10 transform -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-lg cursor-pointer hover:bg-gray-50 transition-all duration-300 border border-gray-100">
                                                                <svg width="8" height="12" viewBox="0 0 8 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                    <path
                                                                        d="M1 1L7 7L1 13"
                                                                        stroke="#2B3E50"
                                                                        strokeWidth="2"
                                                                    />
                                                                </svg>
                                                            </button>
                                                            <Swiper
                                                                modules={[Navigation]}
                                                                spaceBetween={20}
                                                                slidesPerView={3}
                                                                loop={true}
                                                                onSwiper={(swiper) => setSwiperInstance(swiper)}
                                                                navigation={{
                                                                    nextEl: '.swiper-button-next',
                                                                    prevEl: '.swiper-button-prev',
                                                                }}
                                                                effect="creative"
                                                                creativeEffect={{
                                                                    prev: {
                                                                        translate: ['-120%', 0, -500],
                                                                        rotate: [0, 0, -15],
                                                                        opacity: 0
                                                                    },
                                                                    next: {
                                                                        translate: ['120%', 0, -500],
                                                                        rotate: [0, 0, 15],
                                                                        opacity: 0
                                                                    }
                                                                }}
                                                                speed={800}
                                                                breakpoints={{
                                                                    320: {
                                                                        slidesPerView: 1,
                                                                        spaceBetween: 10
                                                                    },
                                                                    480: {
                                                                        slidesPerView: 2,
                                                                        spaceBetween: 15
                                                                    },
                                                                    768: {
                                                                        slidesPerView: 3,
                                                                        spaceBetween: 20
                                                                    }
                                                                }}
                                                                className="voice-swiper py-4 px-4"
                                                            >
                                                                {voiceCards.map((card, index) => (
                                                                    <SwiperSlide key={index}>
                                                                        <div
                                                                            className={`flex flex-col py-3 px-7 rounded-lg ${card.selected ? 'bg-[#B5D7D1]' : 'voice-card-bg'
                                                                                } w-full h-full transition-all duration-200 ${card.selected ? 'transform scale-100 z-10' : ''
                                                                                }`}
                                                                        >
                                                                            <div className="flex justify-between items-center mt-4">
                                                                                <div className="flex gap-3 items-center">
                                                                                    <div className="my-auto">
                                                                                        <span
                                                                                            className={`${card.selected ? 'button-text-color' : 'text-color'} font-p-medium`}
                                                                                            style={{ fontWeight: '800' }}
                                                                                        >
                                                                                            {card.name}
                                                                                        </span>
                                                                                    </div>
                                                                                    {card.selected && (
                                                                                        <div className="flex items-center gap-2">
                                                                                            <div className="pt-[4px]">
                                                                                                <img
                                                                                                    src={card.profileImage}
                                                                                                    className="w-3 aspect-square"
                                                                                                    alt={`${card.name} profile`}
                                                                                                />
                                                                                            </div>
                                                                                            <div className="pt-[4px]">
                                                                                                <span className="button-text-color font-p-small">
                                                                                                    {card.voiceStatus}
                                                                                                </span>
                                                                                            </div>
                                                                                        </div>
                                                                                    )}
                                                                                </div>
                                                                                {!card.selected && (
                                                                                    <button
                                                                                        type="button"
                                                                                        onClick={() => handleSelectVoice(index, card)}
                                                                                        className="bg-[#FFB2A4] font-button button-text-color px-2 py-1 rounded button-shadow salmon-border-color"
                                                                                    >
                                                                                        Select Voice
                                                                                    </button>
                                                                                )}
                                                                            </div>

                                                                            <div className="mt-3">
                                                                                <span className={`${card.selected ? 'button-text-color' : 'text-color'} font-p-small`}>{initialVoiceCards[index].description}</span>
                                                                            </div>
                                                                            <div className="flex justify-center mt-16">
                                                                                <svg xmlns="http://www.w3.org/2000/svg" width="167" height="67" viewBox="0 0 167 67" fill="none">
                                                                                    <g clip-path="url(#clip0_637_12125)">
                                                                                        <path d="M7.68531 23.3153C7.68531 20.7323 5.96489 18.6384 3.84265 18.6384C1.72041 18.6384 0 20.7323 0 23.3153V43.6263C0 46.2093 1.72041 48.3032 3.84265 48.3032C5.96489 48.3032 7.68531 46.2093 7.68531 43.6263V23.3153Z" fill={`${card.selected ? 'var(--button-text-color)' : 'var(--text-color)'}`} />
                                                                                        <path d="M166.993 23.3153C166.993 20.7323 165.273 18.6384 163.151 18.6384C161.029 18.6384 159.308 20.7323 159.308 23.3153V43.6263C159.308 46.2093 161.029 48.3032 163.151 48.3032C165.273 48.3032 166.993 46.2093 166.993 43.6263V23.3153Z" fill={`${card.selected ? 'var(--button-text-color)' : 'var(--text-color)'}`} />
                                                                                        <path d="M19.9397 4.67686C19.9397 2.09387 18.2193 -6.10352e-05 16.097 -6.10352e-05C13.9748 -6.10352e-05 12.2544 2.09387 12.2544 4.67686V62.2647C12.2544 64.8477 13.9748 66.9417 16.097 66.9417C18.2193 66.9417 19.9397 64.8477 19.9397 62.2647V4.67686Z" fill={`${card.selected ? 'var(--button-text-color)' : 'var(--text-color)'}`} />
                                                                                        <path d="M44.449 28.104C44.449 25.5211 42.7286 23.4271 40.6063 23.4271C38.4841 23.4271 36.7637 25.5211 36.7637 28.104V38.8322C36.7637 41.4152 38.4841 43.5091 40.6063 43.5091C42.7286 43.5091 44.449 41.4152 44.449 38.8322V28.104Z" fill={`${card.selected ? 'var(--button-text-color)' : 'var(--text-color)'}`} />
                                                                                        <path d="M68.9578 23.3153C68.9578 20.7323 67.2374 18.6384 65.1151 18.6384C62.9929 18.6384 61.2725 20.7323 61.2725 23.3153V43.6263C61.2725 46.2093 62.9929 48.3032 65.1151 48.3032C67.2374 48.3032 68.9578 46.2093 68.9578 43.6263V23.3153Z" fill={`${card.selected ? 'var(--button-text-color)' : 'var(--text-color)'}`} />
                                                                                        <path d="M81.2122 28.104C81.2122 25.5211 79.4917 23.4271 77.3695 23.4271C75.2473 23.4271 73.5269 25.5211 73.5269 28.104V38.8322C73.5269 41.4152 75.2473 43.5091 77.3695 43.5091C79.4917 43.5091 81.2122 41.4152 81.2122 38.8322V28.104Z" fill={`${card.selected ? 'var(--button-text-color)' : 'var(--text-color)'}`} />
                                                                                        <path d="M93.4666 23.3153C93.4666 20.7323 91.7461 18.6384 89.6239 18.6384C87.5017 18.6384 85.7812 20.7323 85.7812 23.3153V43.6263C85.7812 46.2093 87.5017 48.3032 89.6239 48.3032C91.7461 48.3032 93.4666 46.2093 93.4666 43.6263V23.3153Z" fill={`${card.selected ? 'var(--button-text-color)' : 'var(--text-color)'}`} />
                                                                                        <path d="M117.975 23.3153C117.975 20.7323 116.255 18.6384 114.133 18.6384C112.01 18.6384 110.29 20.7323 110.29 23.3153V43.6263C110.29 46.2093 112.01 48.3032 114.133 48.3032C116.255 48.3032 117.975 46.2093 117.975 43.6263V23.3153Z" fill={`${card.selected ? 'var(--button-text-color)' : 'var(--text-color)'}`} />
                                                                                        <path d="M130.23 28.104C130.23 25.5211 128.51 23.4271 126.388 23.4271C124.265 23.4271 122.545 25.5211 122.545 28.104V38.8322C122.545 41.4152 124.265 43.5091 126.388 43.5091C128.51 43.5091 130.23 41.4152 130.23 38.8322V28.104Z" fill={`${card.selected ? 'var(--button-text-color)' : 'var(--text-color)'}`} />
                                                                                        <path d="M28.3514 8.09131C26.2288 8.09131 24.5088 10.1847 24.5088 12.7682V54.1733C24.5088 56.7568 26.2288 58.8503 28.3514 58.8503C30.4741 58.8503 32.1941 56.7568 32.1941 54.1733V12.7682C32.1941 10.1847 30.4741 8.09131 28.3514 8.09131Z" fill={`${card.selected ? 'var(--button-text-color)' : 'var(--text-color)'}`} />
                                                                                        <path d="M52.8602 8.09131C50.7376 8.09131 49.0176 10.1847 49.0176 12.7682V54.1733C49.0176 56.7568 50.7376 58.8503 52.8602 58.8503C54.9829 58.8503 56.7029 56.7568 56.7029 54.1733V12.7682C56.7029 10.1847 54.9829 8.09131 52.8602 8.09131Z" fill={`${card.selected ? 'var(--button-text-color)' : 'var(--text-color)'}`} />
                                                                                        <path d="M101.878 8.09131C99.7556 8.09131 98.0356 10.1847 98.0356 12.7682V54.1733C98.0356 56.7568 99.7556 58.8503 101.878 58.8503C104.001 58.8503 105.721 56.7568 105.721 54.1733V12.7682C105.721 10.1847 104.001 8.09131 101.878 8.09131Z" fill={`${card.selected ? 'var(--button-text-color)' : 'var(--text-color)'}`} />
                                                                                        <path d="M138.642 8.09131C136.519 8.09131 134.799 10.1847 134.799 12.7682V54.1733C134.799 56.7568 136.519 58.8503 138.642 58.8503C140.765 58.8503 142.485 56.7568 142.485 54.1733V12.7682C142.485 10.1847 140.765 8.09131 138.642 8.09131Z" fill={`${card.selected ? 'var(--button-text-color)' : 'var(--text-color)'}`} />
                                                                                        <path d="M154.739 4.67686C154.739 2.09387 153.019 -6.10352e-05 150.896 -6.10352e-05C148.774 -6.10352e-05 147.054 2.09387 147.054 4.67686V62.2647C147.054 64.8477 148.774 66.9417 150.896 66.9417C153.019 66.9417 154.739 64.8477 154.739 62.2647V4.67686Z" fill={`${card.selected ? 'var(--button-text-color)' : 'var(--text-color)'}`} />
                                                                                    </g>
                                                                                    <defs>
                                                                                        <clipPath id="clip0_637_12125">
                                                                                            <rect width="166.993" height="66.9417" fill="white" />
                                                                                        </clipPath>
                                                                                    </defs>
                                                                                </svg>
                                                                            </div>
                                                                            <div className="flex justify-center mt-10">
                                                                                <div className="flex gap-1 px-2.5 py-1 rounded-md bg-[#E4E4E4] mb-4 button-shadow cursor-pointer">
                                                                                    <img
                                                                                        src={card.playSampleImage}
                                                                                        className="w-[15px] aspect-square"
                                                                                        alt="Play Sample"
                                                                                    />
                                                                                    <div className="button-text-color font-button button-gray-border">Play Sample</div>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </SwiperSlide>

                                                                ))}
                                                            </Swiper>
                                                        </div>
                                                    </div>
                                                </div>

                                            )}

                                            {activeTabs[location.id] === 'Billing' && (
                                                <div key={renderKey}>
                                                    {/* Static Billing Profile */}
                                                    <div className="w-full">
                                                        {/* Mobile-only accordion structure */}
                                                        <div className="md:hidden border-b">
                                                            <div
                                                                className="flex items-center justify-between w-full text-left font-p-small font-mobile text-color font-black py-4 cursor-pointer"
                                                                onClick={() => setIsBillingProfileOpen(!isBillingProfileOpen)}
                                                            >
                                                                <span className='text-color font-mobile'>Billing Profile</span>
                                                                <img
                                                                    loading="lazy"
                                                                    src={
                                                                        isBillingProfileOpen
                                                                            ? "https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                            : "https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                    }
                                                                    className="shrink-0 w-[17px] cursor-pointer"
                                                                    alt={isBillingProfileOpen ? "DropUp" : "Dropdown"}
                                                                />
                                                            </div>

                                                            <div className="flex flex-col gap-6 md:items-center overflow-y-auto">
                                                                <span className="text-color font-p-small">Selected Billing Profile</span>
                                                                <span className="text-color font-p-small font-black">
                                                                    {
                                                                        billingProfiles.find(
                                                                            (profile) => profile.billingProfileId === locations[index]?.billingProfileId
                                                                        )?.name || 'No Profile Selected'
                                                                    }
                                                                </span>
                                                                <button
                                                                    onClick={() => {
                                                                        setCurrentLocationIndex(index); // Track current location
                                                                        setIsSelectBillingProfileModalOpen(true); // Open modal
                                                                    }}
                                                                    className="px-3 py-1 bg-[#FFB2A4] rounded-md font-button button-text-color salmon-border-color button-shadow"
                                                                >
                                                                    Change Billing Profile
                                                                </button>
                                                            </div>


                                                        </div>
                                                        {/* Desktop layout */}
                                                        <div className="desktop-state flex md:flex-row flex-col gap-3 mt-4 md:items-center mobile-w-100">
                                                            <div className="font-p-small font-mobile font-black text-color col-1 mobile-w-100">Billing Profile</div>
                                                            <div className="flex flex-col w-full">
                                                                <div className="flex md:flex-row flex-col gap-6 md:items-center">
                                                                    <span className="text-color font-p-small">Selected Billing Profile</span>
                                                                    <span className="text-color font-p-small font-black">
                                                                        {
                                                                            billingProfiles.find(
                                                                                (profile) => profile.billingProfileId === locations[index]?.billingProfileId
                                                                            )?.name || 'No Profile Selected'
                                                                        }
                                                                    </span>
                                                                    <button
                                                                        onClick={() => {
                                                                            setCurrentLocationIndex(index); // Set location index for update
                                                                            setIsSelectBillingProfileModalOpen(true);
                                                                        }}
                                                                        className="px-3 py-1 bg-[#FFB2A4] button-text-color rounded-md font-button salmon-border-color button-shadow"
                                                                    >
                                                                        Change Billing Profile
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>





                                                    <div className="w-full">
                                                        {/* Mobile-only accordion structure */}
                                                        <div className="md:hidden border-b">
                                                            <div
                                                                className="flex items-center justify-between w-full text-left font-p-small font-mobile text-color font-black py-4 cursor-pointer"
                                                                onClick={() => setIsCurrentPlanOpen(!isCurrentPlanOpen)}
                                                            >
                                                                <span className='text-color font-mobile'>Current Plan</span>
                                                                <img
                                                                    loading="lazy"
                                                                    src={
                                                                        isCurrentPlanOpen
                                                                            ? "https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                            : "https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                    }
                                                                    className="shrink-0 w-[17px] cursor-pointer"
                                                                    alt={isCurrentPlanOpen ? "DropUp" : "Dropdown"}
                                                                />
                                                            </div>
                                                            {isCurrentPlanOpen && (
                                                                <div className="p-3">
                                                                    <div className="flex flex-col gap-3">
                                                                        <div className="px-2 py-1 text-xs text-center button-text-color rounded-xl bg-[#B5D7D1]">Standard Plan</div>
                                                                        <div className="flex flex-col mt-2">
                                                                            <div className="text-color text-sm">Active until Aug 24, 2025</div>
                                                                            <div className="mt-1 text-sm text-color">We will send you a notification a week before Subscription expiration.</div>
                                                                            <div className="flex gap-3.5 mt-3.5 text-sm">
                                                                                <div className="grow text-sm text-color">$89.99 Per Month</div>

                                                                            </div>
                                                                            <div className="mt-2.5 text-sm text-[#9499A1]">Standard plan for small to medium businesses.</div>
                                                                            <div className="flex gap-5 mt-3">
                                                                                <div className="text-sm text-color">**** **** **** 3548</div>
                                                                                <div className="px-4 py-1 text-xs text-center alternate-text-color bg-teal-700 rounded-xl">Visa</div>
                                                                            </div>
                                                                            <div className="mt-2 footnote-p-small text-[#9499A1]">Automatic payment will be made with your defined credit card.</div>
                                                                        </div>
                                                                        <div className="flex flex-col mt-4">
                                                                            <div className="flex justify-between text-sm text-slate-700">
                                                                                <span className="text-color">Days</span>
                                                                                <span className="text-color">16 of 30 Days</span>
                                                                            </div>
                                                                            <div className="flex flex-col justify-center mt-2.5 w-full bg-gray-200 rounded-md">
                                                                                <div
                                                                                    className="bg-[#9499A1] h-2 rounded-md"
                                                                                    style={{ width: `${progressPercentage}%` }}
                                                                                ></div>
                                                                            </div>
                                                                            <div className="mt-4 text-xs text-color">14 days remaining until your plan requires update</div>
                                                                            <div className="flex justify-between mt-4">
                                                                                <button className="button-text-color button-gray px-3 py-2 font-button button-shadow" style={{ borderRadius: '6px' }}>Cancel Subscription</button>
                                                                                <button className="button-text-color bg-[#FFB2A4] px-3 py-2 font-button salmon-border-color button-shadow" style={{ borderRadius: '6px' }} onClick={openModalUpgradePlan}>Upgrade Plan</button>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>

                                                        {/* Original layout for larger screens using desktop-state */}
                                                        <div className="desktop-state flex md:flex-row flex-col gap-3 mt-4">
                                                            <div className="font-p-small font-black text-color col-1 mobile-w-100 font-mobile">Current Plan</div>
                                                            <div className="flex md:flex-row flex-col w-[50%] mobile-w-100">

                                                                <div className="flex flex-col mt-2">
                                                                    <div className="px-2 py-1 text-xs text-center w-25 button-text-color rounded-xl bg-[#B5D7D1] mb-4">Standard Plan</div>
                                                                    <div className="text-color text-sm">Active until Aug 24, 2025</div>
                                                                    <div className="mt-1 text-sm text-color">We will send you a notification a week before Subscription expiration.</div>
                                                                    <div className="flex gap-3.5 mt-3.5 text-sm">
                                                                        <div className="grow text-sm text-color">$89.99 Per Month</div>

                                                                    </div>
                                                                    <div className="mt-2.5 text-sm text-[#9499A1]">Standard plan for small to medium businesses.</div>
                                                                    <div className="flex gap-5 mt-3">
                                                                        <div className="text-sm text-color">**** **** **** 3548</div>
                                                                        <div className="px-4 py-1 text-xs text-center bg-teal-700 alternate-text-color rounded-xl">Visa</div>
                                                                    </div>
                                                                    <div className="mt-2 mb-4 footnote-small text-[#9499A1]">Automatic payment will be made with your defined credit card.</div>
                                                                </div>
                                                            </div>
                                                            <div className="flex flex-col w-[30%] mobile-w-100">
                                                                <div className="mt-3">
                                                                    <div className="flex justify-between text-sm text-slate-700">
                                                                        <span className="text-color">Days</span>
                                                                        <span className="text-color">16 of 30 Days</span>
                                                                    </div>
                                                                    <div className="flex flex-col justify-center mt-2.5 w-full bg-gray-200 rounded-md">
                                                                        <div
                                                                            className="bg-[#9499A1] h-2 rounded-md"
                                                                            style={{ width: `${progressPercentage}%` }}
                                                                        ></div>
                                                                    </div>
                                                                    <div className="mt-4 text-xs text-color">14 days remaining until your plan requires update</div>
                                                                    <div className="flex justify-between mt-4">
                                                                        <button className="button-text-color button-gray px-3 py-2 font-button button-shadow" style={{ borderRadius: '6px' }}>Cancel Subscription</button>
                                                                        <button className="button-text-color bg-[#FFB2A4] px-3 py-2 font-button salmon-border-color button-shadow" style={{ borderRadius: '6px' }} onClick={openModalUpgradePlan}>Upgrade Plan</button>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>


                                                    <div className="space-y-4">
                                                        <div className="md:p-2">
                                                            <div className="font-p-small font-mobile font-black text-color col-1 mobile-w-100">Billing History</div>
                                                            <div className="w-100 mt-3 ml-2 mobile-w-100">
                                                                {/* Desktop version */}
                                                                <div className="overflow-x-auto overflow-y-auto h-[500px] md:overflow-x-hidden md:overflow-y-hidden md:h-auto desktop-state">
                                                                    <table className="w-full">
                                                                        <thead>
                                                                            <tr className="border-b border-gray-300">
                                                                                <th className="px-2 py-2 text-color" style={{ fontSize: '14px', fontWeight: '400' }}>DATE</th>
                                                                                <th className="px-2 py-2 text-color text-center" style={{ fontSize: '14px', fontWeight: '400' }}>DESCRIPTION</th>
                                                                                <th className="px-2 py-2 text-color text-center" style={{ fontSize: '14px', fontWeight: '400' }}>BILLING PROFILE</th>
                                                                                <th className="px-2 py-2 text-color text-center" style={{ fontSize: '14px', fontWeight: '400' }}>AMOUNT</th>
                                                                                <th className="px-2 py-2 text-color text-center" style={{ fontSize: '14px', fontWeight: '400' }}>STATUS</th>
                                                                                <th className="px-2 py-2 text-color flex justify-center" style={{ fontSize: '14px', fontWeight: '400' }}>INVOICE</th>
                                                                            </tr>
                                                                        </thead>
                                                                        <tbody>
                                                                            {currentItems.map((item, index) => (
                                                                                <tr key={index} className="border-b border-gray-200">
                                                                                    <td className="px-2 py-3">
                                                                                        <div className="flex flex-col">
                                                                                            <span className="text-color" style={{ fontSize: '14px', fontWeight: '600' }}>{item.date}</span>
                                                                                            <span className="text-[#9499A1]" style={{ fontSize: '12px', fontWeight: '400' }}>{item.time}</span>
                                                                                        </div>
                                                                                    </td>
                                                                                    <td className="px-2 py-3 text-color text-center" style={{ fontSize: '14px', fontWeight: '400' }}>{item.description}</td>
                                                                                    <td className="px-2 py-3 text-color text-center" style={{ fontSize: '14px', fontWeight: '400' }}>{item.billingProfile}</td>
                                                                                    <td className="px-2 py-3 text-color text-center" style={{ fontSize: '14px', fontWeight: '600' }}>{item.amount}</td>
                                                                                    <td className="px-3 py-3 flex justify-center items-center mt-[7px] button-text-color">
                                                                                        <div className={`flex justify-center items-center rounded-xl min-h-[21px] w-[80px] button-text-color ${getStatusStyle(item.status)}`} style={{ fontSize: '12px' }}>{item.status}</div>
                                                                                    </td>
                                                                                    <td className="px-3 py-3">
                                                                                        <div className="flex justify-center items-center button-gray button-text-color rounded max-w-[75px] min-h-[31px]" style={{ fontSize: '14px' }}>PDF</div>
                                                                                    </td>
                                                                                </tr>
                                                                            ))}
                                                                        </tbody>
                                                                    </table>
                                                                </div>

                                                                {/* Mobile version */}
                                                                <div className="block md:hidden py-4">
                                                                    {currentItems.map((item, index) => (
                                                                        <div
                                                                            key={index}
                                                                            className="payment-card p-4 rounded-lg mb-4 shadow-md cursor-pointer"
                                                                            onClick={() => handlePaymentClick(item)}
                                                                        >
                                                                            <div className="flex justify-between items-center">
                                                                                <span className="font-semibold text-color">{item.description}</span>
                                                                                <span className="text-color">{item.amount}</span>
                                                                            </div>
                                                                            <div className="text-sm text-gray-400 mt-2">{item.status} on {item.date}</div>
                                                                        </div>
                                                                    ))}
                                                                </div>

                                                                {/* Pagination Controls */}
                                                                <div className="flex justify-center mt-4 space-x-2">
                                                                    <button
                                                                        onClick={goToFirstPage}
                                                                        disabled={currentPage === 1}
                                                                        className={`px-2 py-1 rounded ${currentPage === 1 ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-[#2B3E50] text-white'}`}
                                                                    >
                                                                        «
                                                                    </button>
                                                                    <button
                                                                        onClick={goToPreviousPage}
                                                                        disabled={currentPage === 1}
                                                                        className={`px-2 py-1 rounded ${currentPage === 1 ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-[#2B3E50] text-white'}`}
                                                                    >
                                                                        ‹
                                                                    </button>
                                                                    <span className="px-2 py-1 bg-gray-200 text-gray-700 rounded">{currentPage} of {totalPages}</span>
                                                                    <button
                                                                        onClick={goToNextPage}
                                                                        disabled={currentPage === totalPages}
                                                                        className={`px-2 py-1 rounded ${currentPage === totalPages ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-[#2B3E50] text-white'}`}
                                                                    >
                                                                        ›
                                                                    </button>
                                                                    <button
                                                                        onClick={goToLastPage}
                                                                        disabled={currentPage === totalPages}
                                                                        className={`px-2 py-1 rounded ${currentPage === totalPages ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-[#2B3E50] text-white'}`}
                                                                    >
                                                                        »
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {activeTabs[location.id] === 'Integrations' && (
                                                <div>
                                                    {/* Search and Add New Integration header */}
                                                    <div className="w-full flex gap-4 items-center">
                                                        <div className="flex-grow flex items-center modal-input-bg rounded pl-2 p-2.5 border border-gray-300 md:w-auto w-full">
                                                            <svg width="17" height="17" className="shrink-0 aspect-[0.94]" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <circle cx="6.6001" cy="6.59998" r="6" stroke="var(--search-icon)" stroke-width="1.2" />
                                                                <path d="M11 11L15.2426 15.2426" stroke="var(--search-icon)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
                                                            </svg>
                                                            <input
                                                                type="text"
                                                                placeholder="Search Integrations..."
                                                                className="flex-grow w-full bg-gray-100 border-none outline-none font-p-small text-color pl-2 modal-input-bg"
                                                            />
                                                        </div>
                                                        <div className="flex-shrink-0">
                                                            <button
                                                                className="px-4 py-2.5 rounded-md salmon-border-color bg-[#FFB2A4] button-text-color button-shadow cursor-pointer font-button md:w-auto w-full"
                                                                onClick={openSelectIntegrationMatchModal}
                                                            >
                                                                Add New Location Integration
                                                            </button>
                                                        </div>
                                                    </div>

                                                    {/* Integration Type Tabs */}
                                                    <div className="flex border-b font-p-small mb-4 mt-4">
                                                        {[/*'CRM & POS Integrations', 'Phone System Integrations', */'Reservation System Integrations' /*, 'Web & Social Media Integrations'*/].map((tab) => (
                                                            <button
                                                                key={tab}
                                                                className={`p-2 ${activeIntegrationTab === tab ? 'border-b-2 border-[#2B3E50] text-color' : 'secondary-text'}`}
                                                                onClick={() => setActiveIntegrationTab(tab)}
                                                            >
                                                                {tab}
                                                            </button>
                                                        ))}
                                                    </div>

                                                    {/* Integration Tabs Content */}
                                                    {activeIntegrationTab === "Reservation System Integrations" ? (
                                                        <div className="flex flex-col px-4 mt-4 w-full max-md:pr-5 max-md:max-w-full">
                                                            {channelLocationsLocations.filter(cl => cl.venueId === location.id).length === 0 ? (
                                                                <div className="flex flex-col items-center self-stretch pt-4 pb-16 mt-5 text-xs bg-white rounded-lg shadow-[0px_2px_41px_rgba(0,0,0,0.04)] max-md:max-w-full">
                                                                    <svg width="70" height="70" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-20">
                                                                        <path d="M17 10H19C21 10 22 9 22 7V5C22 3 21 2 19 2H17C15 2 14 3 14 5V7C14 9 15 10 17 10Z" stroke="var(--text-color)" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                                                        <path d="M5 22H7C9 22 10 21 10 19V17C10 15 9 14 7 14H5C3 14 2 15 2 17V19C2 21 3 22 5 22Z" stroke="var(--text-color)" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                                                        <path d="M6 10C8.20914 10 10 8.20914 10 6C10 3.79086 8.20914 2 6 2C3.79086 2 2 3.79086 2 6C2 8.20914 3.79086 10 6 10Z" stroke="var(--text-color)" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                                                        <path d="M18 22C20.2091 22 22 20.2091 22 18C22 15.7909 20.2091 14 18 14C15.7909 14 14 15.7909 14 18C14 20.2091 15.7909 22 18 22Z" stroke="var(--text-color)" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                                                    </svg>
                                                                    <h3 className="mt-4 text-base font-bold tracking-wide leading-none text-center button-text-color">
                                                                        Connect your first integration
                                                                    </h3>
                                                                    <button
                                                                        onClick={openSelectIntegrationMatchModal}
                                                                        className="px-3.5 bg-[#FFB2A4] salmon-border-color button-shadow py-1.5 mt-8 max-w-full leading-5 text-center rounded-md button-text-color w-[150px] text-[#2b3e50]"
                                                                    >
                                                                        Add Integration
                                                                    </button>
                                                                </div>
                                                            ) : (
                                                                channelLocationsLocations.filter(cl => cl.venueId === location.id).map((channelLocation, index) => {
                                                                    console.log("Channel Location:", channelLocation, index);
                                                                    return (
                                                                        <div key={channelLocation.id} className="w-full">
                                                                            <div className="flex justify-between items-center p-4 rounded integration-bg shadow-lg">
                                                                                <div>
                                                                                    <h3 className="font-bold text-lg">
                                                                                        <span className="text-color">Group: {channelLocation?.channelVenueGroupName}</span>
                                                                                    </h3>
                                                                                    <h4 className="font-bold text-lg">
                                                                                        <span className="text-color">Venue: {channelLocation?.channelVenueName}</span>
                                                                                    </h4>
                                                                                    <p className="text-sm text-color">
                                                                                        App: {channelLocation?.channel?.name /*Array.isArray(apps) && apps.length > 0 ? apps.find((app: Apps) => app.id === integration.app)?.name ?? "Unknown" : "Unknown"*/}
                                                                                    </p>
                                                                                </div>

                                                                                <div className="flex gap-3">
                                                                                    {/*<button
                                                                                        onClick={() => openEditIntegrationLocationSettingsModal(channelLocation)}
                                                                                        className="px-4 py-2.5 rounded-md salmon-border-color bg-[#FFB2A4] button-text-color button-shadow cursor-pointer font-button md:w-auto w-full"
                                                                                    >
                                                                                        Settings
                                                                                    </button>
                                                                                    */}
                                                                                    <button
                                                                                        onClick={() => openDeleteIntegrationLocationModal(channelLocation)}
                                                                                        className="px-4 py-2.5 rounded-md cursor-pointer md:w-auto w-full button-text-color button-gray font-button button-shadow"
                                                                                    >
                                                                                        Delete
                                                                                    </button>
                                                                                </div>
                                                                            </div>
                                                                            {index < channels.length - 1 && (
                                                                                <hr className="my-4 border-gray-500" />
                                                                            )}
                                                                        </div>
                                                                    );
                                                                })
                                                            )}
                                                        </div>
                                                    ) : (
                                                        <div className="flex flex-col items-center self-stretch pt-4 pb-16 mt-5 text-xs rounded-lg shadow-[0px_2px_41px_rgba(0,0,0,0.04)] max-md:max-w-full integration-bg">

                                                            <svg width="70" height="70" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="object-contain mt-20 aspect-square max-md:mt-10">
                                                                <path d="M17 10H19C21 10 22 9 22 7V5C22 3 21 2 19 2H17C15 2 14 3 14 5V7C14 9 15 10 17 10Z" stroke="var(--text-color)" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                                                <path d="M5 22H7C9 22 10 21 10 19V17C10 15 9 14 7 14H5C3 14 2 15 2 17V19C2 21 3 22 5 22Z" stroke="var(--text-color)" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                                                <path d="M6 10C8.20914 10 10 8.20914 10 6C10 3.79086 8.20914 2 6 2C3.79086 2 2 3.79086 2 6C2 8.20914 3.79086 10 6 10Z" stroke="var(--text-color)" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                                                <path d="M18 22C20.2091 22 22 20.2091 22 18C22 15.7909 20.2091 14 18 14C15.7909 14 14 15.7909 14 18C14 20.2091 15.7909 22 18 22Z" stroke="var(--text-color)" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                                            </svg>
                                                            <h3 className="mt-4 mb-4 text-base font-bold tracking-wide leading-none text-center button-text-color text-color">
                                                                Connect your first integration
                                                            </h3>
                                                            <button
                                                                onClick={openAddIntegrationModal}
                                                                className="px-4 py-2.5 rounded-md salmon-border-color bg-[#FFB2A4] button-text-color button-shadow cursor-pointer font-button md:w-auto w-full"
                                                            >
                                                                Add Integration
                                                            </button>
                                                        </div>
                                                    )}

                                                </div>
                                            )}

                                            {/* Add Integration Modal */}
                                            {isAddIntegrationModalOpen && (
                                                <div className="fixed inset-0 bg-black bg-opacity-25 flex justify-center items-center">
                                                    <div className="dark-card p-6 rounded shadow-md w-full max-w-md">
                                                        <h2 className="text-xl font-bold mb-4 text-color">Add Integration</h2>
                                                        <input
                                                            type="text"
                                                            placeholder="Name"
                                                            value={newIntegration.name}
                                                            onChange={(e) => setNewIntegration({ ...newIntegration, name: e.target.value })}
                                                            className="w-full mb-2 p-2 border rounded text-color modal-input-bg"
                                                        />
                                                        <div className="flex justify-end gap-2">
                                                            <button onClick={closeAddIntegrationModal} className="px-4 py-2.5 rounded-md cursor-pointer md:w-auto w-full button-text-color button-gray font-button button-shadow">
                                                                Cancel
                                                            </button>

                                                            <button onClick={handleAddIntegration} className="px-4 py-2.5 rounded-md salmon-border-color bg-[#FFB2A4] button-text-color button-shadow cursor-pointer font-button md:w-auto w-full">
                                                                Add
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {isEditIntegrationModalOpen && (
                                                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                                                    <div className="dark-card p-6 rounded shadow-md w-full max-w-md">
                                                        <h2 className="text-xl font-bold mb-4 text-color">Edit Integration</h2>


                                                        {/* Name */}
                                                        <input
                                                            type="text"
                                                            value={selectedIntegration?.name || ''}
                                                            onChange={(e) =>
                                                                setSelectedIntegration((prev: any | null) =>
                                                                    prev ? { ...prev, name: e.target.value } : null
                                                                )
                                                            }
                                                            className="w-full mb-2 p-2 border rounded text-color modal-input-bg"
                                                        />

                                                        {/* Client ID */}
                                                        <input
                                                            type="text"
                                                            value={selectedIntegration?.settings?.clientId || ''}
                                                            onChange={(e) =>
                                                                setSelectedIntegration((prev: any) =>
                                                                    prev
                                                                        ? {
                                                                            ...prev,
                                                                            settings: {
                                                                                ...prev.settings ?? {},
                                                                                clientId: e.target.value,
                                                                            },
                                                                        }
                                                                        : null
                                                                )
                                                            }
                                                            className="w-full mb-2 p-2 border rounded text-color modal-input-bg"
                                                        />

                                                        {/* Client Secret */}
                                                        <input
                                                            type="text"
                                                            value={selectedIntegration?.settings?.clientSecret || ''}
                                                            onChange={(e) =>
                                                                setSelectedIntegration((prev: any) =>
                                                                    prev
                                                                        ? {
                                                                            ...prev,
                                                                            settings: {
                                                                                ...prev.settings ?? {},
                                                                                clientSecret: e.target.value,
                                                                            },
                                                                        }
                                                                        : null
                                                                )
                                                            }
                                                            className="w-full mb-4 p-2 border rounded text-color modal-input-bg"
                                                        />

                                                        <div className="flex justify-end gap-2">
                                                            <button
                                                                onClick={closeEditIntegrationModal}
                                                                className="px-4 py-2.5 rounded-md cursor-pointer md:w-auto w-full button-text-color button-gray font-button button-shadow"
                                                            >
                                                                Cancel
                                                            </button>
                                                            <button
                                                                onClick={handleEditIntegration}
                                                                className="px-4 py-2.5 rounded-md salmon-border-color bg-[#FFB2A4] button-text-color button-shadow cursor-pointer font-button md:w-auto w-full"
                                                            >
                                                                Save
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Delete Integration Modal */}
                                            {isDeleteIntegrationLocationModalOpen && (
                                                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                                                    <div className="dark-card p-6 rounded shadow-md w-full max-w-md">
                                                        <h2 className="text-xl font-bold mb-4 text-color">Delete Integration</h2>
                                                        <p className="mb-4 text-color">Type 'delete' to confirm deletion.</p>
                                                        <input

                                                            type="text"
                                                            value={deleteConfirmation}
                                                            onChange={(e) => setDeleteConfirmation(e.target.value)}
                                                            className="w-full mb-4 p-2 border rounded text-color modal-input-bg"
                                                        />
                                                        <div className="flex justify-end gap-2">
                                                            <button onClick={closeDeleteIntegrationModal} className="px-4 py-2.5 rounded-md cursor-pointer md:w-auto w-full button-text-color button-gray font-button button-shadow">
                                                                Cancel
                                                            </button>
                                                            <button
                                                                onClick={handleDeleteIntegrationLocation}
                                                                disabled={deleteConfirmation.toLowerCase() !== 'delete'}
                                                                className="px-4 py-2.5 bg-red-500 text-white rounded-md cursor-pointer md:w-auto w-full button-text-color font-button button-shadow disabled:opacity-50"
                                                            >
                                                                Delete
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {isSelectIntegrationMatchModalOpen && (
                                                <div className="fixed inset-0 bg-black bg-opacity-25 flex justify-center items-center">
                                                    <div className="dark-card p-6 rounded shadow-md w-full max-w-md">
                                                        <h2 className="text-xl font-bold mb-4 text-color">Select Integration Channel</h2>
                                                        <select
                                                            className="mb-4 w-full p-2 border rounded text-color modal-input-bg"
                                                            value={selectedIntegrationType}
                                                            onChange={(e) => setSelectedIntegrationType(e.target.value)}

                                                        >
                                                            {/*<option className="text-color" value="">-- Select a Type --</option>
                                                            <option className="text-color" value="CRM & POS Integrations">CRM &amp; POS Integrations</option>
                                                            <option className="text-color" value="Phone System Integrations">Phone System Integrations</option>*/}
                                                            <option className="text-color" value="Reservation System Integrations">Reservation System Integrations</option>
                                                            {/*<option className="text-color" value="Web & Social Media Integrations">Web &amp; Social Media Integrations</option>*/}
                                                        </select>



                                                        <select
                                                            className="mb-4 w-full p-2 border rounded text-color modal-input-bg"
                                                            value={selectedChannel}
                                                            onChange={(e) => setSelectedChannel(e.target.value)}
                                                        >
                                                            <option className="text-color" value="">-- Select a Channel --</option>
                                                            {channels.map((channel) => (
                                                                <option key={channel.id} className="text-color" value={channel.id}>
                                                                    {channel.name}
                                                                </option>
                                                            ))}
                                                        </select>

                                                        <div className="flex justify-end gap-2">
                                                            <button
                                                                onClick={closeSelectIntegrationMatchModal}
                                                                className="px-4 py-2.5 rounded-md cursor-pointer md:w-auto w-full button-text-color button-gray font-button button-shadow"
                                                            >
                                                                Cancel
                                                            </button>
                                                            <button
                                                                onClick={handleSelectIntegrationMatch}
                                                                className="px-4 py-2.5 rounded-md salmon-border-color bg-[#FFB2A4] button-text-color button-shadow cursor-pointer font-button md:w-auto w-full"
                                                            >
                                                                Proceed
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Add Integration Modal */}


                                            {isAddIntegrationLocationMatchModalOpen && (
                                                <div className="fixed inset-0 bg-black bg-opacity-25 flex justify-center items-center">
                                                    <div className="dark-card p-6 rounded shadow-md w-full max-w-md">

                                                        <h2 className="text-xl font-bold mb-4 text-color">Select {channels.find((channel) => channel.id === selectedChannel)?.name} Location</h2>

                                                        <select
                                                            className="mb-4 w-full p-2 border rounded text-color modal-input-bg"
                                                            value={selectedChannelLocation}
                                                            onChange={(e) => setSelectedLocationChannel(e.target.value)}
                                                        >
                                                            <option className="text-color" value="">-- Select a Location --</option>
                                                            {channelLocations.map((location) => (
                                                                <option key={location.channelVenue} className="text-color" value={location.channelVenue}>
                                                                    {location?.channelGroupName} {location.channelVenueName}
                                                                </option>
                                                            ))}
                                                        </select>

                                                        <div className="flex justify-end gap-2">
                                                            <button onClick={closeAddLocationMatchModal} className="px-4 py-2.5 rounded-md cursor-pointer md:w-auto w-full button-text-color button-gray font-button button-shadow">
                                                                Cancel
                                                            </button>

                                                            <button onClick={() => handleAddIntegrationLocationMatch(location.id)} className="px-4 py-2.5 rounded-md salmon-border-color bg-[#FFB2A4] button-text-color button-shadow cursor-pointer font-button md:w-auto w-full">
                                                                Add
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {activeTabs[location.id] === 'Policies' && location && (
                                                <div className="p-4">
                                                    <div className="flex flex-col md:flex-row justify-between md:items-center mb-4">
                                                        <h2 className="text-xl font-bold text-color">Policies for {location.name}</h2>
                                                        <button
                                                            onClick={() => {
                                                                if (isEditingPolicies) {
                                                                    setPolicies((prevPolicies) => {
                                                                        const updatedPolicies = {
                                                                            ...prevPolicies,
                                                                            [location.id]: { ...policies[location.id] },
                                                                        };
                                                                        handleEditPolicies(location.id, policies[location.id])
                                                                        return updatedPolicies;
                                                                    });
                                                                }
                                                                setIsEditingPolicies(!isEditingPolicies);
                                                            }}
                                                            className="px-4 py-2 bg-[#FFB2A4] rounded-md button-text-color font-button salmon-border-color button-shadow"
                                                        >
                                                            {isEditingPolicies ? 'Save Changes' : 'Edit Policies'}
                                                        </button>
                                                    </div>

                                                    {/* Two-Column Grid for Policies */}
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                        {/* Greeting Section */}
                                                        <div className="border rounded-lg p-4">
                                                            <h3 className="font-semibold mb-4 text-color text-xl">Greeting</h3>
                                                            {isEditingPolicies ? (
                                                                <>
                                                                    <label className="block mb-2 text-color">Greeting Start</label>
                                                                    <input
                                                                        type="text"
                                                                        className="w-full p-2 mb-4 border rounded text-color input-custom-bg"
                                                                        value={policies[location.id]?.greeting_start || "Welcome to"}
                                                                        onChange={(e) =>
                                                                            setPolicies((prev) => ({
                                                                                ...prev,
                                                                                [location.id]: {
                                                                                    ...prev[location.id],
                                                                                    greeting_start: e.target.value,
                                                                                    greeting: `${policies[location.id]?.greeting_start || "Welcome to"} ${location.name}. ${policies[location.id]?.greeting_end || "How can we assist you today?"}`
                                                                                },
                                                                            }))
                                                                        }
                                                                    />
                                                                    <label className="block mb-2 text-color">Greeting End</label>
                                                                    <input
                                                                        type="text"
                                                                        className="w-full p-2 border rounded text-color input-custom-bg"
                                                                        value={policies[location.id]?.greeting_end || "How can we assist you today?"}
                                                                        onChange={(e) =>
                                                                            setPolicies((prev) => ({
                                                                                ...prev,
                                                                                [location.id]: {
                                                                                    ...prev[location.id],
                                                                                    greeting_end: e.target.value,
                                                                                    greeting: `${policies[location.id]?.greeting_start || "Welcome to"} ${location.name}. ${policies[location.id]?.greeting_end || "How can we assist you today?"}`
                                                                                },
                                                                            }))
                                                                        }
                                                                    />
                                                                </>
                                                            ) : (
                                                                <div className="text-color font-p-medium">
                                                                    {`${policies[location.id]?.greeting_start || "Welcome to"} ${location.name}. ${policies[location.id]?.greeting_end || "How can we assist you today?"}`}
                                                                </div>
                                                            )}
                                                            <h3 className="font-semibold mt-4 mb-4 text-color text-xl">Farewell</h3>
                                                            {isEditingPolicies ? (
                                                                <textarea
                                                                    className="w-full p-2 border rounded text-color input-custom-bg"
                                                                    value={policies[location.id]?.farewell || "We look forward to seeing you soon! Goodbye."}
                                                                    onChange={(e) =>
                                                                        setPolicies((prev) => ({
                                                                            ...prev,
                                                                            [location.id]: {
                                                                                ...prev[location.id],
                                                                                farewell: e.target.value,
                                                                            },
                                                                        }))
                                                                    }
                                                                    disabled={!isEditingPolicies}
                                                                />
                                                            ) : (
                                                                <div className="text-color font-p-medium">
                                                                    {`${policies[location.id]?.farewell || "We look forward to seeing you soon! Goodbye."}`}
                                                                </div>
                                                            )}
                                                        </div>

                                                        {/* Large Party Booking Policy */}
                                                        <div className="border rounded-lg p-4">
                                                            <h3 className="font-semibold mb-4 text-color text-xl">Booking Policies</h3>
                                                            <label className="block mb-2 text-color">Min Party Size</label>
                                                            <input
                                                                type="number"
                                                                className="w-full p-2 border rounded text-color input-custom-bg"
                                                                value={policies[location.id]?.booking_policies?.min_party_size || "1"}
                                                                onChange={(e) =>
                                                                    setPolicies((prev) => ({
                                                                        ...prev,
                                                                        [location.id]: {
                                                                            ...prev[location.id],
                                                                            booking_policies: {
                                                                                ...prev[location.id]?.booking_policies,
                                                                                min_party_size: parseInt(e.target.value, 10),
                                                                            },
                                                                        },
                                                                    }))
                                                                }
                                                                disabled={!isEditingPolicies}
                                                            />
                                                            <label className="block mt-4 mb-2 text-color">Large Party Min</label>
                                                            <input
                                                                type="number"
                                                                className="w-full p-2 border rounded text-color input-custom-bg"
                                                                value={policies[location.id]?.booking_policies?.large_party_min || "8"}
                                                                onChange={(e) =>
                                                                    setPolicies((prev) => ({
                                                                        ...prev,
                                                                        [location.id]: {
                                                                            ...prev[location.id],
                                                                            booking_policies: {
                                                                                ...prev[location.id]?.booking_policies,
                                                                                large_party_min: parseInt(e.target.value, 10),
                                                                            },
                                                                        },
                                                                    }))
                                                                }
                                                                disabled={!isEditingPolicies}
                                                            />
                                                            <label className="block mt-4 mb-2 text-color">Large Party Max</label>
                                                            <input
                                                                type="number"
                                                                className="w-full p-2 border rounded text-color input-custom-bg"
                                                                value={policies[location.id]?.booking_policies?.large_party_max || "12"}
                                                                onChange={(e) =>
                                                                    setPolicies((prev) => ({
                                                                        ...prev,
                                                                        [location.id]: {
                                                                            ...prev[location.id],
                                                                            booking_policies: {
                                                                                ...prev[location.id]?.booking_policies,
                                                                                large_party_max: parseInt(e.target.value, 10),
                                                                            },
                                                                        },
                                                                    }))
                                                                }
                                                                disabled={!isEditingPolicies}
                                                            />
                                                            <label className="block mt-4 mb-2 text-color">Reservation lead time</label>
                                                            <input
                                                                type="number"
                                                                className="w-full p-2 border rounded text-color input-custom-bg"
                                                                value={policies[location.id]?.booking_policies?.reservation_lead_time_in_days || "20"}
                                                                onChange={(e) =>
                                                                    setPolicies((prev) => ({
                                                                        ...prev,
                                                                        [location.id]: {
                                                                            ...prev[location.id],
                                                                            booking_policies: {
                                                                                ...prev[location.id]?.booking_policies,
                                                                                reservation_lead_time_in_days: parseInt(e.target.value, 10),
                                                                            },
                                                                        },
                                                                    }))
                                                                }
                                                                disabled={!isEditingPolicies}
                                                            />

                                                            <label className="block mt-4 mb-2 text-color">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={policies[location.id]?.booking_policies?.same_day_reservations}
                                                                    onChange={(e) =>
                                                                        setPolicies((prev) => ({
                                                                            ...prev,
                                                                            [location.id]: {
                                                                                ...prev[location.id],
                                                                                booking_policies: {
                                                                                    ...prev[location.id]?.booking_policies,
                                                                                    same_day_reservations: e.target.checked,
                                                                                },
                                                                            },
                                                                        }))
                                                                    }
                                                                    disabled={!isEditingPolicies}
                                                                />{" "}
                                                                Same day reservations?
                                                            </label>

                                                            <label className="block mt-4 mb-2 text-color">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={policies[location.id]?.booking_policies?.allow_waitlist}
                                                                    onChange={(e) =>
                                                                        setPolicies((prev) => ({
                                                                            ...prev,
                                                                            [location.id]: {
                                                                                ...prev[location.id],
                                                                                booking_policies: {
                                                                                    ...prev[location.id]?.booking_policies,
                                                                                    allow_waitlist: e.target.checked,
                                                                                },
                                                                            },
                                                                        }))
                                                                    }
                                                                    disabled={!isEditingPolicies}
                                                                />{" "}
                                                                Allow waitlist?
                                                            </label>

                                                            <label className="block mt-4 mb-2 text-color">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={policies[location.id]?.booking_policies?.reservation_requests}
                                                                    onChange={(e) =>
                                                                        setPolicies((prev) => ({
                                                                            ...prev,
                                                                            [location.id]: {
                                                                                ...prev[location.id],
                                                                                booking_policies: {
                                                                                    ...prev[location.id]?.booking_policies,
                                                                                    reservation_requests: e.target.checked,
                                                                                },
                                                                            },
                                                                        }))
                                                                    }
                                                                    disabled={!isEditingPolicies}
                                                                />{" "}
                                                                Reservation Requests?
                                                            </label>

                                                        </div>

                                                        {/* Cancellation Policy */}
                                                        <div className="border rounded-lg p-4">
                                                            <h3 className="font-semibold mb-4 text-color text-xl">Cancellation Policies</h3>
                                                            {/*<label className="block mb-2 text-color">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={policies[location.id]?.cancellation_policy?.charge_fee || false}
                                                                    onChange={(e) =>
                                                                        setPolicies((prev) => ({
                                                                            ...prev,
                                                                            [location.id]: {
                                                                                ...prev[location.id],
                                                                                cancellation_policy: {
                                                                                    ...prev[location.id]?.cancellation_policy,
                                                                                    charge_fee: e.target.checked,
                                                                                },
                                                                            },
                                                                        }))
                                                                    }
                                                                    disabled={!isEditingPolicies}
                                                                />{" "}
                                                                Do you charge a cancellation fee?
                                                            </label>
                                                            {policies[location.id]?.cancellation_policy?.charge_fee && (
                                                            */}
                                                            <>
                                                                <label className="block mt-4 mb-2 text-color">Cancellation Fee Cost</label>
                                                                <input
                                                                    type="number"
                                                                    className="w-full p-2 border rounded text-color input-custom-bg"
                                                                    value={policies[location.id]?.cancellation_policy?.late_cancellation_fee || 20.00}
                                                                    onChange={(e) =>
                                                                        setPolicies((prev) => ({
                                                                            ...prev,
                                                                            [location.id]: {
                                                                                ...prev[location.id],
                                                                                cancellation_policy: {
                                                                                    ...prev[location.id]?.cancellation_policy,
                                                                                    late_cancellation_fee: parseFloat(e.target.value),
                                                                                },
                                                                            },
                                                                        }))
                                                                    }
                                                                    disabled={!isEditingPolicies}
                                                                />
                                                                <label className="block mt-4 mb-2 text-color">Hours Before Cutoff</label>
                                                                <input
                                                                    type="number"
                                                                    className="w-full p-2 border rounded text-color input-custom-bg"
                                                                    value={policies[location.id]?.cancellation_policy?.cancellation_cutoff_in_hours || 24}
                                                                    onChange={(e) =>
                                                                        setPolicies((prev) => ({
                                                                            ...prev,
                                                                            [location.id]: {
                                                                                ...prev[location.id],
                                                                                cancellation_policy: {
                                                                                    ...prev[location.id]?.cancellation_policy,
                                                                                    cancellation_cutoff_in_hours: parseInt(e.target.value, 10),
                                                                                },
                                                                            },
                                                                        }))
                                                                    }
                                                                    disabled={!isEditingPolicies}
                                                                />
                                                                <label className="block mt-4 mb-2 text-color">
                                                                    <input
                                                                        type="checkbox"
                                                                        checked={policies[location.id]?.cancellation_policy?.require_credit_card}
                                                                        onChange={(e) =>
                                                                            setPolicies((prev) => ({
                                                                                ...prev,
                                                                                [location.id]: {
                                                                                    ...prev[location.id],
                                                                                    cancellation_policy: {
                                                                                        ...prev[location.id]?.cancellation_policy,
                                                                                        require_credit_card: e.target.checked,
                                                                                    },
                                                                                },
                                                                            }))
                                                                        }
                                                                        disabled={!isEditingPolicies}
                                                                    />{" "}
                                                                    Require credit card?
                                                                </label>
                                                                <label className="block mb-2 text-color">Credit card details</label>
                                                                <input
                                                                    type="text"
                                                                    className="w-full p-2 border rounded text-color input-custom-bg"
                                                                    value={policies[location.id]?.cancellation_policy?.credit_card_details || "A valid credit card is required to hold the reservation."}
                                                                    onChange={(e) =>
                                                                        setPolicies((prev) => ({
                                                                            ...prev,
                                                                            [location.id]: {
                                                                                ...prev[location.id],
                                                                                cancellation_policy: {
                                                                                    ...prev[location.id]?.cancellation_policy,
                                                                                    credit_card_details: e.target.value,
                                                                                },
                                                                            },
                                                                        }))
                                                                    }
                                                                />

                                                            </>
                                                            {/*} )}**/}
                                                        </div>

                                                        {/* Pet Policy */}
                                                        <div className="border rounded-lg p-4">
                                                            <h3 className="font-semibold mb-4 text-color text-xl">Pet Policy</h3>

                                                            <label className="block mt-4 mb-2 text-color">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={policies[location.id]?.pet_policy?.allowed}
                                                                    onChange={(e) =>
                                                                        setPolicies((prev) => ({
                                                                            ...prev,
                                                                            [location.id]: {
                                                                                ...prev[location.id],
                                                                                pet_policy: {
                                                                                    ...prev[location.id]?.pet_policy,
                                                                                    allowed: e.target.checked,
                                                                                },
                                                                            },
                                                                        }))
                                                                    }
                                                                    disabled={!isEditingPolicies}
                                                                />{" "}
                                                                Allowed?
                                                            </label>

                                                            <textarea
                                                                className="w-full mt-4 p-2 border rounded text-color input-custom-bg"
                                                                value={policies[location.id]?.pet_policy?.details || "We only allow service animals as per regulations."}
                                                                onChange={(e) =>
                                                                    setPolicies((prev) => ({
                                                                        ...prev,
                                                                        [location.id]: {
                                                                            ...prev[location.id],
                                                                            pet_policy: {
                                                                                ...prev[location.id]?.pet_policy,
                                                                                details: e.target.value,
                                                                            },
                                                                        },
                                                                    }))
                                                                }
                                                                disabled={!isEditingPolicies}
                                                            />


                                                            <h3 className="font-semibold mt-4 mb-4 text-color text-xl">Text confirmation</h3>

                                                            <label className="block  mb-2 text-color">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={policies[location.id]?.offer_text_confirmation}
                                                                    onChange={(e) =>
                                                                        setPolicies((prev) => ({
                                                                            ...prev,
                                                                            [location.id]: {
                                                                                ...prev[location.id],
                                                                                offer_text_confirmation: e.target.checked
                                                                            },
                                                                        }))
                                                                    }
                                                                    disabled={!isEditingPolicies}
                                                                />{" "}
                                                                Offer text confirmation?
                                                            </label>

                                                        </div>

                                                        {/* Corkage Fee */}
                                                        <div className="border rounded-lg p-4">
                                                            <h3 className="font-semibold mb-4 text-color text-xl">Corkage Fee</h3>
                                                            <label className="block mt-4 mb-2 text-color">Amount</label>
                                                            <input
                                                                type="number"
                                                                className="w-full p-2 border rounded text-color input-custom-bg"
                                                                value={policies[location.id]?.corkage_fee?.amount || 25.00}
                                                                onChange={(e) =>
                                                                    setPolicies((prev) => ({
                                                                        ...prev,
                                                                        [location.id]: {
                                                                            ...prev[location.id],
                                                                            corkage_fee: {
                                                                                ...prev[location.id]?.corkage_fee,
                                                                                amount: parseInt(e.target.value, 10),
                                                                            },
                                                                        },
                                                                    }))
                                                                }
                                                                disabled={!isEditingPolicies}
                                                            />

                                                            <textarea
                                                                className="w-full mt-4 p-2 border rounded text-color input-custom-bg"
                                                                value={policies[location.id]?.corkage_fee?.details || "A corkage fee of $25 applies per bottle."}
                                                                onChange={(e) =>
                                                                    setPolicies((prev) => ({
                                                                        ...prev,
                                                                        [location.id]: {
                                                                            ...prev[location.id],
                                                                            corkage_fee: {
                                                                                ...prev[location.id]?.corkage_fee,
                                                                                details: e.target.value,
                                                                            },
                                                                        },
                                                                    }))
                                                                }
                                                                disabled={!isEditingPolicies}
                                                            />
                                                        </div>

                                                        {/* Dress Code */}
                                                        <div className="border rounded-lg p-4">
                                                            <h3 className="font-semibold mb-4 text-color text-xl">Dress Code</h3>
                                                            <textarea
                                                                className="w-full p-2 border rounded text-color input-custom-bg"
                                                                value={policies[location.id]?.dress_code || "Smart casual attire is required. No beachwear or flip-flops."}
                                                                onChange={(e) =>
                                                                    setPolicies((prev) => ({
                                                                        ...prev,
                                                                        [location.id]: {
                                                                            ...prev[location.id],
                                                                            dress_code: e.target.value,
                                                                        },
                                                                    }))
                                                                }
                                                                disabled={!isEditingPolicies}
                                                            />
                                                        </div>

                                                        {/* Dietary Accommodations */}
                                                        <div className="border rounded-lg p-4">
                                                            <h3 className="font-semibold mb-4 text-color text-xl">Outside dessert policy</h3>

                                                            <label className="block mt-4 mb-2 text-color">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={policies[location.id]?.outside_dessert_policy?.allowed}
                                                                    onChange={(e) =>
                                                                        setPolicies((prev) => ({
                                                                            ...prev,
                                                                            [location.id]: {
                                                                                ...prev[location.id],
                                                                                outside_dessert_policy: {
                                                                                    ...prev[location.id]?.outside_dessert_policy,
                                                                                    allowed: e.target.checked,
                                                                                },
                                                                            },
                                                                        }))
                                                                    }
                                                                    disabled={!isEditingPolicies}
                                                                />{" "}
                                                                Allowed?
                                                            </label>

                                                            <textarea
                                                                className="w-full p-2 border rounded text-color input-custom-bg"
                                                                value={policies[location.id]?.outside_dessert_policy?.details || "We do not allow outside desserts in our restaurant. However, we offer a variety of in-house dessert options."}
                                                                onChange={(e) =>
                                                                    setPolicies((prev) => ({
                                                                        ...prev,
                                                                        [location.id]: {
                                                                            ...prev[location.id],
                                                                            outside_dessert_policy: {
                                                                                ...prev[location.id]?.outside_dessert_policy,
                                                                                details: e.target.value,
                                                                            },
                                                                        },
                                                                    }))
                                                                }
                                                                disabled={!isEditingPolicies}
                                                            />
                                                        </div>

                                                        {/* Promotions */}
                                                        <div className="border rounded-lg p-4">
                                                            <h3 className="font-semibold mb-4 text-color text-xl">Parking instructions</h3>
                                                            <textarea
                                                                className="w-full p-2 border rounded text-color input-custom-bg"
                                                                value={policies[location.id]?.parking_instructions?.details || "We offer valet parking in front of the restaurant for $15. There is also a nearby parking garage on 3rd Street."}
                                                                onChange={(e) =>
                                                                    setPolicies((prev) => ({
                                                                        ...prev,
                                                                        [location.id]: {
                                                                            ...prev[location.id],
                                                                            parking_instructions: {
                                                                                ...prev[location.id]?.parking_instructions,
                                                                                details: e.target.value,
                                                                            },
                                                                        },
                                                                    }))
                                                                }
                                                                disabled={!isEditingPolicies}
                                                            />
                                                        </div>

                                                        {/* Seating Time Limit */}
                                                        <div className="border rounded-lg p-4">
                                                            <h3 className="font-semibold mb-4 text-color text-xl">Custom policies</h3>
                                                            {/*<label className="block mt-4 mb-2 text-color">Reservation confirmation</label>*/}


                                                            <textarea
                                                                className="w-full h-[200px] p-2 border rounded text-color input-custom-bg"
                                                                value={policies[location.id]?.custom_policies?.details || ""}
                                                                onChange={(e) =>
                                                                    setPolicies((prev) => ({
                                                                        ...prev,
                                                                        [location.id]: {
                                                                            ...prev[location.id],
                                                                            custom_policies: {
                                                                                ...prev[location.id]?.custom_policies,
                                                                                details: e.target.value,
                                                                            },
                                                                        },
                                                                    }))
                                                                }
                                                                disabled={!isEditingPolicies}
                                                            />
                                                        </div>

                                                        {/* Kid-Friendly Policy */}
                                                        <div className="border rounded-lg p-4">
                                                            <h3 className="font-semibold mb-4 text-color text-xl">Kid-Friendly Policy</h3>
                                                            <label className="block mt-4 mb-2 text-color">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={policies[location.id]?.kid_friendly?.high_chairs_available}
                                                                    onChange={(e) =>
                                                                        setPolicies((prev) => ({
                                                                            ...prev,
                                                                            [location.id]: {
                                                                                ...prev[location.id],
                                                                                kid_friendly: {
                                                                                    ...prev[location.id]?.kid_friendly,
                                                                                    high_chairs_available: e.target.checked,
                                                                                },
                                                                            },
                                                                        }))
                                                                    }
                                                                    disabled={!isEditingPolicies}
                                                                />{" "}
                                                                High chairs available
                                                            </label>


                                                            <label className="block mt-4 mb-2 text-color">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={policies[location.id]?.kid_friendly?.kids_menu}
                                                                    onChange={(e) =>
                                                                        setPolicies((prev) => ({
                                                                            ...prev,
                                                                            [location.id]: {
                                                                                ...prev[location.id],
                                                                                kid_friendly: {
                                                                                    ...prev[location.id]?.kid_friendly,
                                                                                    kids_menu: e.target.checked,
                                                                                },
                                                                            },
                                                                        }))
                                                                    }
                                                                    disabled={!isEditingPolicies}
                                                                />{" "}
                                                                Kids menu?
                                                            </label>

                                                            <label className="block mt-4 mb-2 text-color">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={policies[location.id]?.kid_friendly?.stroller_friendly}
                                                                    onChange={(e) =>
                                                                        setPolicies((prev) => ({
                                                                            ...prev,
                                                                            [location.id]: {
                                                                                ...prev[location.id],
                                                                                kid_friendly: {
                                                                                    ...prev[location.id]?.kid_friendly,
                                                                                    stroller_friendly: e.target.checked,
                                                                                },
                                                                            },
                                                                        }))
                                                                    }
                                                                    disabled={!isEditingPolicies}
                                                                />{" "}
                                                                Stroller friendly?
                                                            </label>

                                                            <textarea
                                                                className="w-full p-2 border rounded text-color input-custom-bg"
                                                                value={policies[location.id]?.kid_friendly?.details || "We welcome guests of all ages but we do not offer any special accommodations for children."}
                                                                onChange={(e) =>
                                                                    setPolicies((prev) => ({
                                                                        ...prev,
                                                                        [location.id]: {
                                                                            ...prev[location.id],
                                                                            kid_friendly: {
                                                                                ...prev[location.id]?.kid_friendly,
                                                                                details: e.target.value,
                                                                            },
                                                                        },
                                                                    }))
                                                                }
                                                                disabled={!isEditingPolicies}
                                                            />
                                                        </div>


                                                    </div>

                                                    {/* Dining Section */}
                                                    <div className="border rounded-lg p-4 col-span-2 mt-4">
                                                        <h3 className="font-semibold mb-4 text-color text-xl">Dining Sections</h3>
                                                        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                                                            {[...(policies[location.id]?.dining_sections || [])].map((section, index) => {
                                                                console.log({ section, index });
                                                                return (
                                                                    <div key={index} className="border rounded-lg p-4 relative">
                                                                        <input
                                                                            type="text"
                                                                            className={`w-full p-2 mb-2 border rounded text-color font-semibold input-custom-bg`}
                                                                            value={section.name}
                                                                            onChange={(e) =>
                                                                                setPolicies((prev) => {
                                                                                    const slug = e.target.value
                                                                                        .toLowerCase()
                                                                                        .replace(/\s+/g, '_') // Replace spaces with hyphens
                                                                                        .replace(/[^\w\-]+/g, '') // Remove all non-word chars
                                                                                        .replace(/\-\-+/g, '_') // Replace multiple hyphens with a single hyphen
                                                                                        .trim(); // Trim hyphens from start and end
                                                                                    console.log({ prev, name: e.target.value, slug })

                                                                                    return ({
                                                                                        ...prev,
                                                                                        [location.id]: {
                                                                                            ...prev[location.id],
                                                                                            dining_sections: prev[location.id]?.dining_sections?.map((s, i) =>
                                                                                                i === index ? { ...s, name: e.target.value, slug } : s
                                                                                            )
                                                                                        }
                                                                                    })
                                                                                })
                                                                            }
                                                                        />
                                                                        <textarea
                                                                            className={`w-full p-2 border rounded text-color input-custom-bg`}
                                                                            value={section.details || ""}
                                                                            onChange={(e) =>
                                                                                setPolicies((prev) => ({
                                                                                    ...prev,
                                                                                    [location.id]: {
                                                                                        ...prev[location.id],
                                                                                        dining_sections: prev[location.id]?.dining_sections?.map((s, i) =>
                                                                                            i === index ? { ...s, details: e.target.value } : s
                                                                                        ),

                                                                                    },
                                                                                }))
                                                                            }
                                                                        />
                                                                        {isEditingPolicies && (
                                                                            <button
                                                                                onClick={() =>
                                                                                    setPolicies((prev) => ({
                                                                                        ...prev,
                                                                                        [location.id]: {
                                                                                            ...prev[location.id],
                                                                                            dining_sections: prev[location.id]?.dining_sections?.filter((_, i) => i !== index),
                                                                                        },
                                                                                    }))
                                                                                }
                                                                                className="absolute top-2 right-2"
                                                                            >
                                                                                <img
                                                                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                                    alt="Delete Section"
                                                                                    className="w-5 h-5"
                                                                                />
                                                                            </button>
                                                                        )}
                                                                    </div>
                                                                )
                                                            })}
                                                        </div>
                                                        {isEditingPolicies && (
                                                            <button
                                                                onClick={() =>
                                                                    setPolicies((prev) => ({
                                                                        ...prev,
                                                                        [location.id]: {
                                                                            ...prev[location.id],
                                                                            dining_sections: [
                                                                                ...(prev[location.id]?.dining_sections || []),
                                                                                { name: "New Section", details: "", slug: "new-section" },
                                                                            ],
                                                                        },
                                                                    }))
                                                                }
                                                                className="mt-4 px-4 py-2 bg-[#FFB2A4] rounded-md button-text-color font-button salmon-border-color button-shadow"
                                                            >
                                                                Add Dining Section
                                                            </button>
                                                        )}

                                                        <label className="block mt-4 mb-2 text-color">Additional details</label>

                                                        <textarea
                                                            className="w-full p-2 border rounded text-color input-custom-bg"
                                                            value={policies[location.id]?.facility_description?.additional_details || "Our facility is fully wheelchair accessible and offers Wi-Fi throughout the premises. we have firedancers on weekends and djs every night."}
                                                            onChange={(e) =>
                                                                setPolicies((prev) => ({
                                                                    ...prev,
                                                                    [location.id]: {
                                                                        ...prev[location.id],
                                                                        facility_description: {
                                                                            ...prev[location.id]?.facility_description,
                                                                            additional_details: e.target.value,
                                                                        },
                                                                    },
                                                                }))
                                                            }
                                                            disabled={!isEditingPolicies}
                                                        />

                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>


                        {/* Integrations Section */}
                        <div id="integrations-section" className="p-4 cardColor rounded-md shadow-2xl mt-4">
                            <div className="text-color mb-3 text-[19px] fw-bold leading-4 max-md:max-w-full">
                                Integrations
                            </div>

                            <div className="w-full flex gap-4 items-center mb-4 flex-col md:flex-row ">
                                <div className="flex-grow flex items-center modal-input-bg rounded pl-2 p-2.5 border border-gray-300 md:w-auto w-full">
                                    <svg width="17" height="17" className="shrink-0 aspect-[0.94]" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <circle cx="6.6001" cy="6.59998" r="6" stroke="var(--search-icon)" stroke-width="1.2" />
                                        <path d="M11 11L15.2426 15.2426" stroke="var(--search-icon)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                    <input
                                        type="text"
                                        placeholder="Search Integrations..."
                                        value={searchIntegrationsQuery} // Bind input value to searchQuery
                                        onChange={(e) => setIntegrationsSearchQuery(e.target.value)} // Update searchQuery on input change
                                        className="flex-grow w-full bg-gray-100 border-none outline-none font-p-small text-black pl-2 modal-input-bg"
                                    />
                                </div>
                                <button
                                    onClick={openSelectIntegrationTypeModal}
                                    className="button-text-color bg-[#FFB2A4] px-3 py-2 font-button salmon-border-color button-shadow rounded-md"
                                >
                                    Add New Integration
                                </button>
                            </div>
                            {/* Integration Type Tabs */}
                            <div className="flex border-b font-p-small mb-4 mt-4">
                                {[/*'CRM & POS Integrations', 'Phone System Integrations',*/ 'Reservation System Integrations'/*, 'Web & Social Media Integrations'*/].map((tab) => (
                                    <button
                                        key={tab}
                                        className={`p-2 ${activeIntegrationTab === tab ? 'border-b-2 border-[#2B3E50] text-color' : 'secondary-text'}`}
                                        onClick={() => setActiveIntegrationTab(tab)}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>



                            {filteredIntegrations.map((integration: any, index: number) => (
                                <div key={integration.id} className="border-b">
                                    <div
                                        className={`w-100 px-3 flex gap-5 py-6 text-sm font-bold leading-5 text-slate-700 max-md:flex-wrap cursor-pointer "hover-bg"`}
                                        onClick={() => handleDropdownClickIntegrations(index)}
                                    >
                                        <div className="flex flex-col w-100">
                                            <div className="flex w-100 justify-between gap-3">
                                                <div className="flex gap-2">
                                                    <div className="flex flex-col">
                                                        <span className="text-color font-p-medium">
                                                            {(integration.name || "")}{" "}•{" "}
                                                            <span className="secondary-text font-p-small text-color">
                                                                {(integration.app || "")}
                                                            </span>
                                                        </span>
                                                        <span className="secondary-text font-p-small mt-1 text-color">
                                                            {integration?.address}
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="flex gap-3 items-center">
                                                    {expandedIntegrations[index] === true ? (
                                                        <>
                                                            <div ref={kebabMenuRef} className="relative">
                                                                <button
                                                                    onClick={(e) => toggleKebabMenu(integration.id, e)}
                                                                    className="p-1"
                                                                >
                                                                    <img
                                                                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/3e89a78bb690fa523eabf48cfc9cb9a01429c7818b176eb2da7ac42efb267f64?placeholderIfAbsent=true&apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                        alt="Menu"
                                                                        className="w-[40px] h-[40px] md:w-5 md:h-5 cursor-pointer"
                                                                    />
                                                                </button>

                                                                {openKebabMenuId === integration.id && (
                                                                    <div className="absolute right-0 top-8 dark-card shadow-lg rounded-lg z-50 py-2 min-w-[175px]">
                                                                        <button
                                                                            className="w-full px-4 py-2 text-left text-color text-sm"
                                                                            onClick={(e) => {
                                                                                e.stopPropagation(); // Prevent event bubbling
                                                                                openEditIntegrationModal(integration as any); // Cast location to Venue type
                                                                                setOpenKebabMenuId(null); // Close the kebab menu
                                                                            }}
                                                                        >
                                                                            Edit
                                                                        </button>
                                                                        <button
                                                                            onClick={() => {
                                                                                handleDeleteIntegrationClick(integration)
                                                                            }}
                                                                            className="w-full px-4 py-2 text-left text-red-600 hover:text-red-800"
                                                                        >
                                                                            Delete Integration
                                                                        </button>
                                                                    </div>
                                                                )}
                                                            </div>
                                                            <img
                                                                loading="lazy"
                                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                className="shrink-0 w-3 aspect-[0.93] w-[17px]"
                                                                alt="DropUp"
                                                            />
                                                        </>
                                                    ) : (
                                                        <img
                                                            loading="lazy"
                                                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                            className="shrink-0 my-auto aspect-square w-[17px]"
                                                            alt="Dropdown"
                                                        />
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Expanded content section */}

                                </div>
                            ))}

                        </div>



                        {/* Concepts Section */}
                        <div id="concepts-section" className="p-4 cardColor rounded-md shadow-2xl mt-4">
                            <div className="flex justify-between mb-4">
                                <div className="text-color mb-3 text-[19px] fw-bold leading-4 max-md:max-w-full">Concepts</div>

                                <button
                                    onClick={() => setIsAddConceptModalOpen(true)}
                                    className="button-text-color bg-[#FFB2A4] px-3 py-2 font-button salmon-border-color button-shadow rounded-md"
                                >
                                    Add New Concept
                                </button>
                            </div>

                            {concepts.map((concept, index) => (
                                <div key={index} className="border-b">
                                    <div
                                        className={`w-100 px-3 flex gap-5 py-6 text-sm font-bold leading-5 text-slate-700 max-md:flex-wrap cursor-pointer ${expandedConcept === index ? 'hover-active' : 'hover-bg'
                                            }`}
                                        onClick={() => handleDropdownClick(index)}
                                    >
                                        <div className="flex flex-col w-100">
                                            <div className="flex w-[99%] justify-between gap-3">
                                                <span className="text-color text-[16px]">{getCleanBusinessName(concept.name)}</span>
                                                <div className="flex gap-3 items-center">
                                                    {expandedConcept === index ? (
                                                        <>
                                                            {/* Kebab Menu for Edit/Delete */}
                                                            <div ref={kebabMenuRef} className="relative">
                                                                <button
                                                                    onClick={(e) => toggleKebabMenu(concept.name, e)}
                                                                    className="p-1"
                                                                >
                                                                    <img
                                                                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/3e89a78bb690fa523eabf48cfc9cb9a01429c7818b176eb2da7ac42efb267f64?placeholderIfAbsent=true&apiKey=30d4beefa4e34f04b1c767f4598e057f"
                                                                        alt="Menu"
                                                                        className="w-5 h-5 cursor-pointer"
                                                                    />
                                                                </button>

                                                                {openKebabMenuId === concept.name && (
                                                                    <div className="absolute right-0 top-8 dark-card shadow-lg rounded-lg z-50 py-2 min-w-[175px]">
                                                                        <button
                                                                            className="w-full px-4 py-2 text-left text-color  text-sm"
                                                                            onClick={(e) => {
                                                                                e.stopPropagation(); // Prevent event bubbling
                                                                                openEditConceptModal(index); // Open edit modal for concept
                                                                                setOpenKebabMenuId(null); // Close the kebab menu
                                                                            }}
                                                                        >
                                                                            Edit
                                                                        </button>
                                                                        <button
                                                                            onClick={(e) => {
                                                                                e.stopPropagation(); // Prevent event bubbling
                                                                                handleDeleteConcept(concept.name); // Handle delete concept
                                                                                setOpenKebabMenuId(null); // Close the kebab menu
                                                                            }}
                                                                            className="w-full px-4 py-2 text-left text-red-600 hover:text-red-800"
                                                                        >
                                                                            Delete Concept
                                                                        </button>
                                                                    </div>
                                                                )}
                                                            </div>

                                                            <img
                                                                loading="lazy"
                                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                className="shrink-0 w-3 aspect-[0.93] w-[17px]"
                                                                alt="DropUp"
                                                            />
                                                        </>
                                                    ) : (
                                                        <img
                                                            loading="lazy"
                                                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                            className="shrink-0 my-auto aspect-square w-[17px]"
                                                            alt="Dropdown"
                                                            onClick={() => handleDropdownClick(index)}
                                                        />
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {expandedConcept === index && (
                                        <div className="px-4 pb-4 mt-4 w-full text-xs font-bold leading-4 text-slate-700 max-md:max-w-full">
                                            {/* Existing dropdown content */}
                                            <div className="text-[16px] text-color font-bold">Brand Information</div>
                                            <div className="secondary-text font-thin mt-2.5 w-full text-[16px] leading-6 text-neutral-500 max-md:max-w-full">
                                                {concept.information}
                                            </div>
                                            <div className="flex gap-2.5 mt-3.5 text-xs leading-4 max-md:flex-wrap">
                                                <div className="text-[16px] text-color font-bold">Primary Language :</div>
                                                <div className="secondary-text text-[16px] font-thin max-md:max-w-full">
                                                    {concept.language || 'English'}
                                                </div>
                                            </div>

                                            <div className="flex gap-2.5 mt-3.5 text-xs leading-4 max-md:flex-wrap">
                                                <div className="text-[16px] text-color font-bold">Default Greeting :</div>
                                                <div className="text-color text-[16px] font-thin max-md:max-w-full">{concept.greeting}</div>
                                            </div>
                                            <div className="flex gap-5 pr-20 mt-6 items-center">
                                                <div className="flex gap-3 justify-between text-xs tracking-wide leading-4 text-center items-center whitespace-nowrap text-slate-700">
                                                    <div className="flex gap-3 items-end pb-2">
                                                        {concept.social && concept.social.instagram && concept.social.instagram.length > 0 && (
                                                            <div
                                                                className="cursor-pointer"
                                                                onClick={() => handleSocialMediaClick('instagram', concept.social.instagram)}
                                                            >
                                                                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 213 212" fill="none">
                                                                    <path d="M130.195 104.79C130.195 104.79 130.195 104.71 130.195 104.67C130.175 104.32 130.155 103.98 130.125 103.64C130.105 103.48 130.095 103.32 130.075 103.16C130.055 102.95 130.025 102.74 129.995 102.54C129.955 102.24 129.905 101.95 129.855 101.66C129.845 101.6 129.835 101.53 129.825 101.47C128.965 96.87 126.765 92.71 123.655 89.42C123.595 89.36 123.535 89.3 123.475 89.24C123.315 89.07 123.145 88.91 122.985 88.75C122.845 88.61 122.705 88.48 122.565 88.35C122.475 88.27 122.385 88.19 122.295 88.11C122.075 87.91 121.845 87.71 121.615 87.52C121.615 87.52 121.595 87.5 121.585 87.5C118.115 84.61 113.865 82.72 109.375 82.18C108.765 82.11 108.155 82.06 107.545 82.04C107.335 82.04 107.115 82.02 106.905 82.01C104.785 81.98 102.745 82.22 100.805 82.68C100.805 82.68 100.785 82.68 100.775 82.68C100.425 82.76 100.085 82.86 99.7452 82.96C99.6252 83 99.4952 83.04 99.3752 83.07C99.1552 83.14 98.9353 83.21 98.7153 83.28C98.4953 83.36 98.2752 83.44 98.0552 83.52C97.9352 83.56 97.8253 83.61 97.7053 83.65C97.4053 83.77 97.1152 83.89 96.8152 84.02C96.7852 84.03 96.7453 84.05 96.7153 84.06C93.5953 85.45 90.8152 87.5 88.5552 90.07C88.5452 90.09 88.5253 90.1 88.5153 90.12C88.2953 90.38 88.0752 90.64 87.8552 90.91C87.8152 90.96 87.7752 91.01 87.7452 91.05C87.5552 91.29 87.3753 91.53 87.1953 91.77C87.1353 91.85 87.0753 91.93 87.0153 92.01C86.8653 92.23 86.7152 92.45 86.5652 92.67C86.4952 92.78 86.4153 92.89 86.3453 93C86.2153 93.2 86.0953 93.41 85.9653 93.62C85.8853 93.75 85.8052 93.89 85.7352 94.02C85.6252 94.22 85.5152 94.42 85.4152 94.62C85.3352 94.77 85.2552 94.91 85.1852 95.06C85.0852 95.26 84.9853 95.46 84.8953 95.66C84.8253 95.81 84.7552 95.97 84.6852 96.12C84.5952 96.33 84.5052 96.54 84.4152 96.75C84.3552 96.9 84.2952 97.05 84.2352 97.2C84.1452 97.43 84.0652 97.66 83.9852 97.89C83.9352 98.03 83.8853 98.17 83.8453 98.3C83.7653 98.55 83.6852 98.81 83.6052 99.07C83.5652 99.19 83.5352 99.31 83.5052 99.43C83.4252 99.71 83.3553 100 83.2853 100.28C83.2653 100.38 83.2353 100.48 83.2153 100.58C83.1453 100.88 83.0853 101.19 83.0253 101.5C83.0053 101.59 82.9852 101.68 82.9752 101.78C82.9252 102.09 82.8753 102.4 82.8353 102.72C82.8253 102.82 82.8052 102.92 82.7952 103.02C82.7552 103.34 82.7253 103.65 82.7053 103.96C82.6953 104.08 82.6852 104.21 82.6752 104.33C82.6552 104.6 82.6453 104.88 82.6353 105.15C82.6353 105.3 82.6152 105.46 82.6152 105.61C82.6152 105.87 82.6152 106.12 82.6152 106.37C82.6152 106.54 82.6152 106.71 82.6152 106.87C82.6152 107.08 82.6353 107.28 82.6553 107.48C82.6653 107.7 82.6753 107.92 82.6953 108.14C82.6953 108.24 82.7152 108.33 82.7252 108.42C83.2152 113.16 85.1352 117.48 88.0552 120.97C91.9552 125.6 97.5452 128.67 103.555 129.42C103.675 129.43 103.795 129.45 103.915 129.46C104.165 129.49 104.415 129.51 104.665 129.53C104.985 129.55 105.305 129.57 105.625 129.59C105.645 129.59 105.655 129.59 105.675 129.59C106.085 129.6 106.485 129.61 106.895 129.59C113.615 129.46 119.635 126.56 123.875 122C126.245 119.43 128.055 116.37 129.115 113.06C129.175 112.86 129.235 112.66 129.295 112.45C129.335 112.3 129.385 112.16 129.425 112.01C129.515 111.69 129.595 111.36 129.665 111.03C129.665 110.99 129.685 110.95 129.695 110.92C129.765 110.6 129.825 110.29 129.885 109.97C129.895 109.91 129.915 109.84 129.925 109.78C129.955 109.6 129.975 109.41 130.005 109.23C130.035 109.01 130.065 108.8 130.095 108.58C130.235 107.29 130.285 106.02 130.225 104.77L130.195 104.79Z" fill="var(--text-color)" />
                                                                    <path d="M165.175 74.07C165.155 73.24 165.085 72.41 164.975 71.58C164.595 69.27 164.005 67.06 163.215 64.96C160.055 57.2 153.385 50.75 145.345 48.12C143.295 47.5 141.105 47.08 138.765 46.88C138.635 46.88 138.495 46.86 138.365 46.85C137.035 46.85 135.045 46.85 132.565 46.85C132.555 46.85 132.545 46.85 132.525 46.85C132.275 46.85 131.925 46.85 131.485 46.85C116.885 46.85 88.0752 46.85 78.0552 46.88C75.9652 46.92 74.5152 46.97 73.9452 47.04C73.3652 47.1 72.8052 47.18 72.2452 47.26C72.1752 47.27 72.1152 47.28 72.0452 47.3C71.6852 47.36 71.3252 47.43 70.9752 47.5C63.8352 48.97 58.0653 52.66 54.0353 57.72C50.3753 62.42 48.2752 68.21 47.7352 74.18C47.7252 75.38 47.7052 77.29 47.6852 79.74C47.6852 79.74 47.6852 79.75 47.6852 79.76C47.6852 80.15 47.6852 80.64 47.6752 81.17C47.5552 95.46 47.3552 123.97 47.6052 134.23C47.6552 135.88 47.7252 137.19 47.8052 138.06C47.8052 138.1 47.8052 138.14 47.8152 138.18C48.7052 147 53.0952 154.06 59.7652 158.75C59.8252 158.79 59.8752 158.83 59.9352 158.87C60.4252 159.21 60.9252 159.53 61.4352 159.84C61.6752 159.98 61.9152 160.12 62.1652 160.26C62.4152 160.4 62.6652 160.54 62.9252 160.68C63.2452 160.85 63.5652 161.02 63.8952 161.19C64.0852 161.29 64.2852 161.38 64.4852 161.47C64.9152 161.67 65.3552 161.87 65.8052 162.07C66.2952 162.28 66.7952 162.49 67.3052 162.68C68.6452 163.19 70.0752 163.65 71.5952 164.06C72.1252 164.16 72.6552 164.24 73.1852 164.3C74.5052 164.38 76.7552 164.43 79.6552 164.47C79.8452 164.47 80.0252 164.47 80.2152 164.47C83.1552 164.5 86.1152 164.52 89.0652 164.54C104.185 164.6 125.265 164.46 135.225 164.35C136.325 164.33 137.435 164.32 138.535 164.3C138.645 164.3 138.755 164.3 138.855 164.3C139.325 164.3 139.795 164.26 140.265 164.21C143.955 163.61 147.375 162.3 150.425 160.49C152.975 158.93 155.265 157.07 157.065 155.25C157.855 154.43 158.605 153.58 159.295 152.71C159.435 152.53 159.575 152.35 159.705 152.17C160.685 150.78 161.485 149.55 162.145 148.4C163.375 146.14 164.245 143.83 164.705 141.59C164.925 140.32 165.025 138.98 165.075 137.46C165.075 136.03 165.085 134.15 165.105 131.94C165.105 131.92 165.105 131.9 165.105 131.88C165.155 118.88 165.205 105.87 165.285 92.87C165.295 84.41 165.285 77.26 165.185 74.06L165.175 74.07ZM143.055 107.28C143.055 107.52 143.045 107.76 143.025 108C142.995 108.46 142.965 108.91 142.915 109.36C142.905 109.51 142.885 109.67 142.875 109.82C142.825 110.31 142.755 110.8 142.685 111.28C142.665 111.4 142.655 111.51 142.635 111.63C142.555 112.13 142.465 112.62 142.375 113.11C142.355 113.22 142.335 113.33 142.315 113.43C142.215 113.91 142.105 114.39 141.985 114.87C141.955 114.98 141.925 115.1 141.895 115.21C141.775 115.67 141.645 116.13 141.505 116.58C141.465 116.71 141.425 116.83 141.385 116.96C141.245 117.39 141.105 117.82 140.945 118.25C140.895 118.4 140.835 118.54 140.785 118.69C140.635 119.09 140.475 119.49 140.315 119.88C140.245 120.05 140.175 120.22 140.105 120.38C139.945 120.75 139.785 121.11 139.615 121.47C139.525 121.66 139.435 121.85 139.345 122.03C139.175 122.37 139.015 122.7 138.835 123.03C138.725 123.24 138.615 123.44 138.495 123.65C138.325 123.96 138.155 124.26 137.975 124.56C137.845 124.78 137.705 125 137.575 125.22C137.405 125.5 137.225 125.78 137.045 126.05C136.895 126.28 136.735 126.5 136.575 126.73C136.395 126.99 136.215 127.24 136.035 127.49C135.865 127.72 135.695 127.94 135.515 128.17C135.325 128.41 135.145 128.66 134.945 128.89C134.765 129.11 134.585 129.32 134.405 129.54C134.205 129.78 134.005 130.01 133.795 130.25C133.615 130.45 133.435 130.64 133.255 130.83C133.025 131.07 132.805 131.31 132.575 131.55C132.415 131.71 132.255 131.86 132.095 132.02C131.825 132.28 131.555 132.54 131.285 132.8C131.185 132.9 131.075 132.99 130.965 133.08C124.385 138.97 115.655 142.51 106.095 142.45C105.755 142.45 105.415 142.43 105.075 142.42C105.025 142.42 104.965 142.42 104.915 142.42C104.425 142.4 103.935 142.37 103.445 142.33C103.255 142.32 103.075 142.3 102.885 142.29C102.575 142.26 102.255 142.22 101.945 142.19C101.595 142.15 101.255 142.11 100.915 142.06C100.825 142.05 100.735 142.03 100.645 142.02C95.4952 141.23 90.7152 139.36 86.5252 136.65C86.4952 136.63 86.4752 136.62 86.4452 136.6C86.1052 136.38 85.7652 136.15 85.4352 135.92C85.2352 135.78 85.0352 135.64 84.8452 135.5C84.6652 135.37 84.4952 135.24 84.3152 135.11C83.9552 134.84 83.6052 134.57 83.2552 134.29C83.2352 134.27 83.2052 134.25 83.1852 134.23C76.4452 128.76 71.6152 120.89 70.1552 111.58C70.1352 111.47 70.1152 111.36 70.1052 111.25C70.0452 110.85 69.9952 110.44 69.9552 110.04C69.9252 109.78 69.8952 109.53 69.8652 109.27C69.8352 108.97 69.8152 108.66 69.7952 108.35C69.7752 108.01 69.7452 107.67 69.7352 107.33C69.7352 107.25 69.7252 107.17 69.7252 107.09C69.7252 106.88 69.7252 106.68 69.7252 106.47C69.7252 106.22 69.7052 105.97 69.7052 105.72C69.7052 105.63 69.7052 105.54 69.7052 105.46C69.7052 105 69.7252 104.55 69.7452 104.1C69.7452 103.99 69.7452 103.88 69.7552 103.77C70.3152 93.15 75.4252 83.96 83.0452 77.71C83.1752 77.6 83.3052 77.5 83.4352 77.39C83.6652 77.21 83.8952 77.03 84.1252 76.86C84.4252 76.63 84.7152 76.41 85.0252 76.19C85.0952 76.14 85.1652 76.09 85.2352 76.05C90.8952 72.03 97.7352 69.53 105.155 69.17H105.175C105.265 69.17 105.365 69.17 105.455 69.17C105.945 69.15 106.435 69.13 106.935 69.13C106.965 69.13 106.995 69.13 107.035 69.13C114.275 69.16 121.115 71.53 126.855 75.51C135.735 81.56 141.905 91.36 142.945 102.54C142.955 102.7 142.965 102.85 142.975 103.01C143.015 103.45 143.045 103.89 143.065 104.33C143.065 104.36 143.065 104.4 143.065 104.43C143.065 104.63 143.065 104.83 143.065 105.02C143.065 105.35 143.085 105.68 143.085 106.01C143.085 106.07 143.085 106.13 143.085 106.19C143.085 106.56 143.065 106.94 143.055 107.31V107.28ZM147.265 75.78C146.775 75.94 146.265 76.05 145.735 76.12C141.885 76.71 138.935 74.88 137.345 72.22C136.575 70.98 136.095 69.52 136.015 67.96C135.985 67.44 136.015 66.94 136.085 66.45C136.085 66.44 136.085 66.42 136.085 66.41C136.105 66.27 136.125 66.13 136.155 65.99C136.545 63.75 137.835 61.65 140.215 60.33C141.345 59.65 142.635 59.22 143.995 59.1C147.115 58.72 149.605 60.08 151.195 62.18C152.475 63.75 153.215 65.78 153.165 67.93C153.155 68.51 153.075 69.08 152.955 69.63C152.445 72.32 150.655 74.75 147.255 75.78H147.265Z" fill="var(--text-color)" />
                                                                    <path d="M107.286 0.0100001C50.1656 0.32 2.17553 42.79 0.665527 105.73C1.49553 171.53 55.5056 211.57 106.386 211.45C164.166 210.65 212.146 164.32 212.106 105.73C211.776 42.05 159.916 -0.23 107.286 0.0100001ZM140.536 177.2L95.5856 177.28C87.6556 177.3 80.3355 177.31 74.8055 177.33C74.7455 177.33 74.6956 177.32 74.6356 177.31C64.2656 176.98 54.6355 172.62 47.4355 165.88C47.3955 165.84 47.3555 165.8 47.3055 165.77C47.2255 165.69 47.1355 165.61 47.0555 165.53C43.0955 161.82 39.9056 157.34 37.7656 152.23C36.2056 148.6 35.2255 144.73 34.9155 140.73C34.8755 140.27 34.8255 139.82 34.7955 139.35C34.7955 135.42 34.7955 130.99 34.7955 126.23C34.7655 107.93 34.7456 79.45 35.0656 70.33C35.3556 66.31 36.4056 62.43 38.0056 58.78C38.0856 58.59 38.1756 58.39 38.2656 58.2C38.3556 58 38.4555 57.8 38.5455 57.61C42.3455 49.63 48.8955 42.84 56.6855 38.64C56.8755 38.54 57.0756 38.44 57.2656 38.34C57.5056 38.22 57.7455 38.09 57.9855 37.97C62.5155 35.7 67.3355 34.35 72.1055 34.18C72.4655 34.16 72.8255 34.14 73.1855 34.13C81.0555 34.14 91.7555 34.19 102.996 34.23L141.786 34.33C144.686 34.44 147.666 35.06 150.596 36.11C150.746 36.16 150.886 36.21 151.036 36.27C151.266 36.35 151.486 36.44 151.716 36.53C166.776 42.35 178.126 58.63 177.976 73.54V84.29C177.966 102.56 177.966 122.65 177.996 138.1C177.976 138.48 177.946 138.87 177.916 139.25C177.196 157.3 160.816 176.17 140.536 177.2Z" fill="var(--text-color)" />
                                                                </svg>
                                                            </div>
                                                        )}

                                                        {concept.social && concept.social.facebook && concept.social.facebook.length > 0 && (

                                                            <div
                                                                className="cursor-pointer"
                                                                onClick={() => handleSocialMediaClick('facebook', concept.social.facebook)}
                                                            >
                                                                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 210 209" fill="none">
                                                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M104.955 0.0299999C48.2052 -0.29 0.725169 47.45 0.885169 104.1C1.07517 161.17 47.9852 208.17 104.965 208.17C161.475 207.67 209.115 162.63 209.025 104.09C208.935 46.27 162.095 0.38 104.955 0.0299999ZM138.545 60.37C138.545 60.37 138.515 60.37 138.505 60.37V60.42C137.365 60.38 136.185 60.34 134.995 60.32C126.285 60.32 121.035 61.42 118.105 63.98C118.085 64 118.065 64.01 118.045 64.03C117.875 64.18 117.715 64.34 117.565 64.51C117.505 64.57 117.455 64.63 117.405 64.69C113.445 69.79 114.535 82.7 114.605 88.97L137.565 88.79C137.185 92.1 134.315 109.58 133.875 112.41C129.805 112.43 125.915 112.41 122.165 112.41C119.645 112.41 117.125 112.41 114.615 112.41C114.645 124.09 114.725 164.42 114.615 171.09C114.375 171.09 113.785 171.09 112.935 171.09C108.265 171.09 96.2852 171.09 88.8452 171.09V171.02C88.8452 168.73 88.9552 131.66 88.9952 117.63V112.4H89.0052C86.0052 112.4 70.4552 112.4 68.0652 112.4C68.0652 104.53 68.0152 96.49 68.0652 88.63C70.0752 88.62 85.3151 88.63 88.4751 88.63H89.0152C89.0152 76.34 87.3152 61.8 94.1152 51.27C94.2552 51.05 94.4052 50.84 94.5552 50.62C94.6552 50.48 94.7452 50.34 94.8452 50.2C104.255 36.93 123.495 37.05 138.555 40.25L138.535 50.42C138.535 54.38 138.555 58.19 138.555 60.37H138.545Z" fill="var(--text-color)" />
                                                                </svg>
                                                            </div>
                                                        )}
                                                        {concept.social && concept.social.twitterx && concept.social.twitterx.length > 0 && (
                                                            <div
                                                                className="cursor-pointer"
                                                                onClick={() => handleSocialMediaClick('twitterx', concept.social.twitterx)}
                                                            >
                                                                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 213 212" fill="none">
                                                                    <path d="M146.625 149.6C146.625 149.6 146.555 149.5 146.505 149.43L83.1552 61.86H67.8652C68.5552 62.78 111.175 121.71 126.245 142.49L131.385 149.56C131.385 149.56 131.405 149.59 131.415 149.59H146.635L146.625 149.6Z" fill="var(--text-color)" />
                                                                    <path d="M106.305 0.0299983C66.6252 -0.860002 2.45521 29.71 0.595215 105.72C1.77521 168.7 53.7952 212.28 106.315 211.43C155.965 211.09 210.005 174.95 212.035 105.7C212.195 53.69 169.305 -0.520002 106.305 0.0299983ZM169.305 161.62C159.955 161.64 142.105 161.62 128.835 161.61C127.325 161.61 126.145 161.61 125.405 161.61H125.355C125.205 161.61 125.085 161.61 124.975 161.61H124.715C121.895 158.77 100.975 129.06 96.3852 123.16C94.5752 125 92.0052 127.66 88.9652 130.82L71.6752 148.91C67.4452 153.34 63.2552 157.72 59.5752 161.57L59.5352 161.61H57.7952C53.4952 161.61 46.4652 161.61 43.1352 161.61H42.9652C46.3952 157.64 80.3452 123.39 89.6752 112.7C89.0652 111.91 83.7052 104.24 76.8752 94.5C64.6052 77.04 47.6652 52.96 45.5052 50.06C45.4352 49.97 45.3652 49.88 45.3152 49.81C60.0252 50 74.8852 50 89.2352 50C90.4652 51.64 112.515 82.67 115.235 86.09C115.575 85.72 116.615 84.62 118.125 83.05C125.775 75.02 144.155 55.77 149.665 49.86C149.665 49.86 149.665 49.85 149.675 49.84H150.865C154.895 49.84 164.005 49.82 165.855 49.84H166.055C162.945 53.57 128.535 88.77 121.545 96.86C123.045 98.82 136.465 117.02 148.765 133.69C158.245 146.22 166.995 157.83 168.945 160.97C169.155 161.25 169.335 161.48 169.465 161.65C169.435 161.65 169.375 161.65 169.295 161.65L169.305 161.62Z" fill="var(--text-color)" />
                                                                </svg>
                                                            </div>
                                                        )}
                                                        {concept.social && concept.social.tiktok && (

                                                            <div
                                                                className="cursor-pointer"
                                                                onClick={() => handleSocialMediaClick('tiktok', concept.social.tiktok)}
                                                            >
                                                                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 212 212" fill="none">
                                                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M105.715 -9.04314e-07C47.2852 0.179999 -0.574783 47.42 0.00521666 105.73C0.165217 163.14 47.5252 212.01 105.705 211.43C164.995 210.77 211.435 164.16 211.435 105.72C211.275 47.97 163.945 -0.570001 105.715 -9.04314e-07ZM162.295 93.23C159.005 93.75 155.825 93.57 152.835 92.96C149.555 92.34 146.615 91.21 143.975 89.9C138.885 87.45 134.885 84.46 132.585 83.2C132.415 83.11 132.255 83.03 132.095 82.94C132.095 82.94 132.075 82.94 132.075 82.93C131.975 85.72 131.905 88.48 131.845 91.22C131.725 103.47 131.955 123.99 131.975 127.41C132.005 133.82 130.865 139.95 128.535 145.53C128.355 145.97 128.175 146.41 127.985 146.84C127.885 147.07 127.765 147.29 127.655 147.51C127.435 147.97 127.215 148.43 126.975 148.89C124.285 153.99 120.505 158.53 115.575 162.24C113.375 163.91 111.005 165.35 108.495 166.54C94.8552 173.09 77.9052 172.21 65.1352 162.44C64.1152 161.53 63.1552 160.6 62.2252 159.66C60.8852 158.32 59.6352 156.94 58.5052 155.52C58.4552 155.45 58.3952 155.39 58.3352 155.32C58.1352 155.07 57.9452 154.81 57.7552 154.56C52.2152 147.32 49.1052 139.04 49.0952 128.89C49.0952 128.29 49.1152 127.7 49.1352 127.11C49.8552 103.63 66.9852 91.48 88.0952 89.49C90.3252 89.28 92.6052 89.18 94.9152 89.2V100.49C94.9152 103.77 94.9152 106.96 94.9252 109.81C94.7652 109.78 94.6152 109.78 94.4552 109.75C76.8752 107.69 66.9452 125.01 73.2552 138.08C73.3052 138.18 73.3652 138.29 73.4152 138.39C73.5552 138.67 73.7052 138.95 73.8652 139.22C75.2252 141.52 77.1452 143.7 79.6652 145.67C79.9352 145.87 80.1952 146.08 80.4752 146.27C86.5752 150.41 94.1052 150.37 100.085 146.85C100.105 146.84 100.135 146.82 100.155 146.81C100.425 146.65 100.685 146.48 100.945 146.31C104.115 144.16 106.745 141.03 108.425 137.19C108.495 137.03 108.565 136.86 108.635 136.69C108.715 136.5 108.785 136.31 108.865 136.12C109.805 133.57 110.365 130.67 110.445 127.47C110.445 127.16 110.455 126.86 110.445 126.55C110.465 123.57 110.575 63.74 110.605 45.78V40.73C117.395 40.72 124.375 40.71 131.235 40.73C133.585 60.49 140.505 70.96 162.305 71.13C162.305 72.44 162.305 78.68 162.305 84.2V93.25L162.295 93.23Z" fill="var(--text-color)" />
                                                                </svg>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
















                        {/* Users Section */}
                        <div id="users-section" className="p-4 cardColor rounded-md shadow-2xl mt-4">
                            <div className="flex flex-row justify-between mb-4">
                                <div className="text-color mb-3 text-[19px] fw-bold leading-4 max-md:max-w-full">
                                    User Details
                                </div>
                                <button
                                    onClick={() => setIsAddUserModalOpen(true)}
                                    className="bg-[#FFB2A4] px-4 py-2 rounded-md button-text-color font-button salmon-border-color button-shadow"
                                >
                                    Create User
                                </button>
                            </div>

                            <div>
                                {usersData.map((user) => (
                                    <div key={user.id} className="border-b">
                                        <div className="w-100">
                                            <div
                                                className={`px-3 py-6 cursor-pointer ${expandedUserId === user.id ? 'hover-active' : 'hover-bg'
                                                    }`}
                                                onClick={() => toggleUserExpansion(user.id)}
                                            >
                                                <div className="flex w-100 justify-between items-center gap-3"> {/* Add 'items-center' */}
                                                    <div className="flex gap-2 items-center"> {/* Add 'items-center' */}
                                                        <div className="flex flex-col">
                                                            <span className="text-color font-p-medium">{user.firstname} {user.lastname}</span>
                                                            <span className="secondary-text font-p-small mt-1">
                                                                {user.profile} • {/*user.profile.type*/}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="flex gap-3 items-center"> {/* Add 'items-center' */}
                                                        {expandedUserId === user.id ? (
                                                            <>
                                                                <div ref={kebabMenuRef} className="relative flex items-center"> {/* Ensure flex alignment */}
                                                                    <button
                                                                        onClick={(e) => toggleKebabMenu(user.id, e)}
                                                                        className="p-1"
                                                                    >
                                                                        <img
                                                                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/3e89a78bb690fa523eabf48cfc9cb9a01429c7818b176eb2da7ac42efb267f64?placeholderIfAbsent=true&apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                            alt="Menu"
                                                                            className="w-5 h-5 cursor-pointer"
                                                                        />
                                                                    </button>

                                                                    {openKebabMenuId === user.id === true && (
                                                                        <div className="absolute right-0 top-8 dark-card shadow-lg rounded-lg z-50 py-2 min-w-[175px]">
                                                                            <button
                                                                                className="w-full px-4 py-2 text-left text-color text-sm"
                                                                                onClick={(e) => {
                                                                                    e.stopPropagation();
                                                                                    setIsEditUserModalOpen(true);

                                                                                    // Track which user we are editing:
                                                                                    setUserBeingEdited(user);

                                                                                    // Initialize form fields so they're pre-populated:
                                                                                    setNewUserData({
                                                                                        id: user.id || '',
                                                                                        firstname: user.firstname || '',
                                                                                        lastname: user.lastname || '',
                                                                                        email: user.email || '',
                                                                                        phone: user.phone || '',
                                                                                        profile: user.profile || '',
                                                                                        venues: user.venues || [], // Changed null to an empty array
                                                                                    });


                                                                                    setOpenKebabMenuId(null);
                                                                                }}
                                                                            >
                                                                                Edit User
                                                                            </button>
                                                                            <button
                                                                                onClick={(e) => {
                                                                                    e.stopPropagation(); // Prevent event bubbling
                                                                                    setIsDeleteModalOpen(true); // Open delete modal
                                                                                }}
                                                                                className="w-full px-4 py-2 text-left text-red-600 hover:text-red-800"
                                                                            >
                                                                                Delete User
                                                                            </button>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                                <img
                                                                    loading="lazy"
                                                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                    className="shrink-0 w-3 aspect-[0.93] w-[17px]"
                                                                    alt="DropUp"
                                                                />
                                                            </>
                                                        ) : (
                                                            <img
                                                                loading="lazy"
                                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                className="shrink-0 my-auto aspect-square w-[17px] cursor-pointer"
                                                                alt="Dropdown"
                                                            />
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            {expandedUserId === user.id && (
                                                <div className="px-3 py-4">
                                                    <div className="flex flex-col gap-5 justify-between w-full max-md:max-w-full">
                                                        <div className="flex flex-col md:flex-row max-md:max-w-full mobile-w-100">
                                                            <div className="flex flex-col w-1/4">
                                                                <div className="font-p-small text-[#2B3E50]">
                                                                    <p className="font-p-small text-color">
                                                                        <b>Email Address:</b> {user.email}
                                                                    </p>
                                                                    <p className="font-p-small text-color">
                                                                        <b>Phone Number:</b> {user.phone}
                                                                    </p>
                                                                    <p className="font-p-small text-color">
                                                                        <b>Role:</b> {user.profile}
                                                                    </p>
                                                                    {/*<p className="font-p-small text-color">
                                                                        <b>User Permission Level:</b> user.profile.type
                                                                    </p>*/}
                                                                    <p className="font-p-small text-color">
                                                                        <b>Location:</b>
                                                                        {user.venues.length === 0 ? (
                                                                            <p className="text-color font-p-small">No locations assigned</p>
                                                                        ) : (
                                                                            locations
                                                                                .filter(location => user.venues.includes(location.id))
                                                                                .map((location, index, array) => (
                                                                                    location.name + (index === array.length - 1 ? '' : ', ')
                                                                                ))
                                                                        )}
                                                                    </p>
                                                                </div>
                                                            </div>

                                                            <div className="flex flex-row w-50 mobile-w-100">
                                                                <div>
                                                                    <p className="text-color font-p-small">Availability:</p>
                                                                </div>
                                                                <div className="grid grid-cols-2 mobile-w-100">
                                                                    <ul className="list-none mobile-w-100">
                                                                        {/*user.hours.slice(0, 4).map((hour, index) => (
                                                                            <li key={index} className="flex">
                                                                                <p className="text-color items-center font-p-small">
                                                                                    {hour.day}:
                                                                                </p>
                                                                                <p className="ml-2 text-color align-items-center font-p-small">
                                                                                    {hour.open} - {hour.close}
                                                                                </p>
                                                                            </li>
                                                                        ))*/}
                                                                    </ul>
                                                                    <ul className="list-none">
                                                                        {/*user.hours.slice(4).map((hour, index) => (
                                                                            <li key={index} className="flex">
                                                                                <p className="text-color items-center font-p-small">
                                                                                    {hour.day}:
                                                                                </p>
                                                                                <p className="ml-2 text-color align-items-center font-p-small">
                                                                                    {hour.open} - {hour.close}
                                                                                </p>
                                                                            </li>
                                                                        ))*/}
                                                                    </ul>
                                                                </div>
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


                        <div className=' flex flex-row gap-4 text-[#8A92A6] text-xs pt-[20px] md:pt-[60px] m-2'>
                            <div className="font-family font-p-small text-color">Privacy Policy</div>
                            <div className="font-family font-p-small text-color">Terms of Use</div>
                        </div>


                        {/* Select Billing Profile Modal */}
                        {isSelectBillingProfileModalOpen && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4">
                                <div className="dark-card p-6 rounded-lg max-w-2xl w-full">
                                    <div className="flex justify-between items-center mb-6">
                                        <h2 className="text-xl font-bold text-color">Select Billing Profile</h2>
                                        <div className="flex gap-4 items-center">
                                            <button
                                                onClick={() => {
                                                    setIsSelectBillingProfileModalOpen(false); // Close current modal
                                                    setOpenAddBillingProfiles(true);          // Open Add Billing Profile modal
                                                }}
                                                className="px-3 py-2 bg-[#FFB2A4] rounded-md font-button button-text-color salmon-border-color button-shadow"
                                            >
                                                Add Billing Profile
                                            </button>

                                            <img
                                                onClick={() => setIsSelectBillingProfileModalOpen(false)}
                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36"
                                                className="w-5 h-5 cursor-pointer"
                                                alt="Close"
                                            />
                                        </div>
                                    </div>

                                    {/* Dynamically Render Billing Profiles */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                        {billingProfiles.map((profile, index) => (
                                            <div
                                                key={profile.billingProfileId}
                                                className={`relative cursor-pointer px-4 py-3 rounded-lg border ${tempSelectedProfile === index
                                                    ? 'border-[#FFB2A4] bg-[#FFF5F3] dark:bg-[#737373]'
                                                    : 'border-gray-200 hover:border-[#FFB2A4] hover:bg-[#FFF5F3] dark:hover:bg-[#737373]'
                                                    }`}
                                                onClick={() => setTempSelectedProfile(index)}
                                            >
                                                {/* Kebab Menu and Image */}
                                                <div className="absolute top-2 right-2 flex items-center gap-2">
                                                    <img
                                                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/3e89a78bb690fa523eabf48cfc9cb9a01429c7818b176eb2da7ac42efb267f64?placeholderIfAbsent=true&apiKey=30d4beefa4e34f04b1c767f4598e057f"
                                                        alt="Profile Icon"
                                                        className="w-6 h-6"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setIsBillingKebabMenuOpen((prev) =>
                                                                prev === profile.billingProfileId ? null : profile.billingProfileId
                                                            );
                                                        }}
                                                    />
                                                    <div ref={kebabMenuRef} className="relative">
                                                        {isBillingKebabMenuOpen === profile.billingProfileId && (
                                                            <div className="absolute dark-card right-0 mt-2 w-48 rounded-md shadow-lg ring-1 ring-black ring-opacity-5 z-10">
                                                                <div className="py-1">
                                                                    {/* Edit Profile */}
                                                                    <button
                                                                        onClick={() => {
                                                                            setEditingBillingProfile(profile); // Set the profile for editing
                                                                            setIsEditBillingProfileOpen(true); // Open the edit modal
                                                                            setIsBillingKebabMenuOpen(null); // Close the kebab menu
                                                                        }}
                                                                        className="block w-full text-left px-4 py-2 text-sm text-color"
                                                                    >
                                                                        Edit Profile
                                                                    </button>

                                                                    {/* Delete Profile */}
                                                                    <button
                                                                        onClick={() => {
                                                                            setProfileToDelete(profile.billingProfileId); // Track profile for deletion
                                                                            setIsDeleteBillingProfileModalOpen(true); // Open delete modal
                                                                            setIsBillingKebabMenuOpen(null); // Close the kebab menu
                                                                        }}
                                                                        className="block w-full text-left px-4 py-2 text-sm text-red-600"
                                                                    >
                                                                        Delete Profile
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>


                                                </div>

                                                {/* Billing Profile Details */}
                                                <h3 className="font-bold text-lg mb-2 text-color">{profile.name}</h3>
                                                <p className="font-p-small mb-1 text-color">{profile.address}</p>
                                                <p className="font-p-small mb-1 text-color">{profile.phoneNumber}</p>
                                                <p className="font-p-small mb-1 text-color">{profile.billingPerson}</p>
                                                {profile.associatedLocations && profile.associatedLocations.length > 0 && (
                                                    <p className="font-p-small line-clamp-2 overflow-hidden text-ellipsis text-color">
                                                        {profile.associatedLocations.join(', ')}
                                                    </p>
                                                )}
                                            </div>
                                        ))}

                                    </div>


                                    <div className="flex justify-end mt-6">
                                        <button
                                            onClick={() => setIsSelectBillingProfileModalOpen(false)}
                                            className="px-4 py-2 rounded-md mr-2 button-text-color font-button button-shadow button-gray"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={() => handleConfirmBillingProfile()}
                                            className="px-4 py-2 bg-[#FFB2A4] rounded-md button-shadow button-text-color font-button salmon-border-color"
                                            disabled={tempSelectedProfile === null}
                                        >
                                            Confirm
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}




                        {/* Upgrade your plan */}
                        {isModalOpenUpgradePlan && (
                            <div
                                id="static-modal"
                                data-modal-backdrop="static"
                                aria-hidden="true"
                                className="fixed inset-0 z-50 flex justify-center items-center backdrop-brightness-50 p-4"
                                onClick={closeModalDailog}
                            >
                                <div className="textThemeColor relative p-4 mt-[0px] mb-[50px] flex flex-col py-7 dark-card rounded-2xl shadow-2xl content w-full max-w-[90%] md:max-w-[80%] lg:max-w-[60%] h-full md:h-auto max-h-[85vh] md:max-h-none overflow-y-auto md:overflow-visible">
                                    <div className="flex flex-col">
                                        <div className="flex gap-5 justify-between w-full border-b pb-3">
                                            <div className="flex gap-5">
                                                <span className="text-color font-p-large" style={{ fontWeight: '700' }}>Change your plan</span>
                                            </div>
                                            <img
                                                onClick={closeModalDailog}
                                                loading="lazy"
                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                className="shrink-0 self-start mt-2.5 w-4 aspect-square cursor-pointer"
                                                alt="Close"
                                            />
                                        </div>
                                        <div>
                                            <div className="mt-3">
                                                <span className="text-color font-p-medium font-black pt-2" style={{ fontWeight: '700' }}>Here are some recommended plans for you, {editGroup.name}</span>
                                            </div>
                                            <div className="flex flex-col md:flex-row w-full justify-center gap-6 pb-4 mt-2">
                                                {/* Card 1 */}
                                                <div className="flex flex-col p-7 payment-card rounded-2xl shadow-xl max-w-[600px]">
                                                    <div className="flex flex-col pb-4 border-b border-zinc-300 w-[160px]">
                                                        <div className="text-xs font-semibold leading-4 uppercase text-slate-700 tracking-[1.99px]">
                                                            <span className="text-color footnote-small" style={{ fontWeight: '600' }}>Free Trial</span>
                                                        </div>
                                                        <div className="flex gap-2 mt-2">
                                                            <div className="text-3xl font-bold text-slate-700 text-color"><span className="text-color f-p-28" style={{ fontWeight: '700' }}>Free</span></div>
                                                            <div className="my-auto text-sm leading-6 text-slate-700">
                                                                <span className="text-color" style={{ fontSize: '13px', fontWeight: '400' }}>14 Days Trial</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="mt-3 text-sm font-medium leading-6 text-color">
                                                        Lorem ipsum dolor sit amet consectetur adip
                                                    </div>
                                                    {[...Array(5)].map((_, index) => (
                                                        <div key={index} className="flex gap-3 mt-3 desktop-state">
                                                            <div className="my-auto text-base font-black text-slate-700">
                                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                                    <path d="M0.505859 8.114C0.505859 4.01872 3.81694 0.678593 7.94126 0.678593C12.0365 0.678593 15.3767 4.01872 15.3767 8.114C15.3767 12.2383 12.0365 15.5494 7.94126 15.5494C3.81694 15.5494 0.505859 12.2383 0.505859 8.114ZM11.2814 6.83604C11.6009 6.51655 11.6009 6.02279 11.2814 5.7033C10.9619 5.38381 10.4681 5.38381 10.1487 5.7033L7.01184 8.84011L5.70483 7.56215C5.38534 7.24266 4.89159 7.24266 4.5721 7.56215C4.25261 7.88164 4.25261 8.3754 4.5721 8.69489L6.43095 10.5537C6.75044 10.8732 7.2442 10.8732 7.56369 10.5537L11.2814 6.83604Z" fill="var(--text-color)" />
                                                                </svg>
                                                            </div>
                                                            <div className="flex-1 text-sm font-medium leading-6">
                                                                <span className="text-color font-p-small" style={{ fontWeight: '500' }}>Key Feature {index + 1}</span>
                                                            </div>
                                                        </div>
                                                    ))}
                                                    <div className="mt-4 tracking-wider">
                                                        <button className="px-3 py-2 rounded-lg border border-solid border-slate-700 button-shadow text-color" style={{ fontSize: '13px', fontWeight: '600' }}>Select Plan</button>
                                                    </div>
                                                </div>

                                                {/* Card 2 */}
                                                <div className="flex flex-col p-7 payment-card rounded-2xl shadow-xl max-w-[600px]">
                                                    <div className="flex mt-[-27.5px] w-full justify-end ml-[28px]">
                                                        <span className="text-[#fff] px-2 py-2 bg-[#2E746E] w-[120px] flex justify-center items-center" style={{ fontSize: '11px', borderTopRightRadius: '7px', letterSpacing: '2.2px', marginTop: '-.75px', marginLeft: '-.75px' }}>Current Plan</span>
                                                    </div>
                                                    <div className="flex flex-col pb-4 border-b border-zinc-300 w-[160px]">
                                                        <div className="text-xs font-semibold leading-4 uppercase text-slate-700 tracking-[1.99px]">
                                                            <span className="text-color" style={{ fontSize: '11px', fontWeight: '600' }}>Standard Plan</span>
                                                        </div>
                                                        <div className="flex gap-2 mt-2">
                                                            <div className="text-3xl font-bold text-slate-700"><span className="text-color" style={{ fontSize: '28px', fontWeight: '700' }}>$89</span></div>
                                                            <div className="my-auto text-sm leading-6 text-slate-700">
                                                                <span className="text-color" style={{ fontSize: '14px', fontWeight: '400' }}>/Month</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="mt-3 text-sm font-medium leading-6 text-color">
                                                        Lorem ipsum dolor sit amet consectetur adip
                                                    </div>
                                                    {[...Array(5)].map((_, index) => (
                                                        <div key={index} className="flex gap-3 mt-3 desktop-state">
                                                            <div className="my-auto text-base font-black text-slate-700">
                                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                                    <path d="M0.505859 8.114C0.505859 4.01872 3.81694 0.678593 7.94126 0.678593C12.0365 0.678593 15.3767 4.01872 15.3767 8.114C15.3767 12.2383 12.0365 15.5494 7.94126 15.5494C3.81694 15.5494 0.505859 12.2383 0.505859 8.114ZM11.2814 6.83604C11.6009 6.51655 11.6009 6.02279 11.2814 5.7033C10.9619 5.38381 10.4681 5.38381 10.1487 5.7033L7.01184 8.84011L5.70483 7.56215C5.38534 7.24266 4.89159 7.24266 4.5721 7.56215C4.25261 7.88164 4.25261 8.3754 4.5721 8.69489L6.43095 10.5537C6.75044 10.8732 7.2442 10.8732 7.56369 10.5537L11.2814 6.83604Z" fill="var(--text-color)" />
                                                                </svg>
                                                            </div>
                                                            <div className="flex-1 text-sm font-medium leading-6">
                                                                <span className="text-color font-p-small" style={{ fontWeight: '500' }}>Key Feature {index + 1}</span>
                                                            </div>
                                                        </div>
                                                    ))}
                                                    <div className="mt-4 tracking-wider">
                                                        <button className="bg-[#FFB2A4] px-3 py-2 font-button salmon-border-color button-text-color button-shadow" style={{ borderRadius: '6px' }}>Select Plan</button>
                                                    </div>
                                                </div>

                                                {/* Card 3 */}
                                                <div className="flex flex-col p-7 payment-card rounded-2xl shadow-xl max-w-[600px]">
                                                    <div className="flex flex-col pb-4 border-b border-zinc-300 w-[160px]">
                                                        <div className="text-xs font-semibold leading-4 uppercase text-slate-700 tracking-[1.99px]">
                                                            <span className="text-color footnote-small" style={{ fontWeight: '600' }}>Premium Plan</span>
                                                        </div>
                                                        <div className="flex gap-2 mt-2">
                                                            <div className="text-3xl font-bold text-slate-700"><span className="text-color f-p-28" style={{ fontWeight: '700' }}>$299</span></div>
                                                            <div className="my-auto text-sm leading-6 text-slate-700">
                                                                <span className="text-color font-p-small" style={{ fontWeight: '400' }}>/Month</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="mt-3 text-sm font-medium leading-6 text-color">
                                                        Lorem ipsum dolor sit amet consectetur adip
                                                    </div>
                                                    {[...Array(5)].map((_, index) => (
                                                        <div key={index} className="flex gap-3 mt-3 desktop-state">
                                                            <div className="my-auto text-base font-black text-slate-700">
                                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                                    <path d="M0.505859 8.114C0.505859 4.01872 3.81694 0.678593 7.94126 0.678593C12.0365 0.678593 15.3767 4.01872 15.3767 8.114C15.3767 12.2383 12.0365 15.5494 7.94126 15.5494C3.81694 15.5494 0.505859 12.2383 0.505859 8.114ZM11.2814 6.83604C11.6009 6.51655 11.6009 6.02279 11.2814 5.7033C10.9619 5.38381 10.4681 5.38381 10.1487 5.7033L7.01184 8.84011L5.70483 7.56215C5.38534 7.24266 4.89159 7.24266 4.5721 7.56215C4.25261 7.88164 4.25261 8.3754 4.5721 8.69489L6.43095 10.5537C6.75044 10.8732 7.2442 10.8732 7.56369 10.5537L11.2814 6.83604Z" fill="var(--text-color)" />
                                                                </svg>
                                                            </div>
                                                            <div className="flex-1 text-sm font-medium leading-6">
                                                                <span className="text-color font-p-small" style={{ fontWeight: '500' }}>Key Feature {index + 1}</span>
                                                            </div>
                                                        </div>
                                                    ))}
                                                    <div className="mt-4 tracking-wider">
                                                        <button className="bg-[#FFB2A4] px-3 py-2 font-button salmon-border-color button-text-color button-shadow" style={{ borderRadius: '6px' }}>Select Plan</button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex w-full">
                                            <div className="flex justify-center w-full">
                                                <div className="flex flex-col md:flex-row justify-center gap-4 items-center assistance-bg px-6 py-3 rounded-md">
                                                    <div>
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="27" height="26" viewBox="0 0 27 26" fill="none">
                                                            <g clip-path="url(#clip0_584_27400)">
                                                                <path d="M4.85254 10.7684C4.85254 10.7684 6.47258 9.70702 7.14881 8.83084C7.93951 7.80633 9.15797 6.46265 9.15797 6.46265C9.15797 6.46265 11.4155 7.38717 13.4633 7.53897C15.3174 7.67641 15.9329 6.6558 17.7688 6.89325C20.4292 7.23733 22.0747 10.7684 22.0747 10.7684" stroke="var(--text-color)" stroke-width="1.89596" stroke-linecap="round" stroke-linejoin="round" />
                                                                <path d="M22.0747 15.8018V12.3573V9.77403C22.0747 5.01827 18.2194 1.16296 13.4636 1.16296V1.16296C8.70784 1.16296 4.85254 5.01826 4.85254 9.77402V14.9407C4.85254 19.6964 8.70784 23.5517 13.4636 23.5517V23.5517" stroke="var(--text-color)" stroke-width="1.89596" stroke-linecap="round" />
                                                                <path d="M22.0747 12.3578H22.5499C23.5096 12.3578 24.2876 13.1358 24.2876 14.0955C24.2876 15.0552 23.5096 15.8332 22.5499 15.8332H22.0747V12.3578Z" fill="var(--text-color)" stroke="var(--text-color)" stroke-width="1.89596" stroke-linejoin="round" />
                                                                <path d="M4.85327 12.3578H4.37807C3.41835 12.3578 2.64034 13.1358 2.64034 14.0955C2.64034 15.0552 3.41835 15.8332 4.37807 15.8332H4.85327V12.3578Z" fill="var(--text-color)" stroke="var(--text-color)" stroke-width="1.89596" stroke-linejoin="round" />
                                                                <rect x="-0.886582" y="0.886582" width="1.77316" height="1.77316" rx="0.886582" transform="matrix(-1 0 0 1 14.3247 21.7786)" fill="var(--text-color)" stroke="var(--text-color)" stroke-width="1.77316" />
                                                                <circle cx="10.3026" cy="12.8327" r="1.57997" fill="var(--text-color)" />
                                                                <circle cx="16.6224" cy="12.8328" r="1.57997" fill="var(--text-color)" />
                                                            </g>
                                                            <defs>
                                                                <clipPath id="clip0_584_27400">
                                                                    <rect width="25.2795" height="25.2795" fill="white" transform="translate(0.822754 0.0455322)" />
                                                                </clipPath>
                                                            </defs>
                                                        </svg>
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <span className="text-color font-p-medium" style={{ fontWeight: '700' }}>Need assistance with updating or selecting a new plan?</span>
                                                        <span className="text-color font-p-small" style={{ fontWeight: '300' }}>Answer a few questions and we'll find options that fit your needs.</span>
                                                    </div>
                                                    <button className="button-text-color bg-[#B5D7D1] px-3 py-2 font-button button-shadow" style={{ borderRadius: '6px' }}>Get Started</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Add New Payment Method */}
                        {isOpenPaymentMethod && (
                            <div id="static-modal" data-modal-backdrop="static" aria-hidden="true" className="fixed inset-0 z-50  flex justify-center items-center backdrop-brightness-50"

                            >
                                <div className="textThemeColor relative p-4 w-[50%] h-[60%]  mt-[60px] mb-[50px] flex flex-col px-6 py-7 bg-white rounded-2xl shadow-2xl content" style={{ overflowY: 'auto', width: '40%' }}>
                                    <div className="flex flex-col">
                                        <div className="flex gap-5 justify-between w-full pb-3">
                                            <div className="flex gap-5">
                                                <span className="button-text-color font-p-large" style={{ fontWeight: '700' }}>Add New Payment Method</span>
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
                                                    <span className="button-text-color font-p-small py-1.5" style={{ fontWeight: '700' }}>Primary Contact</span>
                                                    <span className="button-text-color font-p-small py-1.5" style={{ fontWeight: '700' }}>Address</span>
                                                    <span className="button-text-color font-p-small py-1.5" style={{ fontWeight: '700' }}>Phone Number</span>
                                                    <span className="button-text-color font-p-small py-1.5" style={{ fontWeight: '700' }}>Website</span>
                                                </div>
                                                <div className="flex flex-col">
                                                    <div className="flex gap-3 py-1.5">
                                                        <span className="button-text-color font-p-small" style={{ fontWeight: '400' }}>John Smith, COO</span>
                                                        <span className="flex justify-center items-center footnote-small text-[#fff] px-3 bg-[#CA2430] rounded-lg py-0.5" style={{ fontWeight: '400' }}>1587 Prime</span>
                                                    </div>
                                                    <span className="button-text-color font-p-small py-1.5" style={{ fontWeight: '400' }}>4381 NW N River Dr, Kansas City, KS 66012</span>
                                                    <span className="button-text-color font-p-small py-1.5" style={{ fontWeight: '400' }}>+01234567890</span>
                                                    <span className="button-text-color font-p-small py-1.5" style={{ fontWeight: '400' }}>https://www.1587prime.com</span>
                                                </div>
                                            </div>
                                            <div className="flex gap-5">
                                                <div className="flex flex-col py-1.5">
                                                    <span className="py-1.5 mt-[4px] button-text-color">**** **** **** **48</span>
                                                    <span className="py-1.5 mt-[3px] button-text-color">********48</span>

                                                </div>
                                                <div className="flex flex-col py-1.5 gap-2">
                                                    <div className="py-1.5">
                                                        <span className="text-[#B5D7D1] px-3 py-0.5 bg-[#2E746E] rounded-lg footnote-small" style={{ fontWeight: '400' }}>Visa</span>
                                                    </div>
                                                    <div className="flex gap-2 py-1.5 items-center">
                                                        <span className="text-[#2B3E50] bg-[#B5D7D1] px-3 py-0.5 bg-[#B5D7D1] rounded-lg footnote-small" style={{ fontWeight: '400' }}>ACH</span>
                                                        <div className="flex gap-2">
                                                            <span className="button-text-color" style={{ fontSize: '12px', fontWeight: '400' }}> + Make Primary</span>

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
                                                    <span className="button-text-color" style={{ fontWeight: '500', letterSpacing: '0.359px' }}>Payment Method</span><span className="text-red">*</span>
                                                </div>
                                                <div className="relative flex flex-col ">
                                                    <div className="flex  border items-center gap-3 px-2 w-[130px] rounded-md py-1.5 mt-2">
                                                        <span className="button-text-color" style={{ fontWeight: '400' }}>{selectionCard}</span>
                                                        <Image src={dropDown} alt="" onClick={dropDownCardClick} />
                                                    </div>
                                                    {isCardOpen && (
                                                        <div className="absolute mt-1 w-[110px] bg-white shadow-lg top-[26%]">
                                                            {paymentMethods.map((option, index) => (
                                                                <div
                                                                    key={index}
                                                                    className="px-2 py-1.5 hover:bg-gray-100 cursor-pointer button-text-color font-p-small"
                                                                    onClick={() => {
                                                                        dropDownCardOptionClick(option);
                                                                        setPaymentMethods([option]);
                                                                    }}
                                                                    style={{ fontWeight: '400' }}
                                                                >
                                                                    {option}
                                                                </div>
                                                            ))}
                                                            <div
                                                                className="px-2 py-1.5 hover:bg-gray-100 cursor-pointer button-text-color font-p-small"
                                                                onClick={() => {
                                                                    const newMethod = prompt("Enter new payment method:");
                                                                    if (newMethod) addNewPaymentMethod(newMethod);
                                                                }}
                                                                style={{ fontWeight: '400' }}
                                                            >
                                                                + Add New Method
                                                            </div>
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
                                                <button className="px-8 py-1.5 whitespace-nowrap rounded-md bg-[#E1E1E1] font-button button-shadow button-text-color max-md:px-5" onClick={closeModalDailog}>Cancel</button>
                                                <button
                                                    onClick={savePaymentMethodToBillingProfile}
                                                    className="bg-[#ffb2a4] rounded-md font-button button-shadow p-[10px] button-text-color font-family salmon-border-color"
                                                >
                                                    Save Payment Method
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                        {/* Edit Billing Profile */}
                        {(isEditBillingProfileOpen && editingBillingProfile) && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50">
                                <div className="dark-card rounded-lg p-6 max-w-2xl w-full overflow-y-auto max-h-[90vh]">
                                    <div className="flex justify-between items-center mb-4">
                                        <h2 className="text-xl font-bold text-color">Edit Billing Profile</h2>
                                        <button onClick={() => setEditingBillingProfile(null)}>
                                            <img
                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                className="w-5 h-5"
                                                alt="Close"
                                            />
                                        </button>
                                    </div>

                                    <form
                                        onSubmit={(e) => {
                                            e.preventDefault();
                                            const updatedProfiles = billingProfiles.map((profile) =>
                                                profile.billingProfileId === editingBillingProfile.billingProfileId
                                                    ? editingBillingProfile
                                                    : profile
                                            );
                                            setBillingProfiles(updatedProfiles);
                                            setEditingBillingProfile(null);
                                        }}
                                    >
                                        <div className="space-y-6">
                                            {/* Billing Profile Details */}
                                            <div>
                                                <label className="block text-sm font-medium text-color">Billing Profile Name</label>
                                                <input
                                                    type="text"
                                                    value={editingBillingProfile.name}
                                                    onChange={(e) =>
                                                        setEditingBillingProfile({
                                                            ...editingBillingProfile,
                                                            name: e.target.value,
                                                        })
                                                    }
                                                    className="mt-1 block w-full rounded-md border border-gray-300 p-2 text-color modal-input-bg"
                                                    required
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-color">Billing Profile Contact</label>
                                                <select
                                                    value={editingBillingProfile.billingPerson}
                                                    onChange={(e) =>
                                                        setEditingBillingProfile({
                                                            ...editingBillingProfile,
                                                            billingPerson: e.target.value,
                                                        })
                                                    }
                                                    className="mt-1 block w-full rounded-md border border-gray-300 p-2 text-color modal-input-bg"
                                                    required
                                                >
                                                    <option value="" disabled>
                                                        Select Contact
                                                    </option>
                                                    {usersData.map((user) => (
                                                        <option key={user.id} value={user.firstname}>
                                                            {user.firstname}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>

                                            {/* Concepts Multi-Select */}
                                            <div>
                                                <label className="block text-sm font-medium text-color mb-1">Concepts</label>
                                                <div className="relative inline-block text-left">
                                                    <button
                                                        type="button"
                                                        className="inline-flex justify-center w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 modal-input-bg text-sm font-medium text-color"
                                                        onClick={() => setShowConceptDropdown(!showConceptDropdown)}
                                                    >
                                                        Select Concepts
                                                        <svg
                                                            className="-mr-1 ml-2 h-5 w-5 text-color "
                                                            viewBox="0 0 20 20"
                                                            fill="currentColor"
                                                            aria-hidden="true"
                                                        >
                                                            <path
                                                                fillRule="evenodd"
                                                                d="M5.293 7.293a1 1 0 010 1.414L10 13.414l4.707-4.707a1 1 0 011.414 1.414l-5.4 5.4a1 1 0 01-1.414 0l-5.4-5.4a1 1 0 010-1.414z"
                                                                clipRule="evenodd"
                                                            />
                                                        </svg>
                                                    </button>

                                                    {showConceptDropdown && (
                                                        <div className="origin-top-left absolute mt-2 w-56 rounded-md shadow-lg modal-input-bg ring-1 ring-black ring-opacity-5 focus:outline-none max-h-40 overflow-auto z-50">
                                                            {concepts.map((concept) => (
                                                                <div key={concept.name} className="flex items-center gap-2 p-2 modal-input-bg">
                                                                    <input
                                                                        type="checkbox"
                                                                        checked={editingBillingProfile.associatedConcepts?.includes(concept.name)}
                                                                        onChange={() => {
                                                                            const updatedConcepts = editingBillingProfile.associatedConcepts?.includes(concept.name)
                                                                                ? editingBillingProfile.associatedConcepts.filter((name) => name !== concept.name)
                                                                                : [...(editingBillingProfile.associatedConcepts || []), concept.name];

                                                                            setEditingBillingProfile({
                                                                                ...editingBillingProfile,
                                                                                associatedConcepts: updatedConcepts,
                                                                            });
                                                                        }}
                                                                    />
                                                                    <span className="text-color text-sm">{concept.name}</span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Locations Multi-Select */}
                                            {editingBillingProfile.associatedLocations && (
                                                <div>
                                                    <label className="block text-sm font-medium button-text-color mb-1">Associated Locations</label>
                                                    <div className="border rounded p-2 max-h-40 overflow-auto">
                                                        {locations.map((loc) => (
                                                            <div key={loc.id} className="flex items-center gap-2">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={editingBillingProfile.associatedLocations.includes(loc.id)}
                                                                    onChange={() => {
                                                                        const updatedLocations = editingBillingProfile.associatedLocations.includes(loc.id)
                                                                            ? editingBillingProfile.associatedLocations.filter((id) => id !== loc.id)
                                                                            : [...editingBillingProfile.associatedLocations, loc.id];

                                                                        setEditingBillingProfile({
                                                                            ...editingBillingProfile,
                                                                            associatedLocations: updatedLocations,
                                                                        });
                                                                    }}
                                                                />
                                                                <span className="text-color text-sm">{loc.name}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {/* Payment Methods */}
                                            <div className="space-y-4">
                                                <h3 className="text-lg font-semibold text-color">Payment Methods</h3>

                                                {/* Existing Payment Methods */}
                                                {editingBillingProfile.paymentMethods.map((method, index) => (
                                                    <div key={index} className="flex items-center gap-4 p-2 border rounded modal-input-bg">
                                                        <img
                                                            src={method.imageUrl}
                                                            alt={method.type}
                                                            className="w-8 h-8 object-contain"
                                                        />
                                                        <div className="flex-grow">
                                                            <div className="font-medium text-color">{method.type}</div>
                                                            <div className="text-sm text-gray-500">{method.details}</div>
                                                        </div>
                                                        {method.isPrimary && <span className="text-sm text-green-600">Primary</span>}
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                const updatedMethods = editingBillingProfile.paymentMethods.filter((_, i) => i !== index);
                                                                setEditingBillingProfile({
                                                                    ...editingBillingProfile,
                                                                    paymentMethods: updatedMethods,
                                                                });
                                                            }}
                                                            className="text-red-500"
                                                        >
                                                            Remove
                                                        </button>
                                                    </div>
                                                ))}

                                                <div className="border rounded p-4 modal-input-bg">
                                                    <div className="grid grid-cols-2 gap-4">
                                                        <div>
                                                            <label className="block text-sm font-medium text-color">Payment Type</label>
                                                            <select
                                                                required
                                                                value={newPaymentMethod.type}
                                                                onChange={(e) => {
                                                                    const selectedType = PAYMENT_TYPES.find((t) => t.type === e.target.value);
                                                                    setNewPaymentMethod({
                                                                        ...newPaymentMethod,
                                                                        type: e.target.value,
                                                                        imageUrl: selectedType?.imageUrl || '',
                                                                    });
                                                                }}
                                                                className="mt-1 block w-full rounded-md border border-gray-300 p-2 text-color modal-input-bg"
                                                            >
                                                                <option value="" disabled>
                                                                    Select Payment Type
                                                                </option>
                                                                {PAYMENT_TYPES.map((type) => (
                                                                    <option key={type.type} value={type.type}>
                                                                        {type.type}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                        </div>
                                                        <div>
                                                            <label className="block text-sm font-medium text-color">Details</label>
                                                            <input
                                                                type="text"
                                                                value={newPaymentMethod.details}
                                                                onChange={(e) =>
                                                                    setNewPaymentMethod({
                                                                        ...newPaymentMethod,
                                                                        details: e.target.value,
                                                                    })
                                                                }
                                                                className="mt-1 block w-full rounded-md border border-gray-300 p-2 text-color modal-input-bg"
                                                                placeholder={
                                                                    newPaymentMethod.type === 'Credit Card'
                                                                        ? 'Enter card number'
                                                                        : newPaymentMethod.type === 'PayPal'
                                                                            ? 'Enter PayPal email'
                                                                            : 'Enter ACH details'
                                                                }
                                                            />
                                                        </div>
                                                    </div>

                                                    {newPaymentMethod.type === 'ACH' && (
                                                        <div className="grid grid-cols-2 gap-4 mt-4">
                                                            <div>
                                                                <label className="block text-sm font-medium text-color">Routing Number</label>
                                                                <input
                                                                    type="text"
                                                                    className="mt-1 block w-full rounded-md border border-gray-300 p-2 text-color modal-input-bg"
                                                                    value={newPaymentMethod.routingNumber || ''}
                                                                    onChange={(e) =>
                                                                        setNewPaymentMethod({
                                                                            ...newPaymentMethod,
                                                                            routingNumber: e.target.value,
                                                                        })
                                                                    }
                                                                    placeholder="Enter routing number"
                                                                    required
                                                                />
                                                            </div>
                                                            <div>
                                                                <label className="block text-sm font-medium text-color">Account Number</label>
                                                                <input
                                                                    type="text"
                                                                    className="mt-1 block w-full rounded-md border border-gray-300 p-2 text-color modal-input-bg"
                                                                    value={newPaymentMethod.accountNumber || ''}
                                                                    onChange={(e) =>
                                                                        setNewPaymentMethod({
                                                                            ...newPaymentMethod,
                                                                            accountNumber: e.target.value,
                                                                        })
                                                                    }
                                                                    placeholder="Enter account number"
                                                                    required
                                                                />
                                                            </div>
                                                        </div>
                                                    )}

                                                    <div className="mt-2">
                                                        <label className="flex items-center">
                                                            <input
                                                                type="checkbox"
                                                                checked={newPaymentMethod.isPrimary}
                                                                onChange={(e) =>
                                                                    setNewPaymentMethod({
                                                                        ...newPaymentMethod,
                                                                        isPrimary: e.target.checked,
                                                                    })
                                                                }
                                                                className="mr-2 text-color"
                                                            />
                                                            <span className="text-sm text-color">Set as primary payment method</span>
                                                        </label>
                                                    </div>

                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            const updatedMethods = editingBillingProfile.paymentMethods.slice();
                                                            const alreadyPrimary = updatedMethods.some((m) => m.isPrimary);

                                                            if (!alreadyPrimary && !newPaymentMethod.isPrimary) {
                                                                newPaymentMethod.isPrimary = true;
                                                            }

                                                            updatedMethods.push({ ...newPaymentMethod });
                                                            setEditingBillingProfile({
                                                                ...editingBillingProfile,
                                                                paymentMethods: updatedMethods,
                                                            });

                                                            setNewPaymentMethod({
                                                                type: 'Credit Card',
                                                                details: '',
                                                                routingNumber: '',
                                                                accountNumber: '',
                                                                isPrimary: false,
                                                                imageUrl: 'path/to/credit-card-icon.png',
                                                            });
                                                        }}
                                                        className="mt-2 px-4 py-2 bg-[#FFB2A4] rounded-md button-text-color font-button salmon-border-color button-shadow"
                                                    >
                                                        Add Payment Method
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex justify-end mt-4">
                                            <button
                                                type="button"
                                                onClick={() => setEditingBillingProfile(null)}
                                                className="px-4 py-2 text-gray-600 bg-gray-200 rounded mr-2"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                type="submit"
                                                className="px-4 py-2 bg-[#FFB2A4] rounded button-text-color font-button salmon-border-color button-shadow"
                                            >
                                                Save Changes
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}

                        {isDeleteBillingProfileModalOpen && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-[60]">
                                <div className="dark-card rounded-lg p-6 max-w-md w-full">
                                    <div className="flex justify-between items-center mb-4">
                                        <h2 className="text-xl font-bold text-color">Delete Billing Profile</h2>
                                        <button onClick={() => setIsDeleteBillingProfileModalOpen(false)}>
                                            <img
                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                className="w-5 h-5"
                                                alt="Close"
                                            />
                                        </button>
                                    </div>
                                    <p className="mb-4 text-color">
                                        This action cannot be undone. Please type "<b>delete</b>" to confirm.
                                    </p>
                                    <input
                                        type="text"
                                        value={deleteBillingProfileConfirmText}
                                        onChange={(e) => setDeleteBillingProfileConfirmText(e.target.value)}
                                        className="w-full p-2 border rounded-md mb-4 text-color modal-input-bg"
                                        placeholder="Type 'delete' to confirm"
                                    />
                                    <div className="flex justify-end gap-2">
                                        <button
                                            onClick={() => {
                                                setIsDeleteBillingProfileModalOpen(false);
                                                setDeleteBillingProfileConfirmText('');
                                            }}
                                            className="px-4 py-2 rounded-md text-gray-600 hover:bg-gray-100 button-text-color font-button button-shadow button-gray"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={() => {
                                                if (profileToDelete) {
                                                    handleDeleteBillingProfile(profileToDelete); // Pass only valid string
                                                }
                                                setIsDeleteBillingProfileModalOpen(false);
                                                setDeleteBillingProfileConfirmText('');
                                            }}
                                            disabled={deleteBillingProfileConfirmText.toLowerCase() !== 'delete'}
                                            className={`px-4 py-2 rounded-md text-white ${deleteBillingProfileConfirmText.toLowerCase() === 'delete'
                                                ? 'bg-red-600 hover:bg-red-700 button-shadow salmon-border-color font-button'
                                                : 'bg-red-300 cursor-not-allowed font-button '
                                                }`}
                                        >
                                            Delete
                                        </button>

                                    </div>
                                </div>
                            </div>
                        )}


                        {editGroupModal && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50">
                                <div className="rounded-lg max-w-2xl w-full p-6 dark-card md:max-h-[90vh] max-h-[80vh] overflow-y-auto">
                                    <div className="flex justify-between items-center mb-6">
                                        <h2 className="text-xl font-bold text-color">Edit Contact Information</h2>
                                        <img
                                            onClick={() => setEditGroupModal(false)}
                                            loading="lazy"
                                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                            className="w-5 h-5 cursor-pointer"
                                            alt="Close"
                                        />
                                    </div>

                                    <form onSubmit={handleEditGroupSubmit}>
                                        {/* Primary Contact Information */}
                                        <div className="mb-6">
                                            <h3 className="text-lg font-semibold mb-4 text-color">Primary Contact Information</h3>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm font-medium text-color mb-1">Name</label>
                                                    <input
                                                        type="text"
                                                        required
                                                        name="primaryContact.name"
                                                        value={formData.primaryContact?.name}
                                                        onChange={handleEditGroupChange}
                                                        className="w-full p-2 border rounded-md text-color modal-input-bg"
                                                    />
                                                </div>
                                                {/*<div>
                                                    <label className="block text-sm font-medium text-color mb-1">Title</label>
                                                    <input
                                                        type="text"
                                                        required
                                                        name="primaryContact.title"
                                                        value={formData.primaryContact?.title}
                                                        onChange={handleEditGroupChange}
                                                        className="w-full p-2 border rounded-md text-color modal-input-bg"
                                                    />
                                                </div>
                                                */}
                                                <div>
                                                    <label className="block text-sm font-medium text-color mb-1">Email</label>
                                                    <input
                                                        type="email"
                                                        required
                                                        name="primaryContact.email"
                                                        value={formData.primaryContact?.email}
                                                        onChange={handleEditGroupChange}
                                                        className="w-full p-2 border rounded-md text-color modal-input-bg"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-color mb-1">Phone Number</label>
                                                    <input
                                                        type="tel"
                                                        required
                                                        name="primaryContact.phoneNumber"
                                                        value={formData.primaryContact?.phoneNumber}
                                                        onChange={handleEditGroupChange}
                                                        className="w-full p-2 border rounded-md text-color modal-input-bg"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-color mb-1">Company Name</label>
                                                    <input
                                                        type="text"
                                                        required
                                                        name="name"
                                                        value={formData.name}
                                                        onChange={handleEditGroupChange}
                                                        className="w-full p-2 border rounded-md text-color modal-input-bg"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Group Information */}
                                        {/*
                                        <div className="mb-6">
                                            <h3 className="text-lg font-semibold mb-4 text-color">Group Information</h3>
                                            <div className="grid grid-cols-1 gap-4">
                                                <div>
                                                    <label className="block text-sm font-medium text-color mb-1">Group Name</label>
                                                    <input
                                                        type="text"
                                                        required
                                                        name="name"
                                                        value={formData.name}
                                                        onChange={handleEditGroupChange}
                                                        className="w-full p-2 border rounded-md text-color modal-input-bg"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-color mb-1">Group Mailing Address</label>
                                                    <input
                                                        type="text"
                                                        required
                                                        name="groupMailingAddress"
                                                        value={formData.address}
                                                        onChange={handleEditGroupChange}
                                                        className="w-full p-2 border rounded-md text-color modal-input-bg"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-color mb-1">Country</label>
                                                    <input
                                                        type="text"
                                                        required
                                                        name="country"
                                                        value={formData.country}
                                                        onChange={handleEditGroupChange}
                                                        className="w-full p-2 border rounded-md text-color modal-input-bg"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-color mb-1">Group TIN/EIN</label>
                                                    <input
                                                        type="text"
                                                        required
                                                        name="tinEinVat"
                                                        value={formData.tinEinVat}
                                                        onChange={handleEditGroupChange}
                                                        className="w-full p-2 border rounded-md text-color modal-input-bg"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        */}

                                        <div className="flex justify-end gap-4">
                                            <button
                                                type="button"
                                                onClick={() => setEditGroupModal(false)}
                                                className="px-4 py-2 footnote-p-small rounded-md button-text-color bg-[#EDE9E7] hover:bg-gray-50"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                type="submit"

                                                className="px-4 py-2 bg-[#FFB2A4] font-p-small button-text-color rounded-md hover:bg-[#ff9e8a] button-shadow salmon-border-color"
                                            >
                                                Save Changes
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}
                        {/* Add New Concept Modal */}
                        {isAddConceptModalOpen && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50">
                                <div className="dark-card rounded-lg max-w-2xl w-full p-6 md:max-h-[90vh] max-h-[80vh] overflow-y-auto cardColor">
                                    <div className="flex justify-between items-center mb-6">
                                        <h2 className="text-xl font-bold text-color">Add New Concept</h2>
                                        <img
                                            onClick={handleCloseAddConceptModal}
                                            loading="lazy"
                                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                            className="w-5 h-5 cursor-pointer"
                                            alt="Close"
                                        />
                                    </div>

                                    <form onSubmit={handleAddConcept}>
                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-sm font-medium text-color mb-1">
                                                    Concept Name
                                                </label>
                                                <input
                                                    type="text"
                                                    value={newConceptData.name}
                                                    onChange={(e) => setNewConceptData({
                                                        ...newConceptData,
                                                        name: e.target.value
                                                    })}
                                                    className="w-full p-2 border rounded-md text-color modal-input-bg"
                                                    placeholder="Enter concept name"
                                                    required
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-color mb-1">
                                                    Brand Information
                                                </label>
                                                <textarea
                                                    value={newConceptData.information}
                                                    onChange={(e) => setNewConceptData({
                                                        ...newConceptData,
                                                        information: e.target.value
                                                    })}
                                                    className="w-full p-2 border rounded-md text-color modal-input-bg min-h-[100px]"
                                                    placeholder="Enter brand description and details..."
                                                    required
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-color mb-1">
                                                    Primary Language
                                                </label>
                                                <select
                                                    value={newConceptData.language}
                                                    onChange={(e) => setNewConceptData({
                                                        ...newConceptData,
                                                        language: e.target.value
                                                    })}
                                                    className="w-full p-2 border rounded-md text-color modal-input-bg"
                                                    required
                                                >
                                                    <option value="English">English</option>
                                                    <option value="Spanish">Spanish</option>
                                                    <option value="French">French</option>
                                                </select>
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-color mb-1">Default Greeting</label>
                                                <select
                                                    name="selectedGreetingId"
                                                    value={newConceptData.selectedGreetingId}
                                                    onChange={(e) => setNewConceptData({
                                                        ...newConceptData,
                                                        selectedGreetingId: e.target.value
                                                    })}
                                                    className="w-full p-2 border rounded text-color modal-input-bg"
                                                >
                                                    {defaultGreetings.map((greeting) => (
                                                        <option key={greeting.id} value={greeting.id}>
                                                            {`${greeting.start} ${greeting.end}`}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-color mb-1">
                                                    Promotional Message
                                                </label>
                                                <div className="mb-2 text-sm text-gray-500">
                                                    This message will appear between the greeting and closing phrase.
                                                </div>
                                                <textarea
                                                    name="promotionalMessage"
                                                    value={newConceptData.promotionalMessage}
                                                    onChange={(e) => {
                                                        if (e.target.value.length <= 120) {
                                                            setNewConceptData({
                                                                ...newConceptData,
                                                                promotionalMessage: e.target.value
                                                            });
                                                        }
                                                    }}
                                                    placeholder="Enter a promotional message (optional, max 120 characters)"
                                                    className="w-full p-2 border rounded text-color modal-input-bg"
                                                    rows={3}
                                                    maxLength={120}
                                                />
                                                <div className="text-xs text-gray-500 mt-1 flex justify-between">
                                                    <span className="text-color">Max 120 characters</span>
                                                    <span className="text-color">{newConceptData.promotionalMessage.length}/120</span>
                                                </div>
                                            </div>

                                            <div className="">
                                                <label className="block text-sm font-medium text-color mb-1">Greeting Preview</label>
                                                <div className="p-3 bg-gray-50 rounded text-color modal-input-bg border border-gray-300">
                                                    {defaultGreetings.find(g => g.id === newConceptData.selectedGreetingId)?.start.replace('[Concept Name]', newConceptData.name || 'Concept')}
                                                    {newConceptData.promotionalMessage && (
                                                        <>
                                                            {". "}
                                                            {newConceptData.promotionalMessage}
                                                        </>
                                                    )}
                                                    {". "}
                                                    {defaultGreetings.find(g => g.id === newConceptData.selectedGreetingId)?.end}
                                                </div>
                                            </div>



                                            <div>
                                                <label className="block text-sm font-medium text-color mb-1">Social Media Profiles</label>
                                                <div className="flex gap-5 mt-6 items-center w-full">
                                                    <div className="flex flex-col gap-4 w-full">
                                                        {/* Social Media Links Form */}
                                                        <div className="flex items-center gap-3">
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 213 212" fill="none">
                                                                <path d="M130.195 104.79C130.195 104.79 130.195 104.71 130.195 104.67C130.175 104.32 130.155 103.98 130.125 103.64C130.105 103.48 130.095 103.32 130.075 103.16C130.055 102.95 130.025 102.74 129.995 102.54C129.955 102.24 129.905 101.95 129.855 101.66C129.845 101.6 129.835 101.53 129.825 101.47C128.965 96.87 126.765 92.71 123.655 89.42C123.595 89.36 123.535 89.3 123.475 89.24C123.315 89.07 123.145 88.91 122.985 88.75C122.845 88.61 122.705 88.48 122.565 88.35C122.475 88.27 122.385 88.19 122.295 88.11C122.075 87.91 121.845 87.71 121.615 87.52C121.615 87.52 121.595 87.5 121.585 87.5C118.115 84.61 113.865 82.72 109.375 82.18C108.765 82.11 108.155 82.06 107.545 82.04C107.335 82.04 107.115 82.02 106.905 82.01C104.785 81.98 102.745 82.22 100.805 82.68C100.805 82.68 100.785 82.68 100.775 82.68C100.425 82.76 100.085 82.86 99.7452 82.96C99.6252 83 99.4952 83.04 99.3752 83.07C99.1552 83.14 98.9353 83.21 98.7153 83.28C98.4953 83.36 98.2752 83.44 98.0552 83.52C97.9352 83.56 97.8253 83.61 97.7053 83.65C97.4053 83.77 97.1152 83.89 96.8152 84.02C96.7852 84.03 96.7453 84.05 96.7153 84.06C93.5953 85.45 90.8152 87.5 88.5552 90.07C88.5452 90.09 88.5253 90.1 88.5153 90.12C88.2953 90.38 88.0752 90.64 87.8552 90.91C87.8152 90.96 87.7752 91.01 87.7452 91.05C87.5552 91.29 87.3753 91.53 87.1953 91.77C87.1353 91.85 87.0753 91.93 87.0153 92.01C86.8653 92.23 86.7152 92.45 86.5652 92.67C86.4952 92.78 86.4153 92.89 86.3453 93C86.2153 93.2 86.0953 93.41 85.9653 93.62C85.8853 93.75 85.8052 93.89 85.7352 94.02C85.6252 94.22 85.5152 94.42 85.4152 94.62C85.3352 94.77 85.2552 94.91 85.1852 95.06C85.0852 95.26 84.9853 95.46 84.8953 95.66C84.8253 95.81 84.7552 95.97 84.6852 96.12C84.5952 96.33 84.5052 96.54 84.4152 96.75C84.3552 96.9 84.2952 97.05 84.2352 97.2C84.1452 97.43 84.0652 97.66 83.9852 97.89C83.9352 98.03 83.8853 98.17 83.8453 98.3C83.7653 98.55 83.6852 98.81 83.6052 99.07C83.5652 99.19 83.5352 99.31 83.5052 99.43C83.4252 99.71 83.3553 100 83.2853 100.28C83.2653 100.38 83.2353 100.48 83.2153 100.58C83.1453 100.88 83.0853 101.19 83.0253 101.5C83.0053 101.59 82.9852 101.68 82.9752 101.78C82.9252 102.09 82.8753 102.4 82.8353 102.72C82.8253 102.82 82.8052 102.92 82.7952 103.02C82.7552 103.34 82.7253 103.65 82.7053 103.96C82.6953 104.08 82.6852 104.21 82.6752 104.33C82.6552 104.6 82.6453 104.88 82.6353 105.15C82.6353 105.3 82.6152 105.46 82.6152 105.61C82.6152 105.87 82.6152 106.12 82.6152 106.37C82.6152 106.54 82.6152 106.71 82.6152 106.87C82.6152 107.08 82.6353 107.28 82.6553 107.48C82.6653 107.7 82.6753 107.92 82.6953 108.14C82.6953 108.24 82.7152 108.33 82.7252 108.42C83.2152 113.16 85.1352 117.48 88.0552 120.97C91.9552 125.6 97.5452 128.67 103.555 129.42C103.675 129.43 103.795 129.45 103.915 129.46C104.165 129.49 104.415 129.51 104.665 129.53C104.985 129.55 105.305 129.57 105.625 129.59C105.645 129.59 105.655 129.59 105.675 129.59C106.085 129.6 106.485 129.61 106.895 129.59C113.615 129.46 119.635 126.56 123.875 122C126.245 119.43 128.055 116.37 129.115 113.06C129.175 112.86 129.235 112.66 129.295 112.45C129.335 112.3 129.385 112.16 129.425 112.01C129.515 111.69 129.595 111.36 129.665 111.03C129.665 110.99 129.685 110.95 129.695 110.92C129.765 110.6 129.825 110.29 129.885 109.97C129.895 109.91 129.915 109.84 129.925 109.78C129.955 109.6 129.975 109.41 130.005 109.23C130.035 109.01 130.065 108.8 130.095 108.58C130.235 107.29 130.285 106.02 130.225 104.77L130.195 104.79Z" fill="var(--text-color)" />
                                                                <path d="M165.175 74.07C165.155 73.24 165.085 72.41 164.975 71.58C164.595 69.27 164.005 67.06 163.215 64.96C160.055 57.2 153.385 50.75 145.345 48.12C143.295 47.5 141.105 47.08 138.765 46.88C138.635 46.88 138.495 46.86 138.365 46.85C137.035 46.85 135.045 46.85 132.565 46.85C132.555 46.85 132.545 46.85 132.525 46.85C132.275 46.85 131.925 46.85 131.485 46.85C116.885 46.85 88.0752 46.85 78.0552 46.88C75.9652 46.92 74.5152 46.97 73.9452 47.04C73.3652 47.1 72.8052 47.18 72.2452 47.26C72.1752 47.27 72.1152 47.28 72.0452 47.3C71.6852 47.36 71.3252 47.43 70.9752 47.5C63.8352 48.97 58.0653 52.66 54.0353 57.72C50.3753 62.42 48.2752 68.21 47.7352 74.18C47.7252 75.38 47.7052 77.29 47.6852 79.74C47.6852 79.74 47.6852 79.75 47.6852 79.76C47.6852 80.15 47.6852 80.64 47.6752 81.17C47.5552 95.46 47.3552 123.97 47.6052 134.23C47.6552 135.88 47.7252 137.19 47.8052 138.06C47.8052 138.1 47.8052 138.14 47.8152 138.18C48.7052 147 53.0952 154.06 59.7652 158.75C59.8252 158.79 59.8752 158.83 59.9352 158.87C60.4252 159.21 60.9252 159.53 61.4352 159.84C61.6752 159.98 61.9152 160.12 62.1652 160.26C62.4152 160.4 62.6652 160.54 62.9252 160.68C63.2452 160.85 63.5652 161.02 63.8952 161.19C64.0852 161.29 64.2852 161.38 64.4852 161.47C64.9152 161.67 65.3552 161.87 65.8052 162.07C66.2952 162.28 66.7952 162.49 67.3052 162.68C68.6452 163.19 70.0752 163.65 71.5952 164.06C72.1252 164.16 72.6552 164.24 73.1852 164.3C74.5052 164.38 76.7552 164.43 79.6552 164.47C79.8452 164.47 80.0252 164.47 80.2152 164.47C83.1552 164.5 86.1152 164.52 89.0652 164.54C104.185 164.6 125.265 164.46 135.225 164.35C136.325 164.33 137.435 164.32 138.535 164.3C138.645 164.3 138.755 164.3 138.855 164.3C139.325 164.3 139.795 164.26 140.265 164.21C143.955 163.61 147.375 162.3 150.425 160.49C152.975 158.93 155.265 157.07 157.065 155.25C157.855 154.43 158.605 153.58 159.295 152.71C159.435 152.53 159.575 152.35 159.705 152.17C160.685 150.78 161.485 149.55 162.145 148.4C163.375 146.14 164.245 143.83 164.705 141.59C164.925 140.32 165.025 138.98 165.075 137.46C165.075 136.03 165.085 134.15 165.105 131.94C165.105 131.92 165.105 131.9 165.105 131.88C165.155 118.88 165.205 105.87 165.285 92.87C165.295 84.41 165.285 77.26 165.185 74.06L165.175 74.07ZM143.055 107.28C143.055 107.52 143.045 107.76 143.025 108C142.995 108.46 142.965 108.91 142.915 109.36C142.905 109.51 142.885 109.67 142.875 109.82C142.825 110.31 142.755 110.8 142.685 111.28C142.665 111.4 142.655 111.51 142.635 111.63C142.555 112.13 142.465 112.62 142.375 113.11C142.355 113.22 142.335 113.33 142.315 113.43C142.215 113.91 142.105 114.39 141.985 114.87C141.955 114.98 141.925 115.1 141.895 115.21C141.775 115.67 141.645 116.13 141.505 116.58C141.465 116.71 141.425 116.83 141.385 116.96C141.245 117.39 141.105 117.82 140.945 118.25C140.895 118.4 140.835 118.54 140.785 118.69C140.635 119.09 140.475 119.49 140.315 119.88C140.245 120.05 140.175 120.22 140.105 120.38C139.945 120.75 139.785 121.11 139.615 121.47C139.525 121.66 139.435 121.85 139.345 122.03C139.175 122.37 139.015 122.7 138.835 123.03C138.725 123.24 138.615 123.44 138.495 123.65C138.325 123.96 138.155 124.26 137.975 124.56C137.845 124.78 137.705 125 137.575 125.22C137.405 125.5 137.225 125.78 137.045 126.05C136.895 126.28 136.735 126.5 136.575 126.73C136.395 126.99 136.215 127.24 136.035 127.49C135.865 127.72 135.695 127.94 135.515 128.17C135.325 128.41 135.145 128.66 134.945 128.89C134.765 129.11 134.585 129.32 134.405 129.54C134.205 129.78 134.005 130.01 133.795 130.25C133.615 130.45 133.435 130.64 133.255 130.83C133.025 131.07 132.805 131.31 132.575 131.55C132.415 131.71 132.255 131.86 132.095 132.02C131.825 132.28 131.555 132.54 131.285 132.8C131.185 132.9 131.075 132.99 130.965 133.08C124.385 138.97 115.655 142.51 106.095 142.45C105.755 142.45 105.415 142.43 105.075 142.42C105.025 142.42 104.965 142.42 104.915 142.42C104.425 142.4 103.935 142.37 103.445 142.33C103.255 142.32 103.075 142.3 102.885 142.29C102.575 142.26 102.255 142.22 101.945 142.19C101.595 142.15 101.255 142.11 100.915 142.06C100.825 142.05 100.735 142.03 100.645 142.02C95.4952 141.23 90.7152 139.36 86.5252 136.65C86.4952 136.63 86.4752 136.62 86.4452 136.6C86.1052 136.38 85.7652 136.15 85.4352 135.92C85.2352 135.78 85.0352 135.64 84.8452 135.5C84.6652 135.37 84.4952 135.24 84.3152 135.11C83.9552 134.84 83.6052 134.57 83.2552 134.29C83.2352 134.27 83.2052 134.25 83.1852 134.23C76.4452 128.76 71.6152 120.89 70.1552 111.58C70.1352 111.47 70.1152 111.36 70.1052 111.25C70.0452 110.85 69.9952 110.44 69.9552 110.04C69.9252 109.78 69.8952 109.53 69.8652 109.27C69.8352 108.97 69.8152 108.66 69.7952 108.35C69.7752 108.01 69.7452 107.67 69.7352 107.33C69.7352 107.25 69.7252 107.17 69.7252 107.09C69.7252 106.88 69.7252 106.68 69.7252 106.47C69.7252 106.22 69.7052 105.97 69.7052 105.72C69.7052 105.63 69.7052 105.54 69.7052 105.46C69.7052 105 69.7252 104.55 69.7452 104.1C69.7452 103.99 69.7452 103.88 69.7552 103.77C70.3152 93.15 75.4252 83.96 83.0452 77.71C83.1752 77.6 83.3052 77.5 83.4352 77.39C83.6652 77.21 83.8952 77.03 84.1252 76.86C84.4252 76.63 84.7152 76.41 85.0252 76.19C85.0952 76.14 85.1652 76.09 85.2352 76.05C90.8952 72.03 97.7352 69.53 105.155 69.17H105.175C105.265 69.17 105.365 69.17 105.455 69.17C105.945 69.15 106.435 69.13 106.935 69.13C106.965 69.13 106.995 69.13 107.035 69.13C114.275 69.16 121.115 71.53 126.855 75.51C135.735 81.56 141.905 91.36 142.945 102.54C142.955 102.7 142.965 102.85 142.975 103.01C143.015 103.45 143.045 103.89 143.065 104.33C143.065 104.36 143.065 104.4 143.065 104.43C143.065 104.63 143.065 104.83 143.065 105.02C143.065 105.35 143.085 105.68 143.085 106.01C143.085 106.07 143.085 106.13 143.085 106.19C143.085 106.56 143.065 106.94 143.055 107.31V107.28ZM147.265 75.78C146.775 75.94 146.265 76.05 145.735 76.12C141.885 76.71 138.935 74.88 137.345 72.22C136.575 70.98 136.095 69.52 136.015 67.96C135.985 67.44 136.015 66.94 136.085 66.45C136.085 66.44 136.085 66.42 136.085 66.41C136.105 66.27 136.125 66.13 136.155 65.99C136.545 63.75 137.835 61.65 140.215 60.33C141.345 59.65 142.635 59.22 143.995 59.1C147.115 58.72 149.605 60.08 151.195 62.18C152.475 63.75 153.215 65.78 153.165 67.93C153.155 68.51 153.075 69.08 152.955 69.63C152.445 72.32 150.655 74.75 147.255 75.78H147.265Z" fill="var(--text-color)" />
                                                                <path d="M107.286 0.0100001C50.1656 0.32 2.17553 42.79 0.665527 105.73C1.49553 171.53 55.5056 211.57 106.386 211.45C164.166 210.65 212.146 164.32 212.106 105.73C211.776 42.05 159.916 -0.23 107.286 0.0100001ZM140.536 177.2L95.5856 177.28C87.6556 177.3 80.3355 177.31 74.8055 177.33C74.7455 177.33 74.6956 177.32 74.6356 177.31C64.2656 176.98 54.6355 172.62 47.4355 165.88C47.3955 165.84 47.3555 165.8 47.3055 165.77C47.2255 165.69 47.1355 165.61 47.0555 165.53C43.0955 161.82 39.9056 157.34 37.7656 152.23C36.2056 148.6 35.2255 144.73 34.9155 140.73C34.8755 140.27 34.8255 139.82 34.7955 139.35C34.7955 135.42 34.7955 130.99 34.7955 126.23C34.7655 107.93 34.7456 79.45 35.0656 70.33C35.3556 66.31 36.4056 62.43 38.0056 58.78C38.0856 58.59 38.1756 58.39 38.2656 58.2C38.3556 58 38.4555 57.8 38.5455 57.61C42.3455 49.63 48.8955 42.84 56.6855 38.64C56.8755 38.54 57.0756 38.44 57.2656 38.34C57.5056 38.22 57.7455 38.09 57.9855 37.97C62.5155 35.7 67.3355 34.35 72.1055 34.18C72.4655 34.16 72.8255 34.14 73.1855 34.13C81.0555 34.14 91.7555 34.19 102.996 34.23L141.786 34.33C144.686 34.44 147.666 35.06 150.596 36.11C150.746 36.16 150.886 36.21 151.036 36.27C151.266 36.35 151.486 36.44 151.716 36.53C166.776 42.35 178.126 58.63 177.976 73.54V84.29C177.966 102.56 177.966 122.65 177.996 138.1C177.976 138.48 177.946 138.87 177.916 139.25C177.196 157.3 160.816 176.17 140.536 177.2Z" fill="var(--text-color)" />
                                                            </svg>
                                                            <input
                                                                type="text"
                                                                name="links.instagram"
                                                                value={newConceptData.social.instagram}
                                                                onChange={handleInputChange}
                                                                placeholder="Instagram URL"
                                                                className="flex-grow p-2 rounded border text-color modal-input-bg"
                                                            />
                                                        </div>
                                                        <div className="flex items-center gap-3">
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 210 209" fill="none">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M104.955 0.0299999C48.2052 -0.29 0.725169 47.45 0.885169 104.1C1.07517 161.17 47.9852 208.17 104.965 208.17C161.475 207.67 209.115 162.63 209.025 104.09C208.935 46.27 162.095 0.38 104.955 0.0299999ZM138.545 60.37C138.545 60.37 138.515 60.37 138.505 60.37V60.42C137.365 60.38 136.185 60.34 134.995 60.32C126.285 60.32 121.035 61.42 118.105 63.98C118.085 64 118.065 64.01 118.045 64.03C117.875 64.18 117.715 64.34 117.565 64.51C117.505 64.57 117.455 64.63 117.405 64.69C113.445 69.79 114.535 82.7 114.605 88.97L137.565 88.79C137.185 92.1 134.315 109.58 133.875 112.41C129.805 112.43 125.915 112.41 122.165 112.41C119.645 112.41 117.125 112.41 114.615 112.41C114.645 124.09 114.725 164.42 114.615 171.09C114.375 171.09 113.785 171.09 112.935 171.09C108.265 171.09 96.2852 171.09 88.8452 171.09V171.02C88.8452 168.73 88.9552 131.66 88.9952 117.63V112.4H89.0052C86.0052 112.4 70.4552 112.4 68.0652 112.4C68.0652 104.53 68.0152 96.49 68.0652 88.63C70.0752 88.62 85.3151 88.63 88.4751 88.63H89.0152C89.0152 76.34 87.3152 61.8 94.1152 51.27C94.2552 51.05 94.4052 50.84 94.5552 50.62C94.6552 50.48 94.7452 50.34 94.8452 50.2C104.255 36.93 123.495 37.05 138.555 40.25L138.535 50.42C138.535 54.38 138.555 58.19 138.555 60.37H138.545Z" fill="var(--text-color)" />
                                                            </svg>
                                                            <input
                                                                type="text"
                                                                name="links.facebook"
                                                                value={newConceptData.social.facebook}
                                                                onChange={handleInputChange}
                                                                placeholder="Facebook URL"
                                                                className="flex-grow p-2 rounded border text-color modal-input-bg"
                                                            />
                                                        </div>
                                                        <div className="flex items-center gap-3">
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 213 212" fill="none">
                                                                <path d="M146.625 149.6C146.625 149.6 146.555 149.5 146.505 149.43L83.1552 61.86H67.8652C68.5552 62.78 111.175 121.71 126.245 142.49L131.385 149.56C131.385 149.56 131.405 149.59 131.415 149.59H146.635L146.625 149.6Z" fill="var(--text-color)" />
                                                                <path d="M106.305 0.0299983C66.6252 -0.860002 2.45521 29.71 0.595215 105.72C1.77521 168.7 53.7952 212.28 106.315 211.43C155.965 211.09 210.005 174.95 212.035 105.7C212.195 53.69 169.305 -0.520002 106.305 0.0299983ZM169.305 161.62C159.955 161.64 142.105 161.62 128.835 161.61C127.325 161.61 126.145 161.61 125.405 161.61H125.355C125.205 161.61 125.085 161.61 124.975 161.61H124.715C121.895 158.77 100.975 129.06 96.3852 123.16C94.5752 125 92.0052 127.66 88.9652 130.82L71.6752 148.91C67.4452 153.34 63.2552 157.72 59.5752 161.57L59.5352 161.61H57.7952C53.4952 161.61 46.4652 161.61 43.1352 161.61H42.9652C46.3952 157.64 80.3452 123.39 89.6752 112.7C89.0652 111.91 83.7052 104.24 76.8752 94.5C64.6052 77.04 47.6652 52.96 45.5052 50.06C45.4352 49.97 45.3652 49.88 45.3152 49.81C60.0252 50 74.8852 50 89.2352 50C90.4652 51.64 112.515 82.67 115.235 86.09C115.575 85.72 116.615 84.62 118.125 83.05C125.775 75.02 144.155 55.77 149.665 49.86C149.665 49.86 149.665 49.85 149.675 49.84H150.865C154.895 49.84 164.005 49.82 165.855 49.84H166.055C162.945 53.57 128.535 88.77 121.545 96.86C123.045 98.82 136.465 117.02 148.765 133.69C158.245 146.22 166.995 157.83 168.945 160.97C169.155 161.25 169.335 161.48 169.465 161.65C169.435 161.65 169.375 161.65 169.295 161.65L169.305 161.62Z" fill="var(--text-color)" />
                                                            </svg>
                                                            <input
                                                                type="text"
                                                                name="links.twitterx"
                                                                value={newConceptData.social.twitterx}
                                                                onChange={handleInputChange}
                                                                placeholder="Twitter (X) URL"
                                                                className="flex-grow p-2 rounded border text-color modal-input-bg"
                                                            />
                                                        </div>
                                                        <div className="flex items-center gap-3">
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 212 212" fill="none">
                                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M105.715 -9.04314e-07C47.2852 0.179999 -0.574783 47.42 0.00521666 105.73C0.165217 163.14 47.5252 212.01 105.705 211.43C164.995 210.77 211.435 164.16 211.435 105.72C211.275 47.97 163.945 -0.570001 105.715 -9.04314e-07ZM162.295 93.23C159.005 93.75 155.825 93.57 152.835 92.96C149.555 92.34 146.615 91.21 143.975 89.9C138.885 87.45 134.885 84.46 132.585 83.2C132.415 83.11 132.255 83.03 132.095 82.94C132.095 82.94 132.075 82.94 132.075 82.93C131.975 85.72 131.905 88.48 131.845 91.22C131.725 103.47 131.955 123.99 131.975 127.41C132.005 133.82 130.865 139.95 128.535 145.53C128.355 145.97 128.175 146.41 127.985 146.84C127.885 147.07 127.765 147.29 127.655 147.51C127.435 147.97 127.215 148.43 126.975 148.89C124.285 153.99 120.505 158.53 115.575 162.24C113.375 163.91 111.005 165.35 108.495 166.54C94.8552 173.09 77.9052 172.21 65.1352 162.44C64.1152 161.53 63.1552 160.6 62.2252 159.66C60.8852 158.32 59.6352 156.94 58.5052 155.52C58.4552 155.45 58.3952 155.39 58.3352 155.32C58.1352 155.07 57.9452 154.81 57.7552 154.56C52.2152 147.32 49.1052 139.04 49.0952 128.89C49.0952 128.29 49.1152 127.7 49.1352 127.11C49.8552 103.63 66.9852 91.48 88.0952 89.49C90.3252 89.28 92.6052 89.18 94.9152 89.2V100.49C94.9152 103.77 94.9152 106.96 94.9252 109.81C94.7652 109.78 94.6152 109.78 94.4552 109.75C76.8752 107.69 66.9452 125.01 73.2552 138.08C73.3052 138.18 73.3652 138.29 73.4152 138.39C73.5552 138.67 73.7052 138.95 73.8652 139.22C75.2252 141.52 77.1452 143.7 79.6652 145.67C79.9352 145.87 80.1952 146.08 80.4752 146.27C86.5752 150.41 94.1052 150.37 100.085 146.85C100.105 146.84 100.135 146.82 100.155 146.81C100.425 146.65 100.685 146.48 100.945 146.31C104.115 144.16 106.745 141.03 108.425 137.19C108.495 137.03 108.565 136.86 108.635 136.69C108.715 136.5 108.785 136.31 108.865 136.12C109.805 133.57 110.365 130.67 110.445 127.47C110.445 127.16 110.455 126.86 110.445 126.55C110.465 123.57 110.575 63.74 110.605 45.78V40.73C117.395 40.72 124.375 40.71 131.235 40.73C133.585 60.49 140.505 70.96 162.305 71.13C162.305 72.44 162.305 78.68 162.305 84.2V93.25L162.295 93.23Z" fill="var(--text-color)" />
                                                            </svg>
                                                            <input
                                                                type="text"
                                                                name="links.tiktok"
                                                                value={newConceptData.social.tiktok}
                                                                onChange={handleInputChange}
                                                                placeholder="Tik Tok URL"
                                                                className="flex-grow p-2 rounded border text-color modal-input-bg"
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex justify-end gap-4 mt-8">
                                            <button
                                                type="button"
                                                onClick={handleCloseAddConceptModal}
                                                className="px-4 py-2 text-gray-600 bg-gray-50 font-p-small button-text-color border rounded-md hover:bg-gray-50"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                type="submit"
                                                className="px-4 py-2 bg-[#FFB2A4] font-p-small button-text-color rounded-md hover:bg-[#ff9e8a] button-shadow salmon-border-color"
                                            >
                                                Create Concept
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}


                        {isEditConceptModalOpen && editingConceptData && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                                <div className="dark-card rounded-lg max-w-2xl w-full p-6 md:max-h-[90vh] max-h-[80vh] overflow-y-auto cardColor">
                                    <div className="flex justify-between items-center">
                                        <h2 className="text-xl font-bold mb-4 text-color">Edit Concept</h2>
                                        <img
                                            onClick={() => setIsEditConceptModalOpen(false)}
                                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36"
                                            className="w-4 cursor-pointer"
                                            alt="Close"
                                        />
                                    </div>
                                    <form onSubmit={handleSaveConceptEdit}>
                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-sm font-medium text-color mb-1">Concept Name</label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={editingConceptData.name}
                                                    onChange={(e) =>
                                                        setEditingConceptData({
                                                            ...editingConceptData,
                                                            name: e.target.value,
                                                        })
                                                    }
                                                    className="w-full p-2 border rounded text-color modal-input-bg"
                                                    required
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-color mb-1">Brand Information</label>
                                                <textarea
                                                    name="information"
                                                    value={editingConceptData.information}
                                                    onChange={(e) =>
                                                        setEditingConceptData({
                                                            ...editingConceptData,
                                                            information: e.target.value,
                                                        })
                                                    }
                                                    className="w-full p-2 border rounded text-color modal-input-bg"
                                                    rows={4}
                                                    required
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-color mb-1">Primary Language</label>
                                                <select
                                                    name="language"
                                                    value={editingConceptData.language}
                                                    onChange={(e) =>
                                                        setEditingConceptData({
                                                            ...editingConceptData,
                                                            language: e.target.value,
                                                        })
                                                    }
                                                    className="w-full p-2 border rounded text-color modal-input-bg"
                                                >
                                                    <option value="en">English</option>
                                                    <option value="es">Spanish</option>
                                                    <option value="fr">French</option>
                                                </select>
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-color mb-1">Default Greeting</label>
                                                <select
                                                    name="selectedGreetingId"
                                                    value={editingConceptData.greeting}
                                                    onChange={(e) =>
                                                        setEditingConceptData({
                                                            ...editingConceptData,
                                                            selectedGreetingId: e.target.value,
                                                        })
                                                    }
                                                    className="w-full p-2 border rounded text-color modal-input-bg"
                                                >
                                                    {defaultGreetings.map((greeting: any) => (
                                                        <option key={greeting.greeting} value={greeting.greeting}>
                                                            {`${greeting.start} ${greeting.end}`}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-color mb-1">
                                                    Promotional Message
                                                </label>
                                                <div className="mb-2 text-sm text-gray-500">
                                                    This message will appear between the greeting and closing phrase.
                                                </div>
                                                <textarea
                                                    name="promotionalMessage"
                                                    value={editingConceptData.promotionalMessage}
                                                    onChange={(e) => {
                                                        if (e.target.value.length <= 120) {
                                                            setEditingConceptData({
                                                                ...editingConceptData,
                                                                promotionalMessage: e.target.value,
                                                            });
                                                        }
                                                    }}
                                                    placeholder="Enter a promotional message (optional, max 120 characters)"
                                                    className="w-full p-2 border rounded text-color modal-input-bg"
                                                    rows={3}
                                                    maxLength={120}
                                                />
                                                <div className="text-xs text-gray-500 mt-1 flex justify-between">
                                                    <span className="text-color">Max 120 characters</span>
                                                    <span className="text-color">{editingConceptData.promotionalMessage.length}/120</span>
                                                </div>
                                            </div>

                                            <div className="mt-4">
                                                <label className="block text-sm font-medium text-color mb-1">
                                                    Greeting Preview
                                                </label>
                                                <div className="p-3 bg-gray-50 rounded text-color modal-input-bg border border-gray-300">
                                                    {defaultGreetings.find(
                                                        (g) => g.id === editingConceptData.selectedGreetingId
                                                    )?.start.replace("[Concept Name]", editingConceptData.name)}
                                                    {editingConceptData.promotionalMessage && (
                                                        <> {editingConceptData.promotionalMessage}</>
                                                    )}{" "}
                                                    {defaultGreetings.find(
                                                        (g) => g.id === editingConceptData.selectedGreetingId
                                                    )?.end}
                                                </div>
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-color mb-1">
                                                    Social Media Profiles
                                                </label>
                                                <div className="flex gap-5 mt-6 items-center">
                                                    <div className="flex flex-col w-full gap-4">
                                                        {platforms.map((platform) => (
                                                            <div key={platform} className="flex items-center gap-3">
                                                                <div>
                                                                    {(() => {
                                                                        switch (platform) {
                                                                            case "instagram":
                                                                                return (
                                                                                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 213 212" fill="none">
                                                                                        <path d="M130.195 104.79C130.195 104.79 130.195 104.71 130.195 104.67C130.175 104.32 130.155 103.98 130.125 103.64C130.105 103.48 130.095 103.32 130.075 103.16C130.055 102.95 130.025 102.74 129.995 102.54C129.955 102.24 129.905 101.95 129.855 101.66C129.845 101.6 129.835 101.53 129.825 101.47C128.965 96.87 126.765 92.71 123.655 89.42C123.595 89.36 123.535 89.3 123.475 89.24C123.315 89.07 123.145 88.91 122.985 88.75C122.845 88.61 122.705 88.48 122.565 88.35C122.475 88.27 122.385 88.19 122.295 88.11C122.075 87.91 121.845 87.71 121.615 87.52C121.615 87.52 121.595 87.5 121.585 87.5C118.115 84.61 113.865 82.72 109.375 82.18C108.765 82.11 108.155 82.06 107.545 82.04C107.335 82.04 107.115 82.02 106.905 82.01C104.785 81.98 102.745 82.22 100.805 82.68C100.805 82.68 100.785 82.68 100.775 82.68C100.425 82.76 100.085 82.86 99.7452 82.96C99.6252 83 99.4952 83.04 99.3752 83.07C99.1552 83.14 98.9353 83.21 98.7153 83.28C98.4953 83.36 98.2752 83.44 98.0552 83.52C97.9352 83.56 97.8253 83.61 97.7053 83.65C97.4053 83.77 97.1152 83.89 96.8152 84.02C96.7852 84.03 96.7453 84.05 96.7153 84.06C93.5953 85.45 90.8152 87.5 88.5552 90.07C88.5452 90.09 88.5253 90.1 88.5153 90.12C88.2953 90.38 88.0752 90.64 87.8552 90.91C87.8152 90.96 87.7752 91.01 87.7452 91.05C87.5552 91.29 87.3753 91.53 87.1953 91.77C87.1353 91.85 87.0753 91.93 87.0153 92.01C86.8653 92.23 86.7152 92.45 86.5652 92.67C86.4952 92.78 86.4153 92.89 86.3453 93C86.2153 93.2 86.0953 93.41 85.9653 93.62C85.8853 93.75 85.8052 93.89 85.7352 94.02C85.6252 94.22 85.5152 94.42 85.4152 94.62C85.3352 94.77 85.2552 94.91 85.1852 95.06C85.0852 95.26 84.9853 95.46 84.8953 95.66C84.8253 95.81 84.7552 95.97 84.6852 96.12C84.5952 96.33 84.5052 96.54 84.4152 96.75C84.3552 96.9 84.2952 97.05 84.2352 97.2C84.1452 97.43 84.0652 97.66 83.9852 97.89C83.9352 98.03 83.8853 98.17 83.8453 98.3C83.7653 98.55 83.6852 98.81 83.6052 99.07C83.5652 99.19 83.5352 99.31 83.5052 99.43C83.4252 99.71 83.3553 100 83.2853 100.28C83.2653 100.38 83.2353 100.48 83.2153 100.58C83.1453 100.88 83.0853 101.19 83.0253 101.5C83.0053 101.59 82.9852 101.68 82.9752 101.78C82.9252 102.09 82.8753 102.4 82.8353 102.72C82.8253 102.82 82.8052 102.92 82.7952 103.02C82.7552 103.34 82.7253 103.65 82.7053 103.96C82.6953 104.08 82.6852 104.21 82.6752 104.33C82.6552 104.6 82.6453 104.88 82.6353 105.15C82.6353 105.3 82.6152 105.46 82.6152 105.61C82.6152 105.87 82.6152 106.12 82.6152 106.37C82.6152 106.54 82.6152 106.71 82.6152 106.87C82.6152 107.08 82.6353 107.28 82.6553 107.48C82.6653 107.7 82.6753 107.92 82.6953 108.14C82.6953 108.24 82.7152 108.33 82.7252 108.42C83.2152 113.16 85.1352 117.48 88.0552 120.97C91.9552 125.6 97.5452 128.67 103.555 129.42C103.675 129.43 103.795 129.45 103.915 129.46C104.165 129.49 104.415 129.51 104.665 129.53C104.985 129.55 105.305 129.57 105.625 129.59C105.645 129.59 105.655 129.59 105.675 129.59C106.085 129.6 106.485 129.61 106.895 129.59C113.615 129.46 119.635 126.56 123.875 122C126.245 119.43 128.055 116.37 129.115 113.06C129.175 112.86 129.235 112.66 129.295 112.45C129.335 112.3 129.385 112.16 129.425 112.01C129.515 111.69 129.595 111.36 129.665 111.03C129.665 110.99 129.685 110.95 129.695 110.92C129.765 110.6 129.825 110.29 129.885 109.97C129.895 109.91 129.915 109.84 129.925 109.78C129.955 109.6 129.975 109.41 130.005 109.23C130.035 109.01 130.065 108.8 130.095 108.58C130.235 107.29 130.285 106.02 130.225 104.77L130.195 104.79Z" fill="var(--text-color)" />
                                                                                        <path d="M165.175 74.07C165.155 73.24 165.085 72.41 164.975 71.58C164.595 69.27 164.005 67.06 163.215 64.96C160.055 57.2 153.385 50.75 145.345 48.12C143.295 47.5 141.105 47.08 138.765 46.88C138.635 46.88 138.495 46.86 138.365 46.85C137.035 46.85 135.045 46.85 132.565 46.85C132.555 46.85 132.545 46.85 132.525 46.85C132.275 46.85 131.925 46.85 131.485 46.85C116.885 46.85 88.0752 46.85 78.0552 46.88C75.9652 46.92 74.5152 46.97 73.9452 47.04C73.3652 47.1 72.8052 47.18 72.2452 47.26C72.1752 47.27 72.1152 47.28 72.0452 47.3C71.6852 47.36 71.3252 47.43 70.9752 47.5C63.8352 48.97 58.0653 52.66 54.0353 57.72C50.3753 62.42 48.2752 68.21 47.7352 74.18C47.7252 75.38 47.7052 77.29 47.6852 79.74C47.6852 79.74 47.6852 79.75 47.6852 79.76C47.6852 80.15 47.6852 80.64 47.6752 81.17C47.5552 95.46 47.3552 123.97 47.6052 134.23C47.6552 135.88 47.7252 137.19 47.8052 138.06C47.8052 138.1 47.8052 138.14 47.8152 138.18C48.7052 147 53.0952 154.06 59.7652 158.75C59.8252 158.79 59.8752 158.83 59.9352 158.87C60.4252 159.21 60.9252 159.53 61.4352 159.84C61.6752 159.98 61.9152 160.12 62.1652 160.26C62.4152 160.4 62.6652 160.54 62.9252 160.68C63.2452 160.85 63.5652 161.02 63.8952 161.19C64.0852 161.29 64.2852 161.38 64.4852 161.47C64.9152 161.67 65.3552 161.87 65.8052 162.07C66.2952 162.28 66.7952 162.49 67.3052 162.68C68.6452 163.19 70.0752 163.65 71.5952 164.06C72.1252 164.16 72.6552 164.24 73.1852 164.3C74.5052 164.38 76.7552 164.43 79.6552 164.47C79.8452 164.47 80.0252 164.47 80.2152 164.47C83.1552 164.5 86.1152 164.52 89.0652 164.54C104.185 164.6 125.265 164.46 135.225 164.35C136.325 164.33 137.435 164.32 138.535 164.3C138.645 164.3 138.755 164.3 138.855 164.3C139.325 164.3 139.795 164.26 140.265 164.21C143.955 163.61 147.375 162.3 150.425 160.49C152.975 158.93 155.265 157.07 157.065 155.25C157.855 154.43 158.605 153.58 159.295 152.71C159.435 152.53 159.575 152.35 159.705 152.17C160.685 150.78 161.485 149.55 162.145 148.4C163.375 146.14 164.245 143.83 164.705 141.59C164.925 140.32 165.025 138.98 165.075 137.46C165.075 136.03 165.085 134.15 165.105 131.94C165.105 131.92 165.105 131.9 165.105 131.88C165.155 118.88 165.205 105.87 165.285 92.87C165.295 84.41 165.285 77.26 165.185 74.06L165.175 74.07ZM143.055 107.28C143.055 107.52 143.045 107.76 143.025 108C142.995 108.46 142.965 108.91 142.915 109.36C142.905 109.51 142.885 109.67 142.875 109.82C142.825 110.31 142.755 110.8 142.685 111.28C142.665 111.4 142.655 111.51 142.635 111.63C142.555 112.13 142.465 112.62 142.375 113.11C142.355 113.22 142.335 113.33 142.315 113.43C142.215 113.91 142.105 114.39 141.985 114.87C141.955 114.98 141.925 115.1 141.895 115.21C141.775 115.67 141.645 116.13 141.505 116.58C141.465 116.71 141.425 116.83 141.385 116.96C141.245 117.39 141.105 117.82 140.945 118.25C140.895 118.4 140.835 118.54 140.785 118.69C140.635 119.09 140.475 119.49 140.315 119.88C140.245 120.05 140.175 120.22 140.105 120.38C139.945 120.75 139.785 121.11 139.615 121.47C139.525 121.66 139.435 121.85 139.345 122.03C139.175 122.37 139.015 122.7 138.835 123.03C138.725 123.24 138.615 123.44 138.495 123.65C138.325 123.96 138.155 124.26 137.975 124.56C137.845 124.78 137.705 125 137.575 125.22C137.405 125.5 137.225 125.78 137.045 126.05C136.895 126.28 136.735 126.5 136.575 126.73C136.395 126.99 136.215 127.24 136.035 127.49C135.865 127.72 135.695 127.94 135.515 128.17C135.325 128.41 135.145 128.66 134.945 128.89C134.765 129.11 134.585 129.32 134.405 129.54C134.205 129.78 134.005 130.01 133.795 130.25C133.615 130.45 133.435 130.64 133.255 130.83C133.025 131.07 132.805 131.31 132.575 131.55C132.415 131.71 132.255 131.86 132.095 132.02C131.825 132.28 131.555 132.54 131.285 132.8C131.185 132.9 131.075 132.99 130.965 133.08C124.385 138.97 115.655 142.51 106.095 142.45C105.755 142.45 105.415 142.43 105.075 142.42C105.025 142.42 104.965 142.42 104.915 142.42C104.425 142.4 103.935 142.37 103.445 142.33C103.255 142.32 103.075 142.3 102.885 142.29C102.575 142.26 102.255 142.22 101.945 142.19C101.595 142.15 101.255 142.11 100.915 142.06C100.825 142.05 100.735 142.03 100.645 142.02C95.4952 141.23 90.7152 139.36 86.5252 136.65C86.4952 136.63 86.4752 136.62 86.4452 136.6C86.1052 136.38 85.7652 136.15 85.4352 135.92C85.2352 135.78 85.0352 135.64 84.8452 135.5C84.6652 135.37 84.4952 135.24 84.3152 135.11C83.9552 134.84 83.6052 134.57 83.2552 134.29C83.2352 134.27 83.2052 134.25 83.1852 134.23C76.4452 128.76 71.6152 120.89 70.1552 111.58C70.1352 111.47 70.1152 111.36 70.1052 111.25C70.0452 110.85 69.9952 110.44 69.9552 110.04C69.9252 109.78 69.8952 109.53 69.8652 109.27C69.8352 108.97 69.8152 108.66 69.7952 108.35C69.7752 108.01 69.7452 107.67 69.7352 107.33C69.7352 107.25 69.7252 107.17 69.7252 107.09C69.7252 106.88 69.7252 106.68 69.7252 106.47C69.7252 106.22 69.7052 105.97 69.7052 105.72C69.7052 105.63 69.7052 105.54 69.7052 105.46C69.7052 105 69.7252 104.55 69.7452 104.1C69.7452 103.99 69.7452 103.88 69.7552 103.77C70.3152 93.15 75.4252 83.96 83.0452 77.71C83.1752 77.6 83.3052 77.5 83.4352 77.39C83.6652 77.21 83.8952 77.03 84.1252 76.86C84.4252 76.63 84.7152 76.41 85.0252 76.19C85.0952 76.14 85.1652 76.09 85.2352 76.05C90.8952 72.03 97.7352 69.53 105.155 69.17H105.175C105.265 69.17 105.365 69.17 105.455 69.17C105.945 69.15 106.435 69.13 106.935 69.13C106.965 69.13 106.995 69.13 107.035 69.13C114.275 69.16 121.115 71.53 126.855 75.51C135.735 81.56 141.905 91.36 142.945 102.54C142.955 102.7 142.965 102.85 142.975 103.01C143.015 103.45 143.045 103.89 143.065 104.33C143.065 104.36 143.065 104.4 143.065 104.43C143.065 104.63 143.065 104.83 143.065 105.02C143.065 105.35 143.085 105.68 143.085 106.01C143.085 106.07 143.085 106.13 143.085 106.19C143.085 106.56 143.065 106.94 143.055 107.31V107.28ZM147.265 75.78C146.775 75.94 146.265 76.05 145.735 76.12C141.885 76.71 138.935 74.88 137.345 72.22C136.575 70.98 136.095 69.52 136.015 67.96C135.985 67.44 136.015 66.94 136.085 66.45C136.085 66.44 136.085 66.42 136.085 66.41C136.105 66.27 136.125 66.13 136.155 65.99C136.545 63.75 137.835 61.65 140.215 60.33C141.345 59.65 142.635 59.22 143.995 59.1C147.115 58.72 149.605 60.08 151.195 62.18C152.475 63.75 153.215 65.78 153.165 67.93C153.155 68.51 153.075 69.08 152.955 69.63C152.445 72.32 150.655 74.75 147.255 75.78H147.265Z" fill="var(--text-color)" />
                                                                                        <path d="M107.286 0.0100001C50.1656 0.32 2.17553 42.79 0.665527 105.73C1.49553 171.53 55.5056 211.57 106.386 211.45C164.166 210.65 212.146 164.32 212.106 105.73C211.776 42.05 159.916 -0.23 107.286 0.0100001ZM140.536 177.2L95.5856 177.28C87.6556 177.3 80.3355 177.31 74.8055 177.33C74.7455 177.33 74.6956 177.32 74.6356 177.31C64.2656 176.98 54.6355 172.62 47.4355 165.88C47.3955 165.84 47.3555 165.8 47.3055 165.77C47.2255 165.69 47.1355 165.61 47.0555 165.53C43.0955 161.82 39.9056 157.34 37.7656 152.23C36.2056 148.6 35.2255 144.73 34.9155 140.73C34.8755 140.27 34.8255 139.82 34.7955 139.35C34.7955 135.42 34.7955 130.99 34.7955 126.23C34.7655 107.93 34.7456 79.45 35.0656 70.33C35.3556 66.31 36.4056 62.43 38.0056 58.78C38.0856 58.59 38.1756 58.39 38.2656 58.2C38.3556 58 38.4555 57.8 38.5455 57.61C42.3455 49.63 48.8955 42.84 56.6855 38.64C56.8755 38.54 57.0756 38.44 57.2656 38.34C57.5056 38.22 57.7455 38.09 57.9855 37.97C62.5155 35.7 67.3355 34.35 72.1055 34.18C72.4655 34.16 72.8255 34.14 73.1855 34.13C81.0555 34.14 91.7555 34.19 102.996 34.23L141.786 34.33C144.686 34.44 147.666 35.06 150.596 36.11C150.746 36.16 150.886 36.21 151.036 36.27C151.266 36.35 151.486 36.44 151.716 36.53C166.776 42.35 178.126 58.63 177.976 73.54V84.29C177.966 102.56 177.966 122.65 177.996 138.1C177.976 138.48 177.946 138.87 177.916 139.25C177.196 157.3 160.816 176.17 140.536 177.2Z" fill="var(--text-color)" />
                                                                                    </svg>
                                                                                );
                                                                            case "facebook":
                                                                                return (
                                                                                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 210 209" fill="none">
                                                                                        <path fill-rule="evenodd" clip-rule="evenodd" d="M104.955 0.0299999C48.2052 -0.29 0.725169 47.45 0.885169 104.1C1.07517 161.17 47.9852 208.17 104.965 208.17C161.475 207.67 209.115 162.63 209.025 104.09C208.935 46.27 162.095 0.38 104.955 0.0299999ZM138.545 60.37C138.545 60.37 138.515 60.37 138.505 60.37V60.42C137.365 60.38 136.185 60.34 134.995 60.32C126.285 60.32 121.035 61.42 118.105 63.98C118.085 64 118.065 64.01 118.045 64.03C117.875 64.18 117.715 64.34 117.565 64.51C117.505 64.57 117.455 64.63 117.405 64.69C113.445 69.79 114.535 82.7 114.605 88.97L137.565 88.79C137.185 92.1 134.315 109.58 133.875 112.41C129.805 112.43 125.915 112.41 122.165 112.41C119.645 112.41 117.125 112.41 114.615 112.41C114.645 124.09 114.725 164.42 114.615 171.09C114.375 171.09 113.785 171.09 112.935 171.09C108.265 171.09 96.2852 171.09 88.8452 171.09V171.02C88.8452 168.73 88.9552 131.66 88.9952 117.63V112.4H89.0052C86.0052 112.4 70.4552 112.4 68.0652 112.4C68.0652 104.53 68.0152 96.49 68.0652 88.63C70.0752 88.62 85.3151 88.63 88.4751 88.63H89.0152C89.0152 76.34 87.3152 61.8 94.1152 51.27C94.2552 51.05 94.4052 50.84 94.5552 50.62C94.6552 50.48 94.7452 50.34 94.8452 50.2C104.255 36.93 123.495 37.05 138.555 40.25L138.535 50.42C138.535 54.38 138.555 58.19 138.555 60.37H138.545Z" fill="var(--text-color)" />
                                                                                    </svg>
                                                                                );
                                                                            case "twitterx":
                                                                                return (
                                                                                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 213 212" fill="none">
                                                                                        <path d="M146.625 149.6C146.625 149.6 146.555 149.5 146.505 149.43L83.1552 61.86H67.8652C68.5552 62.78 111.175 121.71 126.245 142.49L131.385 149.56C131.385 149.56 131.405 149.59 131.415 149.59H146.635L146.625 149.6Z" fill="var(--text-color)" />
                                                                                        <path d="M106.305 0.0299983C66.6252 -0.860002 2.45521 29.71 0.595215 105.72C1.77521 168.7 53.7952 212.28 106.315 211.43C155.965 211.09 210.005 174.95 212.035 105.7C212.195 53.69 169.305 -0.520002 106.305 0.0299983ZM169.305 161.62C159.955 161.64 142.105 161.62 128.835 161.61C127.325 161.61 126.145 161.61 125.405 161.61H125.355C125.205 161.61 125.085 161.61 124.975 161.61H124.715C121.895 158.77 100.975 129.06 96.3852 123.16C94.5752 125 92.0052 127.66 88.9652 130.82L71.6752 148.91C67.4452 153.34 63.2552 157.72 59.5752 161.57L59.5352 161.61H57.7952C53.4952 161.61 46.4652 161.61 43.1352 161.61H42.9652C46.3952 157.64 80.3452 123.39 89.6752 112.7C89.0652 111.91 83.7052 104.24 76.8752 94.5C64.6052 77.04 47.6652 52.96 45.5052 50.06C45.4352 49.97 45.3652 49.88 45.3152 49.81C60.0252 50 74.8852 50 89.2352 50C90.4652 51.64 112.515 82.67 115.235 86.09C115.575 85.72 116.615 84.62 118.125 83.05C125.775 75.02 144.155 55.77 149.665 49.86C149.665 49.86 149.665 49.85 149.675 49.84H150.865C154.895 49.84 164.005 49.82 165.855 49.84H166.055C162.945 53.57 128.535 88.77 121.545 96.86C123.045 98.82 136.465 117.02 148.765 133.69C158.245 146.22 166.995 157.83 168.945 160.97C169.155 161.25 169.335 161.48 169.465 161.65C169.435 161.65 169.375 161.65 169.295 161.65L169.305 161.62Z" fill="var(--text-color)" />
                                                                                    </svg>
                                                                                );
                                                                            case "tiktok":
                                                                                return (
                                                                                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 212 212" fill="none">
                                                                                        <path fill-rule="evenodd" clip-rule="evenodd" d="M105.715 -9.04314e-07C47.2852 0.179999 -0.574783 47.42 0.00521666 105.73C0.165217 163.14 47.5252 212.01 105.705 211.43C164.995 210.77 211.435 164.16 211.435 105.72C211.275 47.97 163.945 -0.570001 105.715 -9.04314e-07ZM162.295 93.23C159.005 93.75 155.825 93.57 152.835 92.96C149.555 92.34 146.615 91.21 143.975 89.9C138.885 87.45 134.885 84.46 132.585 83.2C132.415 83.11 132.255 83.03 132.095 82.94C132.095 82.94 132.075 82.94 132.075 82.93C131.975 85.72 131.905 88.48 131.845 91.22C131.725 103.47 131.955 123.99 131.975 127.41C132.005 133.82 130.865 139.95 128.535 145.53C128.355 145.97 128.175 146.41 127.985 146.84C127.885 147.07 127.765 147.29 127.655 147.51C127.435 147.97 127.215 148.43 126.975 148.89C124.285 153.99 120.505 158.53 115.575 162.24C113.375 163.91 111.005 165.35 108.495 166.54C94.8552 173.09 77.9052 172.21 65.1352 162.44C64.1152 161.53 63.1552 160.6 62.2252 159.66C60.8852 158.32 59.6352 156.94 58.5052 155.52C58.4552 155.45 58.3952 155.39 58.3352 155.32C58.1352 155.07 57.9452 154.81 57.7552 154.56C52.2152 147.32 49.1052 139.04 49.0952 128.89C49.0952 128.29 49.1152 127.7 49.1352 127.11C49.8552 103.63 66.9852 91.48 88.0952 89.49C90.3252 89.28 92.6052 89.18 94.9152 89.2V100.49C94.9152 103.77 94.9152 106.96 94.9252 109.81C94.7652 109.78 94.6152 109.78 94.4552 109.75C76.8752 107.69 66.9452 125.01 73.2552 138.08C73.3052 138.18 73.3652 138.29 73.4152 138.39C73.5552 138.67 73.7052 138.95 73.8652 139.22C75.2252 141.52 77.1452 143.7 79.6652 145.67C79.9352 145.87 80.1952 146.08 80.4752 146.27C86.5752 150.41 94.1052 150.37 100.085 146.85C100.105 146.84 100.135 146.82 100.155 146.81C100.425 146.65 100.685 146.48 100.945 146.31C104.115 144.16 106.745 141.03 108.425 137.19C108.495 137.03 108.565 136.86 108.635 136.69C108.715 136.5 108.785 136.31 108.865 136.12C109.805 133.57 110.365 130.67 110.445 127.47C110.445 127.16 110.455 126.86 110.445 126.55C110.465 123.57 110.575 63.74 110.605 45.78V40.73C117.395 40.72 124.375 40.71 131.235 40.73C133.585 60.49 140.505 70.96 162.305 71.13C162.305 72.44 162.305 78.68 162.305 84.2V93.25L162.295 93.23Z" fill="var(--text-color)" />
                                                                                    </svg>
                                                                                );
                                                                            default:
                                                                                return null; // Fallback for unrecognized platforms
                                                                        }
                                                                    })()}
                                                                </div>

                                                                <input

                                                                    type="text"
                                                                    value={editingConceptData.social[platform] || ""}
                                                                    onChange={(e) =>
                                                                        setEditingConceptData({
                                                                            ...editingConceptData,
                                                                            social: {
                                                                                ...editingConceptData.social,
                                                                                [platform]: e.target.value,
                                                                            },
                                                                        })
                                                                    }
                                                                    placeholder={`${platform.charAt(0).toUpperCase() + platform.slice(1)} URL`}
                                                                    className="flex-grow p-2 rounded border text-color modal-input-bg"
                                                                />
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex justify-end gap-3 mt-6">
                                            <button
                                                type="button"
                                                onClick={() => setIsEditConceptModalOpen(false)}
                                                className="px-4 py-2 border bg-gray-50 rounded font-p-small button-text-color"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                type="submit"
                                                className="px-4 py-2 bg-[#FFB2A4] font-p-small button-text-color rounded button-shadow salmon-border-color"
                                            >
                                                Save Changes
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}



                        {isAddLocationModalOpen && (
                            <div className="fixed inset-0 z-50 flex justify-center items-center backdrop-brightness-50 p-4">
                                <div className="dark-card rounded-2xl shadow-2xl p-6 w-full max-w-[99%] md:max-w-[80%] lg:max-w-[60%] max-h-[80vh] md:max-h-[85vh] overflow-y-auto relative">
                                    {/* Transition Overlay */}
                                    {isTransitioning && (
                                        <div className="absolute inset-0 bg-opacity-95 z-10 flex flex-col items-center justify-center dark-card">
                                            <div className="w-16 h-16 mb-4">
                                                <svg className="animate-spin" viewBox="0 0 24 24">
                                                    <circle
                                                        className="opacity-25"
                                                        cx="12"
                                                        cy="12"
                                                        r="10"
                                                        stroke="#FFB2A4"
                                                        strokeWidth="4"
                                                        fill="none"
                                                    />
                                                    <path
                                                        className="opacity-75"
                                                        fill="#FFB2A4"
                                                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                    />
                                                </svg>
                                            </div>
                                            <div className="text-lg font-semibold text-gray-800 transition-message">
                                                <span className="text-color">{transitionMessage}</span>
                                                <span className="loading-dot">.</span>
                                                <span className="loading-dot" style={{ animationDelay: '0.2s' }}>.</span>
                                                <span className="loading-dot" style={{ animationDelay: '0.4s' }}>.</span>
                                            </div>
                                        </div>
                                    )}

                                    {/* Success Lottie Animation */}
                                    {isSuccessAnimationVisible && (
                                        <div className="absolute inset-0 bg-opacity-95 z-10 flex flex-col items-center justify-center dark-card">
                                            <div className="w-[400px] h-[300px]">
                                                <Lottie
                                                    options={{
                                                        loop: false,
                                                        autoplay: true,
                                                        animationData: SuccessAnimation,
                                                        rendererSettings: {
                                                            preserveAspectRatio: 'xMidYMid slice',
                                                        },
                                                    }}
                                                    height={400}
                                                    width={400}
                                                />
                                            </div>
                                            <div className="text-lg font-semibold text-gray-800 mt-1 text-color">
                                                Location successfully created!
                                            </div>
                                        </div>
                                    )}

                                    {/* Modal Header */}
                                    <div className="flex justify-between items-center border-b pb-3">
                                        <h2 className="text-color font-p-large font-bold">Add New Location</h2>
                                        <img
                                            onClick={() => {
                                                setIsAddLocationModalOpen(false);
                                                setCurrentStep(1);
                                                setNewLocationData(initialLocationData);
                                            }}
                                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36"
                                            className="w-4 cursor-pointer"
                                            alt="Close"
                                        />
                                    </div>

                                    {/* Progress Bar */}
                                    <div className="my-4">
                                        <style>{particleStyles}</style>
                                        <div className="flex justify-between mb-2">
                                            {Object.entries(stepTitles).map(([step, title]) => (
                                                <div
                                                    key={step}
                                                    className={`text-sm ${parseInt(step) === currentStep ? 'pill-color-location-text font-bold' : 'text-gray-400'}`}
                                                >
                                                    {title}
                                                </div>
                                            ))}
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                            <div
                                                className="pill-color-location h-2 rounded-full transition-all duration-300 relative overflow-visible"
                                                style={{
                                                    width:
                                                        currentStep === 1
                                                            ? newLocationData.name
                                                                ? '25%'
                                                                : '5%'
                                                            : `${(currentStep / totalSteps) * 100}%`,
                                                }}
                                            >
                                                <div className="absolute top-0 right-0">
                                                    {showParticles && currentStep > 0 && currentStep <= totalSteps && createParticles()}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Form Content */}
                                    <form onSubmit={handleAddLocation} className="mt-6">
                                        <div className="step-transition">
                                            {/* Step 1: Location Search */}
                                            {currentStep === 1 && (
                                                <div className="space-y-4">
                                                    <h3 className="text-color font-bold text-lg">Search Location</h3>

                                                    {/* Google Places Autocomplete */}
                                                    <div className="relative">
                                                        <input
                                                            ref={googleSearchInputRef}
                                                            type="text"
                                                            placeholder="Search for a business..."
                                                            className="w-full p-2 border rounded text-color modal-input-bg"
                                                            style={{ zIndex: 1 }}
                                                        />
                                                        {/* Loading indicator */}
                                                        {isSearching && (
                                                            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                                                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-[#FFB2A4]"></div>
                                                            </div>
                                                        )}
                                                    </div>

                                                    {/* Map Display */}

                                                    <div id="map"
                                                        className="w-full h-[400px] rounded-lg overflow-hidden border modal-input-bg"
                                                        style={{ height: '400px' }}></div>



                                                </div>
                                            )}

                                            {/* Step 2: Location Details */}
                                            {currentStep === 2 && (
                                                <div className="space-y-4">
                                                    <h3 className="text-color font-bold text-lg">Location Details</h3>
                                                    <div className="grid grid-cols-1 gap-4">
                                                        <div>
                                                            <label className="block text-sm font-medium text-gray-700 mb-1 text-color">Business Name</label>
                                                            <input
                                                                type="text"
                                                                className="w-full p-2 border rounded bg-gray-100 text-color modal-input-bg"
                                                                value={getCleanBusinessName(newLocationData.name || "")}
                                                                onChange={(e) => {
                                                                    const cleanedName = getCleanBusinessName(e.target.value);
                                                                    setNewLocationData({
                                                                        ...newLocationData,
                                                                        name: cleanedName,
                                                                    });
                                                                }}
                                                                placeholder="Enter business name"
                                                            />
                                                        </div>

                                                        <div>
                                                            <label className="block text-sm font-medium text-color mb-1">
                                                                Casual Name (Optional)
                                                                <span className="text-sm text-gray-500 ml-2">
                                                                    Leave blank to use business name
                                                                </span>
                                                            </label>
                                                            <input
                                                                type="text"
                                                                className="w-full p-2 border rounded text-color modal-input-bg"
                                                                value={newLocationData.casualName}
                                                                onChange={(e) => setNewLocationData({
                                                                    ...newLocationData,
                                                                    casualName: e.target.value
                                                                })}
                                                                placeholder={newLocationData.name}
                                                            />
                                                        </div>

                                                        <div>
                                                            <label className="block text-sm font-medium text-color mb-1">Address</label>
                                                            <input
                                                                type="text"
                                                                className="w-full p-2 border rounded bg-gray-100 text-color modal-input-bg  "
                                                                value={newLocationData.address}
                                                                readOnly
                                                            />
                                                        </div>

                                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                            <div>
                                                                <label className="block text-sm font-medium text-color mb-1">Phone Number</label>
                                                                <input
                                                                    type="tel"
                                                                    className="w-full p-2 border rounded bg-gray-100 text-color modal-input-bg  "
                                                                    value={newLocationData.phoneNumber}
                                                                    readOnly
                                                                />
                                                            </div>

                                                            <div>
                                                                <label className="block text-sm font-medium text-color mb-1">Website</label>
                                                                <input
                                                                    type="url"
                                                                    className="w-full p-2 border rounded bg-gray-100 text-color modal-input-bg  "
                                                                    value={newLocationData.about.website}
                                                                    readOnly
                                                                />
                                                            </div>
                                                        </div>

                                                        <div className="flex flex-wrap gap-4">
                                                            {/* Jinni Phone Number Section */}
                                                            {/*
                                                            <div className="flex flex-col flex-1 min-w-[300px]">
                                                                <div>
                                                                    <div className="flex items-center gap-2">
                                                                        <label className="block text-sm font-medium text-color mb-1">Jīnnī Phone Number</label>

                                                                        <div className="relative group">
                                                                            <svg className="w-5 h-5 cursor-pointer animate-jiggle opacity-50" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                                <path d="M5.84773 1.20965C6.00149 0.794129 6.5892 0.794128 6.74295 1.20965L7.78755 4.03263C7.83589 4.16327 7.93889 4.26627 8.06953 4.31461L10.8925 5.35921C11.308 5.51296 11.308 6.10067 10.8925 6.25443L8.06953 7.29903C7.93889 7.34737 7.83589 7.45037 7.78755 7.58101L6.74296 10.404C6.5892 10.8195 6.00149 10.8195 5.84773 10.404L4.80314 7.58101C4.7548 7.45037 4.65179 7.34737 4.52116 7.29903L1.69818 6.25443C1.28265 6.10067 1.28265 5.51296 1.69818 5.35921L4.52116 4.31461C4.65179 4.26627 4.7548 4.16327 4.80314 4.03263L5.84773 1.20965Z" fill="var(--tooltip-color)" />
                                                                                <path d="M13.4742 7.32915C13.5767 7.05214 13.9685 7.05214 14.071 7.32915L14.7316 9.11437C14.7638 9.20146 14.8325 9.27013 14.9196 9.30236L16.7048 9.96295C16.9818 10.0655 16.9818 10.4573 16.7048 10.5598L14.9196 11.2204C14.8325 11.2526 14.7638 11.3212 14.7316 11.4083L14.071 13.1936C13.9685 13.4706 13.5767 13.4706 13.4742 13.1936L12.8136 11.4083C12.7813 11.3212 12.7127 11.2526 12.6256 11.2204L10.8404 10.5598C10.5634 10.4573 10.5634 10.0655 10.8404 9.96295L12.6256 9.30236C12.7127 9.27013 12.7813 9.20146 12.8136 9.11437L13.4742 7.32915Z" fill="var(--tooltip-color)" />
                                                                            </svg>
                                                                            <div className="absolute w-[300px] bg-gray-800 text-white text-xs rounded-lg px-2 py-1 bottom-full left-1/2 transform -translate-x-1/2 mb-2 shadow-lg tooltip">
                                                                                Select a Jīnnī phone number. If you don’t like the number selected, click the button to generate a new one based on your business area code.
                                                                            </div>
                                                                        </div>
                                                                    </div>

                                                                    <div className="flex gap-2">
                                                                        <input
                                                                            type="tel"
                                                                            className="w-full p-2 border rounded bg-gray-100 text-color modal-input-bg"
                                                                            value={newLocationData.about.jinniPhoneNumber || ""}
                                                                            readOnly
                                                                        />
                                                                        <button
                                                                            type="button"
                                                                            onClick={handleJinniPhoneNumberUpdate}
                                                                            className="p-2 bg-[#FFB2A4] rounded button-shadow salmon-border-color"
                                                                        >
                                                                            <img
                                                                                src="https://cdn.builder.io/api/v1/image/assets%2F30d4beefa4e34f04b1c767f4598e057f%2F248ce74c37b64d95ba7ea8e9ae0f5c2e"
                                                                                alt="Refresh"
                                                                                className="w-4 h-4"
                                                                            />
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            */
                                                            }

                                                            {/* Concept Selector Section */}
                                                            <div className="flex flex-col flex-1 min-w-[300px]">
                                                                <div className="flex items-center gap-2 group">
                                                                    <label className="block text-sm font-medium text-color mb-1">Select Concept</label>

                                                                    {/* Tooltip Icon */}
                                                                    <div className="relative">
                                                                        <svg className="w-5 h-5 cursor-pointer animate-jiggle opacity-50" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                            <path d="M5.84773 1.20965C6.00149 0.794129 6.5892 0.794128 6.74295 1.20965L7.78755 4.03263C7.83589 4.16327 7.93889 4.26627 8.06953 4.31461L10.8925 5.35921C11.308 5.51296 11.308 6.10067 10.8925 6.25443L8.06953 7.29903C7.93889 7.34737 7.83589 7.45037 7.78755 7.58101L6.74296 10.404C6.5892 10.8195 6.00149 10.8195 5.84773 10.404L4.80314 7.58101C4.7548 7.45037 4.65179 7.34737 4.52116 7.29903L1.69818 6.25443C1.28265 6.10067 1.28265 5.51296 1.69818 5.35921L4.52116 4.31461C4.65179 4.26627 4.7548 4.16327 4.80314 4.03263L5.84773 1.20965Z" fill="var(--tooltip-color)" />
                                                                            <path d="M13.4742 7.32915C13.5767 7.05214 13.9685 7.05214 14.071 7.32915L14.7316 9.11437C14.7638 9.20146 14.8325 9.27013 14.9196 9.30236L16.7048 9.96295C16.9818 10.0655 16.9818 10.4573 16.7048 10.5598L14.9196 11.2204C14.8325 11.2526 14.7638 11.3212 14.7316 11.4083L14.071 13.1936C13.9685 13.4706 13.5767 13.4706 13.4742 13.1936L12.8136 11.4083C12.7813 11.3212 12.7127 11.2526 12.6256 11.2204L10.8404 10.5598C10.5634 10.4573 10.5634 10.0655 10.8404 9.96295L12.6256 9.30236C12.7127 9.27013 12.7813 9.20146 12.8136 9.11437L13.4742 7.32915Z" fill="var(--tooltip-color)" />
                                                                        </svg>

                                                                        {/* Tooltip */}
                                                                        <div className="absolute w-[300px] bg-gray-800 text-white text-xs rounded-lg px-2 py-1 bottom-full left-1/2 transform -translate-x-1/2 mb-2 shadow-lg tooltip">
                                                                            Select an existing concept, or leave blank to automatically create a new one based on the business name. If a concept already exists for this location, it will be used.
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                <select
                                                                    className="w-full p-2 border rounded bg-gray-100 text-color modal-input-bg"
                                                                    value={newLocationData.selectedConcept || ""}
                                                                    onChange={(e) => {
                                                                        e.preventDefault();
                                                                        setNewLocationData((prevData) => ({
                                                                            ...prevData,
                                                                            selectedConcept: e.target.value,
                                                                        }));
                                                                    }}
                                                                >
                                                                    <option value="" className="text-color">-- Select Concept (Optional) --</option>
                                                                    {concepts.map((concept, idx) => (
                                                                        <option key={idx} value={concept.name} className="text-color">
                                                                            {concept.name}
                                                                        </option>
                                                                    ))}
                                                                </select>
                                                            </div>
                                                        </div>

                                                        <div className="mt-4 ">
                                                            <h3 className="text-lg font-semibold mb-4 text-color">Business Hours</h3>
                                                            <div className="grid gap-4">
                                                                {



                                                                    (Object.keys(sortedBusinessHours(businessHours)) as DayOfWeek[]).map((day) => (
                                                                        <div key={day} className="flex items-center gap-4">
                                                                            <span className="w-24 text-color">{day}</span>
                                                                            <div className="flex gap-2 items-center">
                                                                                <div className="custom-time-picker">
                                                                                    <input
                                                                                        type="time"
                                                                                        className="time-input border rounded p-2 text-color modal-input-bg"
                                                                                        value={businessHours[day].open}
                                                                                        onChange={(e) =>
                                                                                            setBusinessHours((prev) => ({
                                                                                                ...prev,
                                                                                                [day]: { ...prev[day], open: e.target.value },
                                                                                            }))
                                                                                        }
                                                                                    />
                                                                                </div>
                                                                                <span className="text-color">to</span>
                                                                                <div className="custom-time-picker">
                                                                                    <input
                                                                                        type="time"
                                                                                        className="time-input border rounded p-2 text-color modal-input-bg"
                                                                                        value={businessHours[day].close}
                                                                                        onChange={(e) =>
                                                                                            setBusinessHours((prev) => ({
                                                                                                ...prev,
                                                                                                [day]: { ...prev[day], close: e.target.value },
                                                                                            }))
                                                                                        }
                                                                                    />
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Step 3: Menu & Billing */}
                                            {currentStep === 3 && (
                                                <div className="space-y-6">
                                                    {/* Menu Website Input */}
                                                    <div>
                                                        <h3 className="text-color font-bold text-lg mb-4">Menu Website</h3>
                                                        <input
                                                            type="url"
                                                            placeholder="Menu Website URL"
                                                            className="w-full p-2 border rounded text-color modal-input-bg"
                                                            value={newLocationData.menu.website || newLocationData.about.website}
                                                            onChange={(e) =>
                                                                setNewLocationData({
                                                                    ...newLocationData,
                                                                    menu: { website: e.target.value },
                                                                })
                                                            }
                                                        />
                                                        <p className="text-sm text-gray-500 mt-1 text-color">
                                                            Default menu URL is based on the restaurant website
                                                        </p>
                                                    </div>

                                                    {/* Billing Profiles Dropdown */}
                                                    <div className="relative">
                                                        <input
                                                            type="text"
                                                            value={searchBillingProfile}
                                                            onChange={(e) => setSearchBillingProfile(e.target.value)}
                                                            onFocus={() => setIsDropdownOpen(true)}
                                                            placeholder="Search billing profiles..."
                                                            className="w-full px-3 py-2 border rounded-md text-color modal-input-bg"
                                                        />
                                                        {isDropdownOpen && (
                                                            <div className="absolute z-10 w-full mt-1 bg-white border rounded-md shadow-lg">
                                                                <div className="max-h-60 overflow-y-auto">
                                                                    {/* Add New Billing Profile option */}
                                                                    <div
                                                                        className="px-4 py-2 text-gray-500 cursor-pointer hover:bg-gray-500 text-color modal-input-bg"
                                                                        onClick={() => {
                                                                            setIsDropdownOpen(false);
                                                                            setOpenAddBillingProfiles(true);
                                                                        }}
                                                                    >
                                                                        + Add New Billing Profile
                                                                    </div>
                                                                    {/* Render filtered billing profiles */}
                                                                    {filteredBillingProfiles.length > 0 ? (
                                                                        filteredBillingProfiles.map((profile) => (
                                                                            <div
                                                                                key={profile.billingProfileId}
                                                                                className="px-4 py-2 hover:bg-gray-500 cursor-pointer text-color modal-input-bg"
                                                                                onClick={() => {
                                                                                    setSearchBillingProfile(profile.name);
                                                                                    setNewLocationData((prev) => ({
                                                                                        ...prev,
                                                                                        billingProfileId: profile.billingProfileId, // Save selected profile
                                                                                    }));
                                                                                    setIsDropdownOpen(false);
                                                                                }}
                                                                            >
                                                                                <div className="font-medium text-color">{profile.name}</div>
                                                                                <div className="text-sm text-color">{profile.primaryContact}</div>
                                                                            </div>
                                                                        ))
                                                                    ) : (
                                                                        <div className="px-4 py-2 text-gray-500 text-color">No profiles found</div>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>



                                                </div>
                                            )}


                                            {/* Step 4: Contacts */}
                                            {currentStep === 4 && (
                                                <div className="space-y-6">
                                                    {/* Host Contact */}
                                                    <div className="border p-4 rounded">
                                                        <h4 className="font-p-large mb-3 text-color">Host Contact</h4>
                                                        <select
                                                            className="w-full p-2 border hover:bg-gray-500 rounded text-color modal-input-bg"
                                                            value={newLocationData.contacts.host}
                                                            onChange={(e) => {
                                                                if (e.target.value === "add-new-user") {
                                                                    setIsAddUserModalOpen(true);
                                                                    setCurrentLocationUserIndex("host");
                                                                    return;
                                                                }

                                                                const selectedUser = usersData.find(user => user.firstname === e.target.value);
                                                                if (selectedUser) {
                                                                    updateContact('host', 'id', selectedUser.id);
                                                                }
                                                            }}
                                                        >

                                                            <option value="" disabled className="text-color modal-input-bg">
                                                                Select Host Contact
                                                            </option>
                                                            <option value="add-new-user" className="text-color font-bold modal-input-bg">
                                                                + Add New User
                                                            </option>
                                                            {usersData
                                                                .map(user => (
                                                                    <option key={user.id} value={user.id} className="text-color modal-input-bg">
                                                                        {user.firstname} {user.lastname}
                                                                    </option>
                                                                ))}
                                                        </select>
                                                    </div>

                                                    {/* Operations Contact */}
                                                    <div className="border p-4 rounded">
                                                        <h4 className="font-p-large mb-3 text-color">Operations Contact</h4>
                                                        <select
                                                            className="w-full p-2 border rounded text-color modal-input-bg"
                                                            value={newLocationData.contacts.operations}
                                                            onChange={(e) => {
                                                                if (e.target.value === "add-new-user") {
                                                                    setIsAddUserModalOpen(true);
                                                                    setCurrentLocationUserIndex("operations");
                                                                    return;
                                                                }

                                                                const selectedUser = usersData.find(user => user.id === e.target.value);
                                                                if (selectedUser) {
                                                                    updateContact('operations', 'id', selectedUser.id);
                                                                }
                                                            }}
                                                        >

                                                            <option value="" disabled className="text-color modal-input-bg">
                                                                Select Operations Contact
                                                            </option>
                                                            <option value="add-new-user" className="text-color font-bold modal-input-bg">
                                                                + Add New User
                                                            </option>
                                                            {usersData
                                                                .map(user => (
                                                                    <option key={user.id} value={user.id} className="text-color modal-input-bg">
                                                                        {user.firstname} {user.lastname}
                                                                    </option>
                                                                ))}
                                                        </select>
                                                    </div>

                                                    {/* Events Contact */}
                                                    <div className="border p-4 rounded">
                                                        <h4 className="font-p-large mb-3 text-color">Events Contact</h4>
                                                        <select
                                                            className="w-full p-2 border rounded text-color modal-input-bg"
                                                            value={newLocationData.contacts.events}
                                                            onChange={(e) => {
                                                                if (e.target.value === "add-new-user") {
                                                                    setIsAddUserModalOpen(true);
                                                                    setCurrentLocationUserIndex("events");
                                                                    return;
                                                                }

                                                                const selectedUser = usersData.find(user => user.firstname === e.target.value);
                                                                if (selectedUser) {
                                                                    updateContact('events', 'id', selectedUser.id);
                                                                }
                                                            }}
                                                        >

                                                            <option value="" disabled className="text-color modal-input-bg">
                                                                Select Events Contact
                                                            </option>
                                                            <option value="add-new-user" className="text-color font-bold modal-input-bg">
                                                                + Add New User
                                                            </option>
                                                            {usersData
                                                                .map(user => (
                                                                    <option key={user.id} value={user.id} className="text-color modal-input-bg">
                                                                        {user.firstname} {user.lastname}
                                                                    </option>
                                                                ))}
                                                        </select>
                                                    </div>

                                                    {/* Large Party Contact */}
                                                    <div className="border p-4 rounded">
                                                        <h4 className="font-p-large mb-3 text-color">Large Party Contact</h4>
                                                        <select
                                                            className="w-full p-2 border rounded text-color modal-input-bg"
                                                            value={newLocationData.contacts.largeParty}
                                                            onChange={(e) => {
                                                                if (e.target.value === "add-new-user") {
                                                                    setIsAddUserModalOpen(true);
                                                                    setCurrentLocationUserIndex("largeParty");
                                                                    return;
                                                                }

                                                                const selectedUser = usersData.find(user => user.firstname === e.target.value);
                                                                if (selectedUser) {
                                                                    updateContact('largeParty', 'id', selectedUser.id);
                                                                }
                                                            }}
                                                        >

                                                            <option value="" disabled className="text-color modal-input-bg">
                                                                Select Large Party Contact
                                                            </option>
                                                            <option value="add-new-user" className="text-color font-bold modal-input-bg">
                                                                + Add New User
                                                            </option>
                                                            {usersData
                                                                .map(user => (
                                                                    <option key={user.id} value={user.id} className="text-color modal-input-bg">
                                                                        {user.firstname} {user.lastname}
                                                                    </option>
                                                                ))}
                                                        </select>
                                                    </div>
                                                </div>
                                            )}



                                        </div>

                                        {/* Navigation Buttons */}
                                        <div className="flex justify-between mt-6">
                                            <button
                                                type="button"
                                                onClick={handlePreviousStep}
                                                className={`px-4 py-2 rounded button-text-color font-p-small button-gray button-shadow ${currentStep === 1 ? 'invisible' : ''
                                                    }`}
                                                disabled={isTransitioning}
                                            >
                                                Previous
                                            </button>

                                            {currentStep < totalSteps ? (
                                                <button
                                                    type="button"
                                                    onClick={handleNextStep}
                                                    className="px-4 py-2 rounded button-text-color bg-[#FFB2A4] font-p-small salmon-border-color button-shadow"
                                                    disabled={isTransitioning}
                                                >
                                                    {isTransitioning ? 'Processing...' : 'Next'}
                                                </button>
                                            ) : (
                                                <button
                                                    type="submit"
                                                    className="px-4 py-2 rounded button-text-color bg-[#FFB2A4] font-p-small salmon-border-color button-shadow"
                                                    disabled={isTransitioning}
                                                >
                                                    {isTransitioning ? 'Creating Location...' : 'Add Location'}
                                                </button>
                                            )}
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}


                        {/* Add Integration Modal */}
                        {isAddIntegrationModalOpen && (
                            <div className="fixed inset-0 bg-black bg-opacity-25 flex justify-center items-center">
                                <div className="dark-card p-6 rounded shadow-md w-full max-w-md">
                                    <h2 className="text-xl font-bold mb-4 text-color">Add Integration</h2>
                                    <input
                                        key="name"
                                        type="text"
                                        placeholder="Name"
                                        onChange={(e) => setNewIntegration({
                                            ...newIntegration, "name": e.target.value,
                                            appId: selectedApp,
                                            app: apps.find(item => item.id === selectedApp)?.name.toLowerCase() || ''
                                        })}
                                        className="w-full mb-2 p-2 border rounded text-color modal-input-bg"
                                    />
                                    {apps.find(item => item.id === selectedApp)?.fields?.map((app) => (
                                        app.type === 'password' && (
                                            <input
                                                key={app.field}
                                                type="password"
                                                placeholder={app.name}
                                                onChange={(e) => setNewIntegration({
                                                    ...newIntegration,
                                                    appId: selectedApp,
                                                    app: apps.find(item => item.id === selectedApp)?.name.toLowerCase() || '',
                                                    settings: { ...newIntegration.settings, [app.field]: e.target.value }
                                                })}
                                                className="w-full mb-2 p-2 border rounded text-color modal-input-bg"
                                            />
                                        ) || (
                                            app.type === 'input' && (
                                                <input
                                                    key={app.field}
                                                    type="text"
                                                    placeholder={app.name}
                                                    onChange={(e) => setNewIntegration({
                                                        ...newIntegration,
                                                        appId: selectedApp,
                                                        app: apps.find(item => item.id === selectedApp)?.name.toLowerCase() || '',
                                                        settings: { ...newIntegration.settings, [app.field]: e.target.value }
                                                    })}
                                                    className="w-full mb-2 p-2 border rounded text-color modal-input-bg"
                                                />
                                            )
                                        ))) || <li className="text-color">No fields available</li>}

                                    <div className="flex justify-end gap-2">
                                        <button onClick={closeAddIntegrationModal} className="px-4 py-2.5 rounded-md cursor-pointer md:w-auto w-full button-text-color button-gray font-button button-shadow">
                                            Cancel
                                        </button>

                                        <button onClick={handleAddIntegration} className="px-4 py-2.5 rounded-md salmon-border-color bg-[#FFB2A4] button-text-color button-shadow cursor-pointer font-button md:w-auto w-full">
                                            Add
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {isEditIntegrationModalOpen && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                                <div className="dark-card p-6 rounded shadow-md w-full max-w-md">
                                    <h2 className="text-xl font-bold mb-4 text-color">Edit Integration1</h2>

                                    <input type="hidden" value={newIntegration?.id} />


                                    <input
                                        key="name"
                                        type="text"
                                        value={newIntegration?.name}
                                        placeholder="Name"
                                        onChange={(e) => setNewIntegration({
                                            ...newIntegration, "name": e.target.value,
                                            appId: selectedApp,
                                            app: apps.find(item => item.id === selectedApp)?.name.toLowerCase() || ''
                                        })}
                                        className="w-full mb-2 p-2 border rounded text-color modal-input-bg"
                                    />
                                    {apps.find(item => item.id === selectedIntegration?.appId)?.fields?.map((app) => (
                                        app.type === 'password' && (
                                            <input
                                                key={app.field}
                                                type="password"
                                                value={newIntegration?.settings?.[app.field as keyof typeof newIntegration.settings] || ''}
                                                placeholder={app.name}
                                                onChange={(e) => setNewIntegration({
                                                    ...newIntegration,
                                                    appId: selectedApp,
                                                    app: apps.find(item => item.id === selectedApp)?.name.toLowerCase() || '',
                                                    settings: { ...newIntegration.settings, [app.field]: e.target.value }
                                                })}
                                                className="w-full mb-2 p-2 border rounded text-color modal-input-bg"
                                            />
                                        ) || (
                                            app.type === 'input' && (
                                                <input
                                                    key={app.field}
                                                    type="text"
                                                    value={newIntegration?.settings?.[app.field as keyof typeof newIntegration.settings] || ''}
                                                    placeholder={app.name}
                                                    onChange={(e) => setNewIntegration({
                                                        ...newIntegration,
                                                        appId: selectedApp,
                                                        app: apps.find(item => item.id === selectedApp)?.name.toLowerCase() || '',
                                                        settings: { ...newIntegration.settings, [app.field]: e.target.value }
                                                    })}
                                                    className="w-full mb-2 p-2 border rounded text-color modal-input-bg"
                                                />
                                            )
                                        ))) || <li className="text-color">No fields available</li>}

                                    <div className="flex justify-end gap-2">
                                        <button
                                            onClick={closeEditIntegrationModal}
                                            className="px-4 py-2.5 rounded-md cursor-pointer md:w-auto w-full button-text-color button-gray font-button button-shadow"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={handleEditIntegration}
                                            className="px-4 py-2.5 rounded-md salmon-border-color bg-[#FFB2A4] button-text-color button-shadow cursor-pointer font-button md:w-auto w-full"
                                        >
                                            Save
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Delete Integration Modal */}
                        {isDeleteIntegrationLocationModalOpen && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                                <div className="dark-card p-6 rounded shadow-md w-full max-w-md">
                                    <h2 className="text-xl font-bold mb-4 text-color">Delete Integration Location</h2>
                                    <p className="mb-4 text-color">Type 'delete' to confirm deletion.</p>
                                    <input

                                        type="text"
                                        value={deleteConfirmation}
                                        onChange={(e) => setDeleteConfirmation(e.target.value)}
                                        className="w-full mb-4 p-2 border rounded text-color modal-input-bg"
                                    />
                                    <div className="flex justify-end gap-2">
                                        <button onClick={closeDeleteIntegrationLocationModal} className="px-4 py-2.5 rounded-md cursor-pointer md:w-auto w-full button-text-color button-gray font-button button-shadow">
                                            Cancel
                                        </button>
                                        <button
                                            onClick={handleDeleteIntegrationLocation}
                                            disabled={deleteConfirmation.toLowerCase() !== 'delete'}
                                            className="px-4 py-2.5 bg-red-500 text-white rounded-md cursor-pointer md:w-auto w-full button-text-color font-button button-shadow disabled:opacity-50"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {isSelectIntegrationTypeModalOpen && (
                            <div className="fixed inset-0 bg-black bg-opacity-25 flex justify-center items-center">
                                <div className="dark-card p-6 rounded shadow-md w-full max-w-md">
                                    <h2 className="text-xl font-bold mb-4 text-color">Select Integration Type</h2>
                                    <select
                                        className="mb-4 w-full p-2 border rounded text-color modal-input-bg"
                                        value={selectedIntegrationType}
                                        onChange={(e) => setSelectedIntegrationType(e.target.value)}

                                    >
                                        {/*<option className="text-color" value="">-- Select a Type --</option>*/}
                                        {/*<option className="text-color" value="CRM & POS Integrations">CRM &amp; POS Integrations</option>*/}
                                        {/*<option className="text-color" value="Phone System Integrations">Phone System Integrations</option>*/}
                                        <option className="text-color" value="Reservation System Integrations">Reservation System Integrations</option>
                                        {/*<option className="text-color" value="Web & Social Media Integrations">Web &amp; Social Media Integrations</option>*/}
                                    </select>

                                    <select
                                        className="mb-4 w-full p-2 border rounded text-color modal-input-bg"
                                        value={selectedApp}
                                        onChange={(e) => setSelectedApp(e.target.value)}
                                    >
                                        {<option className="text-color" value="">-- Select an App --</option>}
                                        {apps.map((app, index) => (
                                            <option key={index} className="text-color" value={app.id}>{app.name}</option>
                                        ))}
                                    </select>


                                    <div className="flex justify-end gap-2">
                                        <button
                                            onClick={closeSelectIntegrationTypeModal}
                                            className="px-4 py-2.5 rounded-md cursor-pointer md:w-auto w-full button-text-color button-gray font-button button-shadow"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={handleSelectIntegrationType}
                                            className="px-4 py-2.5 rounded-md salmon-border-color bg-[#FFB2A4] button-text-color button-shadow cursor-pointer font-button md:w-auto w-full"
                                        >
                                            Proceed
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}


                        {/* Snackbar for notifications */}
                        <Snackbar
                            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                            open={snackbarOpen}
                            autoHideDuration={4000}
                            style={{ color: "white", fill: "white" }}
                            onClose={handleSnackbarClose}
                        >
                            <Alert
                                onClose={handleSnackbarClose}
                                severity="success"
                                onClick={handleSnackbarClick}
                                style={{ cursor: "pointer", color: "white", fill: "white" }}
                            >
                                <span className="alternate-text-color">{snackbarMessage}</span>
                            </Alert>
                        </Snackbar>


                        {/* Add User Modal */}
                        {isAddUserModalOpen && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50">
                                <div className="dark-card rounded-lg p-6 max-w-2xl w-full md:max-h-[90vh] max-h-[80vh] overflow-y-auto">
                                    <div className="flex justify-between items-center mb-6">
                                        <h2 className="text-xl font-bold text-color">Add New User</h2>
                                        <img
                                            onClick={() => setIsAddUserModalOpen(false)}
                                            loading="lazy"
                                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36"
                                            className="w-5 h-5 cursor-pointer"
                                            alt="Close"
                                        />
                                    </div>

                                    <form onSubmit={handleAddUser} className="space-y-4">
                                        <div className="space-y-2">
                                            <label className="block text-sm font-medium text-color">First Name</label>
                                            <input
                                                type="text"
                                                name="firstname"
                                                value={newUserData.firstname}
                                                onChange={handleUserInputChange}
                                                className="w-full text-color p-2 border rounded-md modal-input-bg"
                                                required
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="block text-sm font-medium text-color">Last Name</label>
                                            <input
                                                type="text"
                                                name="lastname"
                                                value={newUserData.lastname}
                                                onChange={handleUserInputChange}
                                                className="w-full text-color p-2 border rounded-md modal-input-bg"
                                                required
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-sm font-medium text-color">Email Address</label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={newUserData.email}
                                                onChange={handleUserInputChange}
                                                className="w-full text-color p-2 border rounded-md modal-input-bg"
                                                required
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-sm font-medium text-color">Phone Number</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={newUserData.phone}
                                                onChange={handleUserInputChange}
                                                className="w-full text-color p-2 border rounded-md modal-input-bg"
                                                required
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-sm font-medium text-color">System Permissions</label>
                                            <select
                                                name="profile"
                                                value={newUserData.profile}
                                                onChange={(e) => setNewUserData({
                                                    ...newUserData,
                                                    profile: e.target.value
                                                })}
                                                className="w-full text-color p-2 border rounded-md modal-input-bg"
                                                required
                                            >
                                                <option value="">Select permission level</option>
                                                <option value="USER">User</option>
                                                <option value="MANAGER">Manager</option>
                                                <option value="ADMIN">Admin</option>
                                                {/*<option value="SUPERADMIN">Super Admin</option>*/}
                                            </select>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-sm font-medium text-color">Locations</label>
                                            <select
                                                multiple
                                                value={newUserData.venues}
                                                onChange={handleLocationSelectChange}
                                                className="w-full text-color p-2 border rounded-md modal-input-bg"
                                            >
                                                {locations.map((location) => (
                                                    <option key={location.id} value={location.id}>
                                                        {location.casualName || location.name}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="flex justify-end gap-2 mt-6">
                                            <button
                                                type="button"
                                                onClick={() => setIsAddUserModalOpen(false)}
                                                className="px-4 py-2 rounded-md button-text-color font-button button-shadow button-gray"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                type="submit"
                                                className="px-4 py-2 bg-[#FFB2A4] rounded-md button-shadow button-text-color font-button salmon-border-color"
                                            >
                                                Add User
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}

                        {isEditUserModalOpen && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50">
                                <div className="dark-card rounded-lg p-6 max-w-2xl w-full md:max-h-[90vh] max-h-[80vh] overflow-y-auto">
                                    <div className="flex justify-between items-center mb-6">
                                        <h2 className="text-xl font-bold text-color">Edit User</h2>
                                        <div className="flex items-center gap-4">

                                            <button onClick={() => {
                                                setIsEditUserModalOpen(false);
                                                setNewUserData({
                                                    firstname: '',
                                                    lastname: '',
                                                    email: '',
                                                    phone: '',
                                                    venues: [],
                                                    profile: '',
                                                    id: '',
                                                });

                                            }}>
                                                <img
                                                    loading="lazy"
                                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                    className="w-5 h-5"
                                                    alt="Close"
                                                />
                                            </button>
                                        </div>
                                    </div>

                                    <form onSubmit={handleUpdateUser}>
                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-sm font-medium text-color">First Name</label>
                                                <input
                                                    type="text"
                                                    name="firstname"
                                                    placeholder="First Name"
                                                    value={newUserData.firstname}
                                                    onChange={handleUserInputChange}
                                                    className="mt-1 block w-full text-color rounded-md border border-gray-300 p-2 modal-input-bg"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-color">Last Name</label>
                                                <input
                                                    type="text"
                                                    name="lastname"
                                                    placeholder="Last Name"
                                                    value={newUserData.lastname}
                                                    onChange={handleUserInputChange}
                                                    className="mt-1 block w-full text-color rounded-md border border-gray-300 p-2 modal-input-bg"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-color">Email</label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    placeholder="Email"
                                                    value={newUserData.email}
                                                    onChange={handleUserInputChange}
                                                    className="mt-1 block w-full text-color rounded-md border border-gray-300 p-2 modal-input-bg"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-color">Phone Number</label>
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    placeholder="Phone Number"
                                                    value={newUserData.phone}
                                                    onChange={handleUserInputChange}
                                                    className="mt-1 block w-full text-color rounded-md border border-gray-300 p-2 modal-input-bg"
                                                />
                                            </div>

                                            <div className="space-y-4">
                                                {/*<div>
                                                    <label className="block text-sm font-medium text-color">User Role</label>
                                                    <select
                                                        name="roles"
                                                        value={newUserData.roles}
                                                        onChange={(e) => {
                                                            const value = e.target.value as ContactType; // Explicitly cast to ContactType
                                                            setNewUserData((prev) => ({
                                                                ...prev,
                                                                roles: [...prev.roles, value],
                                                            }));
                                                        }}
                                                        className="mt-1 block w-full text-color rounded-md border border-gray-300 p-2 modal-input-bg"
                                                    >
                                                        <option value="">Select role</option>
                                                        <option value="host_desk">Host Desk</option>
                                                        <option value="operations">Operations</option>
                                                        <option value="events">Events</option>
                                                        <option value="large_party">Large Party</option>
                                                    </select>
                                                </div>
                                                */}

                                                <div>
                                                    <label className="block text-sm font-medium text-color">System Permissions</label>
                                                    <select
                                                        name="profile"
                                                        value={newUserData.profile}
                                                        onChange={(e) => {
                                                            const value = e.target.value as TenantType; // Cast to the appropriate type
                                                            setNewUserData((prev: any) => ({
                                                                ...prev,
                                                                profile: value,
                                                            }));
                                                        }}
                                                        className="mt-1 block w-full text-color rounded-md border border-gray-300 p-2 modal-input-bg"
                                                    >
                                                        <option value="">Select permission level</option>
                                                        <option value="USER">User</option>
                                                        <option value="MANAGER">Manager</option>
                                                        <option value="ADMIN">Admin</option>
                                                        {/*<option value="SUPERADMIN">Super Admin</option>*/}
                                                    </select>
                                                </div>
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-color">Locations</label>
                                                <select
                                                    multiple
                                                    value={newUserData.venues}
                                                    onChange={handleLocationSelectChange}
                                                    className="mt-1 block w-full text-color rounded-md border border-gray-300 p-2 modal-input-bg"
                                                >
                                                    {locations.map((location) => (
                                                        <option key={location.id} value={location.id}>
                                                            {location.name}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>

                                        <div className="flex justify-end gap-2 mt-6">
                                            <button
                                                type="button"
                                                onClick={() => setIsEditUserModalOpen(false)}
                                                className="px-4 py-2 rounded-md button-text-color button-gray font-button button-shadow hover:bg-gray-100 "
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                type="submit"
                                                className="px-4 py-2 bg-[#FFB2A4] rounded-md button-text-color font-button salmon-border-color button-shadow"
                                            >
                                                Save Changes
                                            </button>
                                        </div>
                                    </form>


                                </div>
                            </div>
                        )}

                        {isDeleteModalOpen && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-[60]">
                                <div className="dark-card rounded-lg p-6 max-w-md w-full">
                                    <div className="flex justify-between items-center mb-6">
                                        <h2 className="text-xl font-bold text-color">Delete User</h2>
                                        <button onClick={() => setIsDeleteModalOpen(false)}>
                                            <img
                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                className="w-5 h-5"
                                                alt="Close"
                                            />
                                        </button>
                                    </div>
                                    <p className="mb-4 text-color">This action cannot be undone. Please type "delete" to confirm.</p>
                                    <input
                                        type="text"
                                        value={deleteConfirmText}
                                        onChange={(e) => setDeleteConfirmText(e.target.value)}
                                        className="w-full p-2 border rounded-md mb-4 text-color modal-input-bg"
                                        placeholder="Type 'delete' to confirm"
                                    />
                                    <div className="flex justify-end gap-2">
                                        <button
                                            onClick={() => {
                                                setIsDeleteModalOpen(false);
                                                setDeleteConfirmText('');
                                            }}
                                            className="px-4 py-2 rounded-md button-text-color button-gray font-button button-shadow hover:bg-gray-100"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={() => editingUserId && handleDeleteUser(editingUserId)}
                                            disabled={deleteConfirmText.toLowerCase() !== 'delete'}
                                            className={`px-4 py-2 rounded-md text-white ${deleteConfirmText.toLowerCase() === 'delete'
                                                ? 'bg-red-600 hover:bg-red-700 font-button button-shadow'
                                                : 'bg-red-300 cursor-not-allowed font-button button-shadow'
                                                }`}
                                        >
                                            Delete User
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Add Billing Profile Modal */}
                        {openAddBillingProfiles && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50">
                                <div className="dark-card rounded-lg p-6 max-w-2xl w-full overflow-y-auto max-h-[90vh]">
                                    <div className="flex justify-between items-center border-b pb-3">
                                        <h2 className="text-color font-p-large font-bold">Add New Billing Profile</h2>
                                        <img
                                            onClick={() => {
                                                setOpenAddBillingProfiles(false);
                                                setNewBillingProfile(newBillingProfile);
                                            }}
                                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36"
                                            className="w-4 cursor-pointer"
                                            alt="Close"
                                        />
                                    </div>
                                    <form onSubmit={handleAddBillingProfiles}>
                                        <div className="space-y-4 pt-4">
                                            {/* Billing Profile Details */}
                                            <div>
                                                <label className="block text-sm font-medium text-color">Billing Profile Name</label>
                                                <input
                                                    type="text"
                                                    value={newBillingProfile.name}
                                                    onChange={(e) => setNewBillingProfile({ ...newBillingProfile, name: e.target.value })}
                                                    className="mt-1 block w-full rounded-md border border-gray-300 p-2 text-color modal-input-bg"
                                                    required
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-color">Billing Profile Contact</label>
                                                <select
                                                    value={newBillingProfile.billingPerson}
                                                    onChange={(e) => setNewBillingProfile({ ...newBillingProfile, billingPerson: e.target.value })}
                                                    className="mt-1 block w-full rounded-md border border-gray-300 p-2 text-color modal-input-bg"
                                                    required
                                                >
                                                    <option value="" disabled>
                                                        Select Contact
                                                    </option>
                                                    {usersData.map((user) => (
                                                        <option key={user.id}>
                                                            {user.firstname} {user.lastname}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>

                                            {/* Concepts Multi-Select */}
                                            <div>
                                                <label className="block text-sm font-medium text-color mb-1">Concepts</label>

                                                <div className="relative inline-block text-left">
                                                    <button
                                                        type="button"
                                                        className="inline-flex justify-center w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 modal-input-bg text-sm font-medium text-color "
                                                        onClick={() => setShowConceptDropdown(!showConceptDropdown)}
                                                    >
                                                        Select Concepts
                                                        <svg
                                                            className="-mr-1 ml-2 h-5 w-5 text-color"
                                                            viewBox="0 0 20 20"
                                                            fill="currentColor"
                                                            aria-hidden="true"
                                                        >
                                                            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 010 1.414L10 13.414l4.707-4.707a1 1 0 011.414 1.414l-5.4 5.4a1 1 0 01-1.414 0l-5.4-5.4a1 1 0 010-1.414z" clipRule="evenodd" />
                                                        </svg>
                                                    </button>

                                                    {showConceptDropdown && (
                                                        <div className="origin-top-left absolute mt-2 w-56 rounded-md shadow-lg modal-input-bg ring-1 ring-black ring-opacity-5 focus:outline-none max-h-40 overflow-auto z-50">
                                                            {concepts.map((concept: Concept) => (
                                                                <div key={concept.name} className="flex items-center gap-2 p-2">
                                                                    <input
                                                                        type="checkbox"
                                                                        checked={selectedConcepts.includes(concept.name)}
                                                                        onChange={() => handleConceptChange(concept.name)}
                                                                    />
                                                                    <span className="text-color text-sm">{concept.name}</span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Locations Multi-Select (filtered by selected concepts) */}
                                            {selectedConcepts.length > 0 && (
                                                <div>
                                                    <label className="block text-sm font-medium text-color mb-1">Locations</label>
                                                    <div className="border rounded p-2 max-h-40 overflow-auto">
                                                        {filteredLocations.map((loc) => (
                                                            <div key={loc.id} className="flex items-center gap-2">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={selectedLocationsState.includes(loc.id)}
                                                                    onChange={() => handleLocationCheckboxChange(loc.id)}
                                                                />
                                                                <span className="text-color text-sm">{loc.name}</span>
                                                            </div>
                                                        ))}

                                                    </div>
                                                </div>
                                            )}

                                            {/* Payment Methods */}
                                            <div className="space-y-4">
                                                <div className="space-y-4">
                                                    <h3 className="text-lg font-semibold text-color">Payment Methods</h3>
                                                    {newBillingProfile.paymentMethods.map((method, index) => (
                                                        <div key={index} className="flex items-center gap-4 p-2 border rounded">
                                                            <img src={method.imageUrl} alt={method.type} className="w-8 h-8 object-contain" />
                                                            <div className="flex-grow">
                                                                <div className="font-medium text-color">{method.type}</div>
                                                                <div className="text-sm text-gray-500">{method.details}</div>
                                                            </div>
                                                            {method.isPrimary && <span className="text-sm text-green-600">Primary</span>}
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    setNewBillingProfile((prev) => ({
                                                                        ...prev,
                                                                        paymentMethods: prev.paymentMethods.filter((_, i) => i !== index),
                                                                    }))
                                                                }
                                                                className="text-red-500"
                                                            >
                                                                Remove
                                                            </button>
                                                        </div>
                                                    ))}

                                                    <div className="border rounded p-4">
                                                        <div className="grid grid-cols-2 gap-4">
                                                            <div>
                                                                <label className="block text-sm font-medium text-color">Payment Type</label>
                                                                <select
                                                                    required
                                                                    value={newPaymentMethod.type}
                                                                    onChange={(e) => {
                                                                        const selectedType = PAYMENT_TYPES.find((t) => t.type === e.target.value);
                                                                        setNewPaymentMethod({
                                                                            ...newPaymentMethod,
                                                                            type: e.target.value,
                                                                            imageUrl: selectedType?.imageUrl || '',
                                                                            details: '',
                                                                            routingNumber: '',
                                                                            accountNumber: ''
                                                                        });
                                                                    }}
                                                                    className="mt-1 block w-full rounded-md border border-gray-300 p-2 text-color modal-input-bg"
                                                                >
                                                                    <option value="" disabled>
                                                                        Select Payment Type
                                                                    </option>
                                                                    {PAYMENT_TYPES.map((type) => (
                                                                        <option key={type.type} value={type.type}>
                                                                            {type.type}
                                                                        </option>
                                                                    ))}
                                                                </select>
                                                            </div>
                                                            <div>
                                                                <label className="block text-sm font-medium text-color">Details</label>
                                                                <input
                                                                    type="text"
                                                                    value={newPaymentMethod.details}
                                                                    onChange={(e) => {
                                                                        setNewPaymentMethod({
                                                                            ...newPaymentMethod,
                                                                            details: e.target.value,
                                                                        });
                                                                    }}
                                                                    onBlur={(e) => {
                                                                        const details = e.target.value;
                                                                        let valid = true;

                                                                        if (newPaymentMethod.type === 'Credit Card') {
                                                                            valid = /^[0-9]{13,16}$/.test(details);
                                                                        } else if (newPaymentMethod.type === 'PayPal') {
                                                                            valid = /\S+@\S+\.\S+/.test(details);
                                                                        } else if (newPaymentMethod.type === 'ACH') {
                                                                            valid = /^[0-9]+$/.test(details);
                                                                        }

                                                                        if (!valid && newBillingProfile.paymentMethods.length === 0) {
                                                                            alert('Invalid input for the selected payment type.');
                                                                            setNewPaymentMethod({
                                                                                ...newPaymentMethod,
                                                                                details: '',
                                                                            });
                                                                        }
                                                                    }}
                                                                    className={`mt-1 block w-full rounded-md border border-gray-300 p-2 text-color modal-input-bg ${newPaymentMethod.details === '' && newBillingProfile.paymentMethods.length === 0
                                                                        ? 'border-red-500'
                                                                        : ''
                                                                        }`}
                                                                    placeholder={
                                                                        newPaymentMethod.type === 'Credit Card'
                                                                            ? 'Enter card number'
                                                                            : newPaymentMethod.type === 'PayPal'
                                                                                ? 'Enter PayPal email'
                                                                                : 'Enter ACH details'
                                                                    }
                                                                    required={newBillingProfile.paymentMethods.length === 0}
                                                                />
                                                            </div>
                                                        </div>

                                                        {newPaymentMethod.type === 'ACH' && (
                                                            <div className="grid grid-cols-2 gap-4 mt-4">
                                                                <div>
                                                                    <label className="block text-sm font-medium text-color">Routing Number</label>
                                                                    <input
                                                                        type="text"
                                                                        className="mt-1 block w-full rounded-md border border-gray-300 p-2 text-color modal-input-bg"
                                                                        value={newPaymentMethod.routingNumber || ''}
                                                                        onChange={(e) =>
                                                                            setNewPaymentMethod({
                                                                                ...newPaymentMethod,
                                                                                routingNumber: e.target.value,
                                                                            })
                                                                        }
                                                                        placeholder="Enter routing number"
                                                                        required
                                                                    />
                                                                </div>
                                                                <div>
                                                                    <label className="block text-sm font-medium text-color">Account Number</label>
                                                                    <input
                                                                        type="text"
                                                                        className="mt-1 block w-full rounded-md border border-gray-300 p-2 text-color modal-input-bg"
                                                                        value={newPaymentMethod.accountNumber || ''}
                                                                        onChange={(e) =>
                                                                            setNewPaymentMethod({
                                                                                ...newPaymentMethod,
                                                                                accountNumber: e.target.value,
                                                                            })
                                                                        }
                                                                        placeholder="Enter account number"
                                                                        required
                                                                    />
                                                                </div>
                                                            </div>
                                                        )}

                                                        <div className="mt-2">
                                                            <label className="flex items-center">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={newPaymentMethod.isPrimary}
                                                                    onChange={(e) =>
                                                                        setNewPaymentMethod({
                                                                            ...newPaymentMethod,
                                                                            isPrimary: e.target.checked,
                                                                        })
                                                                    }
                                                                    className="mr-2"
                                                                />
                                                                <span className="text-sm text-color">Set as primary payment method</span>
                                                            </label>
                                                        </div>

                                                        {newPaymentMethod.type === 'PayPal' && (
                                                            <div className="mt-4 modal-input-bg">
                                                                <h4 className="text-sm font-medium text-color">Connect with PayPal</h4>
                                                                <div id="paypal-button-container" className="my-2 no-bg" style={{ backgroundColor: 'transparent' }}></div>
                                                            </div>
                                                        )}

                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                setNewBillingProfile((prev) => {
                                                                    const methods = prev.paymentMethods.slice();
                                                                    const alreadyPrimary = methods.some((m) => m.isPrimary);

                                                                    if (!alreadyPrimary && !newPaymentMethod.isPrimary) {
                                                                        newPaymentMethod.isPrimary = true;
                                                                    }

                                                                    methods.push({ ...newPaymentMethod });
                                                                    return {
                                                                        ...prev,
                                                                        paymentMethods: methods,
                                                                    };
                                                                });
                                                                setNewPaymentMethod({
                                                                    type: 'Credit Card',
                                                                    details: '',
                                                                    routingNumber: '',
                                                                    accountNumber: '',
                                                                    isPrimary: false,
                                                                    imageUrl: 'path/to/credit-card-icon.png',
                                                                });
                                                            }}
                                                            className="mt-2 px-4 py-2 bg-[#FFB2A4] rounded-md button-text-color font-button salmon-border-color button-shadow"
                                                        >
                                                            Add Payment Method
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex justify-end mt-4">
                                            <button
                                                type="button"
                                                onClick={() => setOpenAddBillingProfiles(false)}
                                                className="px-4 py-2 bg-gray-200 rounded mr-2 font-button button-text-color"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                type="submit"
                                                className="px-4 py-2 bg-[#FFB2A4] rounded button-text-color font-button salmon-border-color button-shadow"
                                            >
                                                Save Billing Profile
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}

                        {isEditLocationModalOpen && editingLocation && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50">
                                <div className="dark-card rounded-lg p-6 max-w-2xl w-full md:max-h-[90vh] max-h-[80vh] overflow-y-auto">
                                    <div className="flex justify-between items-center mb-6">
                                        <h2 className="text-xl font-bold text-color">Edit Location</h2>
                                        <button onClick={() => setIsEditLocationModalOpen(false)}>
                                            <img
                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                className="w-5 h-5"
                                                alt="Close"
                                            />
                                        </button>
                                    </div>

                                    <form onSubmit={handleEditLocationSubmit} className="space-y-6">
                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-sm font-medium text-color">Business Name</label>
                                                <input
                                                    type="text"
                                                    value={editLocationForm.name}
                                                    onChange={(e) => setEditLocationForm({ ...editLocationForm, name: e.target.value })}
                                                    className="mt-1 block w-full rounded-md border border-gray-300 p-2 text-color modal-input-bg"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-color">Casual Name (Optional)</label>
                                                <input
                                                    type="text"
                                                    value={editLocationForm.casualName}
                                                    onChange={(e) => setEditLocationForm({ ...editLocationForm, casualName: e.target.value })}
                                                    className="mt-1 block w-full rounded-md border border-gray-300 p-2 text-color modal-input-bg"
                                                    placeholder={editLocationForm.name}
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-color">Address</label>
                                                <input
                                                    type="text"
                                                    value={editLocationForm.address}
                                                    onChange={(e) => setEditLocationForm({ ...editLocationForm, address: e.target.value })}
                                                    className="mt-1 block w-full rounded-md border border-gray-300 p-2 text-color modal-input-bg"
                                                />
                                            </div>

                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm font-medium text-color">Phone Number</label>
                                                    <input
                                                        type="tel"
                                                        value={editLocationForm.phoneNumber}
                                                        onChange={(e) => setEditLocationForm({ ...editLocationForm, phoneNumber: e.target.value })}
                                                        className="mt-1 block w-full rounded-md border border-gray-300 p-2 text-color modal-input-bg"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-color">Jīnnī Phone Number</label>
                                                    <div className="flex gap-2 items-center">
                                                        <input
                                                            type="tel"
                                                            value={editLocationForm.about?.jinniPhoneNumber || ""}
                                                            onChange={(e) =>
                                                                setEditLocationForm((prev: any) => ({
                                                                    ...prev,
                                                                    about: {
                                                                        ...prev.about,
                                                                        jinniPhoneNumber: e.target.value || undefined,
                                                                    },
                                                                }))
                                                            }
                                                            className="mt-1 block w-full rounded-md border border-gray-300 p-2 text-color modal-input-bg"
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={handleEditJinniPhoneNumberUpdate}
                                                            className="p-2 bg-[#FFB2A4] rounded button-shadow salmon-border-color"
                                                        >
                                                            <img
                                                                src="https://cdn.builder.io/api/v1/image/assets%2F30d4beefa4e34f04b1c767f4598e057f%2F248ce74c37b64d95ba7ea8e9ae0f5c2e"
                                                                alt="Refresh"
                                                                className="w-4 h-4"
                                                            />
                                                        </button>
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-color">Website</label>
                                                    <input
                                                        type="url"
                                                        value={editLocationForm.about?.website}
                                                        onChange={(e) => setEditLocationForm({ ...editLocationForm, about: { ...editLocationForm.about, website: e.target.value } })}
                                                        className="mt-1 block w-full rounded-md border border-gray-300 p-2 text-color modal-input-bg"
                                                    />
                                                </div>
                                            </div>

                                            <div className="mt-4">
                                                <h3 className="text-lg font-semibold mb-4 text-color">Business Hours</h3>
                                                <div className="grid gap-4">
                                                    {
                                                        editLocationForm.about.hours ? (
                                                            (Object.keys(sortedBusinessHours(editLocationForm.about.hours)) as DayOfWeek[]).map((day) => (
                                                                <div key={day} className="flex items-center gap-4">
                                                                    <span className="w-24 text-color">{day}</span>
                                                                    <div className="flex gap-2 items-center">
                                                                        <input
                                                                            type="time"
                                                                            className="border rounded p-2 text-color modal-input-bg"
                                                                            value={editLocationForm.about.hours?.[day]?.open || ""}
                                                                            onChange={(e) => setEditLocationForm((prev: any) => ({
                                                                                ...prev,
                                                                                about: {
                                                                                    ...prev.about,
                                                                                    hours: {
                                                                                        ...prev.about.hours,
                                                                                        [day]: { ...prev.about.hours[day], open: e.target.value }
                                                                                    }
                                                                                }
                                                                            }))}
                                                                        />
                                                                        <span className="text-color">to</span>
                                                                        <input
                                                                            type="time"
                                                                            className="border rounded p-2 text-color modal-input-bg"
                                                                            value={editLocationForm.about.hours?.[day].close}
                                                                            onChange={(e) => setEditLocationForm((prev: any) => ({
                                                                                ...prev,
                                                                                about: {
                                                                                    ...prev.about,
                                                                                    hours: {
                                                                                        ...prev.about.hours,
                                                                                        [day]: { ...prev.about.hours[day], close: e.target.value }
                                                                                    }
                                                                                }
                                                                            }))}
                                                                        />
                                                                    </div>
                                                                </div>
                                                            ))) : ''
                                                    }
                                                </div>
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-color">Menu Website</label>
                                                <input
                                                    type="url"
                                                    value={editLocationForm.menu.website}
                                                    onChange={(e) => setEditLocationForm({ ...editLocationForm, menu: { website: e.target.value } })}
                                                    className="mt-1 block w-full rounded-md border border-gray-300 p-2 text-color modal-input-bg"
                                                />
                                            </div>

                                            <div className="space-y-4">
                                                <h3 className="text-lg font-semibold text-color">Contact Information</h3>
                                                <div className="border p-4 rounded">
                                                    <h4 className="font-p-large mb-3 text-color">Host Contact</h4>
                                                    <select
                                                        className="w-full p-2 border rounded text-color modal-input-bg"
                                                        value={editLocationForm.contacts.host}
                                                        onChange={(e) => {
                                                            const selectedUser = usersData.find(user => user.id === e.target.value);
                                                            if (selectedUser) {
                                                                setEditLocationForm(prev => ({
                                                                    ...prev,
                                                                    contacts: {
                                                                        ...prev.contacts,
                                                                        host: selectedUser.id
                                                                    }
                                                                }));
                                                            }
                                                        }}
                                                    >
                                                        <option value="">Select Host Contact</option>
                                                        {usersData
                                                            .map(user => (
                                                                <option key={user.id} value={user.id}>
                                                                    {user.firstname} {user.lastname}
                                                                </option>
                                                            ))
                                                        }
                                                    </select>
                                                </div>

                                                {/* Operations Contact */}
                                                <div className="border p-4 rounded">
                                                    <h4 className="font-p-large mb-3 text-color">Operations Contact</h4>
                                                    <select
                                                        className="w-full p-2 border rounded text-color modal-input-bg"
                                                        value={editLocationForm.contacts.operations}
                                                        onChange={(e) => {
                                                            const selectedUser = usersData.find(user => user.id === e.target.value);
                                                            if (selectedUser) {
                                                                setEditLocationForm(prev => ({
                                                                    ...prev,
                                                                    contacts: {
                                                                        ...prev.contacts,
                                                                        operations: selectedUser.id
                                                                    }
                                                                }));
                                                            }
                                                        }}
                                                    >
                                                        <option value="">Select Operations Contact</option>
                                                        {usersData
                                                            .map(user => (
                                                                <option key={user.id} value={user.id}>
                                                                    {user.firstname} {user.lastname}
                                                                </option>
                                                            ))
                                                        }
                                                    </select>
                                                </div>

                                                {/* Events Contact */}
                                                <div className="border p-4 rounded">
                                                    <h4 className="font-p-large mb-3 text-color">Events Contact</h4>
                                                    <select
                                                        className="w-full p-2 border rounded text-color modal-input-bg"
                                                        value={editLocationForm.contacts.events}
                                                        onChange={(e) => {
                                                            const selectedUser = usersData.find(user => user.id === e.target.value);
                                                            if (selectedUser) {
                                                                setEditLocationForm(prev => ({
                                                                    ...prev,
                                                                    contacts: {
                                                                        ...prev.contacts,
                                                                        events: selectedUser.id
                                                                    }
                                                                }));
                                                            }
                                                        }}
                                                    >
                                                        <option value="">Select Events Contact</option>
                                                        {usersData
                                                            .map(user => (
                                                                <option key={user.id} value={user.id}>
                                                                    {user.firstname} {user.lastname}
                                                                </option>
                                                            ))
                                                        }
                                                    </select>
                                                </div>

                                                {/* Large Party Contact */}
                                                <div className="border p-4 rounded">
                                                    <h4 className="font-p-large mb-3 text-color">Large Party Contact</h4>
                                                    <select
                                                        className="w-full p-2 border rounded text-color modal-input-bg"
                                                        value={editLocationForm.contacts.largeParty}
                                                        onChange={(e) => {
                                                            const selectedUser = usersData.find(user => user.id === e.target.value);
                                                            if (selectedUser) {
                                                                setEditLocationForm(prev => ({
                                                                    ...prev,
                                                                    contacts: {
                                                                        ...prev.contacts,
                                                                        largeParty: selectedUser.id
                                                                    }
                                                                }));
                                                            }
                                                        }}
                                                    >
                                                        <option value="">Select Large Party Contact</option>
                                                        {usersData
                                                            .map(user => (
                                                                <option key={user.id} value={user.id}>
                                                                    {user.firstname} {user.lastname}
                                                                </option>
                                                            ))
                                                        }
                                                    </select>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex justify-end gap-2">
                                            <button
                                                type="button"
                                                onClick={() => setIsEditLocationModalOpen(false)}
                                                className="px-4 py-2 rounded-md button-text-color button-gray font-button button-shadow"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                type="submit"
                                                disabled={isUpdating}
                                                className="px-4 py-2 bg-[#FFB2A4] rounded-md button-text-color font-button salmon-border-color button-shadow disabled:opacity-50"
                                            >
                                                {isUpdating ? 'Saving...' : 'Save Changes'}
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}
                        {/* Delete Location Modal */}
                        {isDeleteLocationModalOpen && locationToDelete && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-[60]">
                                <div className="dark-card rounded-lg p-6 max-w-md w-full">
                                    <div className="flex justify-between items-center mb-6">
                                        <h2 className="text-xl font-bold text-color">Delete Location</h2>
                                        <button onClick={() => setIsDeleteLocationModalOpen(false)}>
                                            <img
                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                className="w-5 h-5"
                                                alt="Close"
                                            />
                                        </button>
                                    </div>
                                    <p className="mb-4 text-color">
                                        Are you sure you want to delete <span className="font-[800] text-color">{locationToDelete.name}</span>?
                                        This action cannot be undone. Please type "delete location" to confirm.
                                    </p>
                                    <input
                                        type="text"
                                        value={deleteLocationConfirmText}
                                        onChange={(e) => setDeleteLocationConfirmText(e.target.value)}
                                        className="w-full p-2 border rounded-md mb-4 text-color modal-input-bg"
                                        placeholder="Type 'delete location' to confirm"
                                    />
                                    <div className="flex justify-end gap-2">
                                        <button
                                            onClick={() => {
                                                setIsDeleteLocationModalOpen(false);
                                                setDeleteLocationConfirmText('');
                                                setLocationToDelete(null);
                                            }}
                                            className="px-4 py-2 rounded-md button-text-color button-gray font-button button-shadow"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={confirmDeleteLocation}
                                            disabled={deleteLocationConfirmText.toLowerCase() !== 'delete location'}
                                            className={`px-4 py-2 rounded-md text-white ${deleteLocationConfirmText.toLowerCase() === 'delete location'
                                                ? 'bg-red-600 hover:bg-red-700'
                                                : 'bg-red-300 cursor-not-allowed font-button button-shadow'
                                                }`}
                                        >
                                            Delete Location
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {isDeleteIntegrationModalOpen && integrationToDelete && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-[60]">
                                <div className="dark-card rounded-lg p-6 max-w-md w-full">
                                    <div className="flex justify-between items-center mb-6">
                                        <h2 className="text-xl font-bold text-color">Delete Integration</h2>
                                        <button onClick={() => setIsDeleteIntegrationModalOpen(false)}>
                                            <img
                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                className="w-5 h-5"
                                                alt="Close"
                                            />
                                        </button>
                                    </div>
                                    <p className="mb-4 text-color">
                                        Are you sure you want to delete <span className="font-[800] text-color">{integrationToDelete.name}</span>?
                                        This action cannot be undone. Please type "delete integration" to confirm.
                                    </p>
                                    <input
                                        type="text"
                                        value={deleteIntegrationConfirmText}
                                        onChange={(e) => setDeleteIntegrationConfirmText(e.target.value)}
                                        className="w-full p-2 border rounded-md mb-4 text-color modal-input-bg"
                                        placeholder="Type 'delete integration' to confirm"
                                    />
                                    <div className="flex justify-end gap-2">
                                        <button
                                            onClick={() => {
                                                setIsDeleteIntegrationModalOpen(false);
                                                setDeleteIntegrationConfirmText('');
                                                setIntegrationToDelete(null);
                                            }}
                                            className="px-4 py-2 rounded-md button-text-color button-gray font-button button-shadow"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={() => {
                                                console.log("deleteIntegrationConfirmText", deleteIntegrationConfirmText)
                                                confirmDeleteIntegration()
                                            }}

                                            className={`px-4 py-2 rounded-md text-white ${deleteIntegrationConfirmText.toLowerCase() === 'delete integration'
                                                ? 'bg-red-600 hover:bg-red-700'
                                                : 'bg-red-300 cursor-not-allowed font-button button-shadow'
                                                }`}
                                        >
                                            Delete Integration
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {isDeleteConceptModalOpen && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                                <div className="dark-card p-6 rounded-lg shadow-md max-w-md w-full">
                                    <div className="flex justify-between items-center mb-6">
                                        <h2 className="text-xl font-bold text-color">Delete Concept</h2>
                                        <button onClick={() => setIsDeleteConceptModalOpen(false)}>
                                            <img
                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                className="w-5 h-5"
                                                alt="Close"
                                            />
                                        </button>
                                    </div>
                                    <p className="text-sm text-color">
                                        This is a serious decision and will permanently delete the concept and all
                                        associated locations. To confirm, type <strong>delete concept</strong>.
                                    </p>
                                    <input
                                        type="text"
                                        value={deleteConfirmText}
                                        onChange={(e) => setDeleteConfirmText(e.target.value)}
                                        placeholder="Type 'delete concept' to confirm"
                                        className="w-full p-2 border rounded mt-4"
                                    />
                                    <div className="flex justify-end mt-4">
                                        <button
                                            onClick={() => setIsDeleteConceptModalOpen(false)}
                                            className="px-4 py-2 rounded-md mr-2 button-text-color font-button button-shadow button-gray"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={confirmDeleteConcept}
                                            disabled={deleteConfirmText.toLowerCase() !== 'delete concept'}
                                            className={`px-4 py-2 rounded-md text-white ${deleteConfirmText.toLowerCase() === 'delete concept'
                                                ? 'bg-red-600 hover:bg-red-700'
                                                : 'bg-red-300 cursor-not-allowed font-button button-shadow'
                                                }`}
                                        >
                                            Delete Concept
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div >
            </div >
        </>
    );
}