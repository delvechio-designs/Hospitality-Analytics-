'use client'

import { useEffect, useRef, useState } from "react";
import circleSVG from '../../../assets/circle.svg';
import assistance from '../../../assets/assistance.svg';
import dropDown from '../../../assets/dropDown.svg';
import Image from "next/image";
import { useRouter } from "next/navigation";

interface CheckedItems {
    selectAll: boolean;
    primeKansasCity: boolean;
    tocaMaderaHouston: boolean;
    tocaMaderaLasVegas: boolean;
    tocaMaderaMiami: boolean;
    tocaMaderaWestHollywood: boolean;
}


export default function Page() {
    const router = useRouter();

    const dropdownRef = useRef<HTMLDivElement>(null);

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

    useEffect(() => {
        router.push('/settings/LocationManagement');

        // handleNavigation();

        const handleClickOutside = (event: any) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpenDropDown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    })

    // Border Bottom

    const [activeTabBorder, setActiveTabBorder] = useState('Billing');
    const tabs = ['Locations', 'Billing', 'Integrations'];

    // billing 
    const [activeBilling, setActiveBilling] = useState('Plan Information');
    const billingTabs = ['Plan Information', 'Payment History', 'Billing Profiles'];

    //router
    // const handleNavigation = () => {
    //     if (activeTabBorder === 'Locations') {
    //         router.push(`/settings/LocationManagement`);
    //     }
    // };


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


    // Dailog Box

    // Dailog
    const [isModalOpenUpgradePlan, setIsModalOpenUpgradePlan] = useState(false);
    const [isopenPaymentMethod, setPaymentMethod] = useState(false);
    const [isOpenEditBillingProfile, setOpenEditBillingProfile] = useState(false);
    const [isOpenNextEditingProfile, setOpenNextEditingProfile] = useState(false)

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

    const closeModal = () => {
        setIsModalOpenUpgradePlan(false);
        setPaymentMethod(false);
        setOpenEditBillingProfile(false);
        setOpenNextEditingProfile(false);
    };

    const previous = () => {
        setOpenNextEditingProfile(false);
        setOpenEditBillingProfile(true);
    }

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


    // Billing Profile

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

    const [expandedConcept, setExpandedConcept] = useState<number | null>(null);

    const handleDropdownClick1 = (index: number) => {
        if (expandedConcept === index) {
            setExpandedConcept(null);
        } else {
            setExpandedConcept(index);
        }
    };



    return (

        // <div className="pr-10 w-100 bg-[#F8F8F8] max-md:pr-5" style={{ backgroundColor: 'var(--hot-main-color)', borderTopRightRadius: '50px' }}>
        //     <div className="flex gap-5 max-md:flex-col max-md:gap-0">
        //         <div className="flex flex-col ml-7 w-[100%] max-md:ml-0 max-md:w-full">
        //             <div className="flex flex-col items-start mt-9 max-md:mt-10 max-md:max-w-full">
        //                 <div className="textThemeColor text-3xl font-semibold tracking-wide max-md:max-w-full">
        //                     {activeTabBorder === 'Locations' && (
        //                         <span>Locations</span>
        //                     )}

        //                     {activeTabBorder === 'Billing' && (
        //                         <span>
        //                             Billing
        //                             {activeBilling === 'Plan Information' && (
        //                                 <span>&gt; Plan Information</span>
        //                             )}
        //                             {activeBilling === 'Payment History' && (
        //                                 <span>&gt; Payment History</span>
        //                             )}
        //                             {activeBilling === 'Billing Profiles' && (
        //                                 <span>&gt; Billing Profiles</span>
        //                             )}
        //                         </span>
        //                     )}


        //                     {activeTabBorder === 'Integrations' && (
        //                         <span>Integrations</span>
        //                     )}


        //                 </div>
        //                 <div className="mt-2 text-sm font-medium tracking-normal text-teal-700 max-md:max-w-full">
        //                     Noble33
        //                 </div>
        //                 {/* Profile section */}

        //                 <div className=" px-6 pt-6 pb-3 mt-8 w-full cardColor rounded-md shadow-xl bg-[#fff]">
        //                     <div className="flex gap-5 self-stretch">
        //                         <div className="max-md:max-w-full w-[85%]">
        //                             <div className="flex gap-4 max-md:flex-col max-md:gap-0">
        //                                 <div className="flex flex-col w-[17%] max-md:ml-0 max-md:w-full">
        //                                     <img
        //                                         loading="lazy"
        //                                         srcSet="https://cdn.builder.io/api/v1/image/assets/TEMP/ff394c224b89fc40ff0f2bdf0455f914b3b032f12d1fa7059deee4f445380610?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=100 100w, https://cdn.builder.io/api/v1/image/assets/TEMP/ff394c224b89fc40ff0f2bdf0455f914b3b032f12d1fa7059deee4f445380610?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=200 200w, https://cdn.builder.io/api/v1/image/assets/TEMP/ff394c224b89fc40ff0f2bdf0455f914b3b032f12d1fa7059deee4f445380610?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=400 400w, https://cdn.builder.io/api/v1/image/assets/TEMP/ff394c224b89fc40ff0f2bdf0455f914b3b032f12d1fa7059deee4f445380610?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=800 800w, https://cdn.builder.io/api/v1/image/assets/TEMP/ff394c224b89fc40ff0f2bdf0455f914b3b032f12d1fa7059deee4f445380610?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1200 1200w, https://cdn.builder.io/api/v1/image/assets/TEMP/ff394c224b89fc40ff0f2bdf0455f914b3b032f12d1fa7059deee4f445380610?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1600 1600w, https://cdn.builder.io/api/v1/image/assets/TEMP/ff394c224b89fc40ff0f2bdf0455f914b3b032f12d1fa7059deee4f445380610?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=2000 2000w, https://cdn.builder.io/api/v1/image/assets/TEMP/ff394c224b89fc40ff0f2bdf0455f914b3b032f12d1fa7059deee4f445380610?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
        //                                         className="grow shrink-0 max-w-full aspect-[0.99] w-[170px] max-md:mt-6"
        //                                     />
        //                                 </div>
        //                                 <div className="flex flex-col w-[80%] max-md:ml-0 max-md:w-full">
        //                                     <div className="flex flex-col grow  mt-20 text-zinc-400 max-md:mt-10">
        //                                         <div className="flex gap-2.5 px-0.5 text-lg font-bold tracking-wide leading-5 text-slate-700">
        //                                             <div className="flex gap-2">
        //                                                 <span className="textThemeColor text-[#3D475C]" style={{ fontSize: '16px', fontWeight: '700' }}> 1587 Prime </span>
        //                                                 <img
        //                                                     loading="lazy"
        //                                                     src="https://cdn.builder.io/api/v1/image/assets/TEMP/05662bb7f3e4ce35f07a6459d955b0cd157cbfa1e6e1b7413d6a0ba8cffdf41a?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
        //                                                     className="shrink-0 self-start w-3.5 aspect-square mt-[2px] cursor-pointer"
        //                                                 />
        //                                             </div>

        //                                         </div>
        //                                         <div className="textThemeColor mt-1.5 leading-4">
        //                                             <span className="text-[#9499A1]" style={{ fontSize: '10px', fontWeight: '400' }}>1587 Prime - Kansas City
        //                                             </span>
        //                                         </div>
        //                                         <div className="flex w-100  mt-2 w-full gap-5 text-xs tracking-wide leading-4 items-center">
        //                                             <div className="flex gap-1.5 py-1">
        //                                                 <img
        //                                                     loading="lazy"
        //                                                     src="https://cdn.builder.io/api/v1/image/assets/TEMP/5ba0b611ebad57257f777d01a9590265ae1158211a4093e1baae05d290ab1a37?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
        //                                                     className="shrink-0 self-start w-2 aspect-[0.72] mt-[2px]"
        //                                                 />
        //                                                 <div className="flex-auto ">
        //                                                     <span className="text-[#9499A1]" style={{ fontSize: '12px', fontWeight: '400' }}>Kansas, United States</span>
        //                                                 </div>
        //                                             </div>
        //                                             <div className="flex gap-2.5 py-0.5 whitespace-nowrap">
        //                                                 <img
        //                                                     loading="lazy"
        //                                                     src="https://cdn.builder.io/api/v1/image/assets/TEMP/e8b1cb37e5d24f0dd6aebc77ddf1942bf795cd9c2839a3433c49632b1970a0ef?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
        //                                                     className="shrink-0 self-start aspect-square w-[11px] mt-[2px]"
        //                                                 />
        //                                                 <div className="">
        //                                                     <span className="text-[#9499A1]" style={{ fontSize: '12px', fontWeight: '400' }}>John.smith@1587prime.com</span>
        //                                                 </div>
        //                                             </div>
        //                                         </div>
        //                                     </div>
        //                                 </div>
        //                             </div>
        //                         </div>
        //                         <div className="flex flex-col self-start text-xs font-medium leading-3 text-right text-slate-700">
        //                             <div className="flex gap-5 justify-between self-end text-xs font-light leading-3 whitespace-nowrap" ref={dropdownRef}>
        //                                 <div className="flex gap-2 my-auto" onClick={toggleDropdownBilling}>
        //                                     <div className="textThemeColor">{selectedValueDropDown}</div>
        //                                     <img
        //                                         loading="lazy"
        //                                         src="https://cdn.builder.io/api/v1/image/assets/TEMP/818be7f173f88348a1582162c2bd3502432d5dc948ac14504e501eb7e9ee57d5?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
        //                                         className="shrink-0 self-start w-3 aspect-square cursor-pointer"
        //                                     />
        //                                 </div>
        //                                 {isOpenDropDown && (
        //                                     <div className="w-[100px] textThemeColor absolute mt-2  bg-[#F9FAFA]  " style={{ top: '245px', right: '142px', textWrap: 'wrap' }}>
        //                                         {['1587 Prime', 'Casa Madera', 'Meduza Mediterrania', 'Sparrow Italia', 'Toca Madera'].map((item) => (
        //                                             <div
        //                                                 key={item}
        //                                                 className="pl-2 pr-2 pt-2 pb-2 cursor-pointer hover:bg-[#E1E4E8]"
        //                                                 onClick={() => handleOptionClickDropDown(item)}
        //                                             >
        //                                                 {item}
        //                                             </div>
        //                                         ))}
        //                                     </div>
        //                                 )}
        //                                 <div className="flex gap-3.5 text-xs leading-5 text-center text-slate-700">
        //                                     <img
        //                                         loading="lazy"
        //                                         src="https://cdn.builder.io/api/v1/image/assets/TEMP/149ca4818c4e5365a2c67e6c1570a9c680a04cca1ffd2c19b1b135c11f0ba79c?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
        //                                         className="shrink-0 aspect-[1.03] w-[33px] cursor-pointer"
        //                                     />
        //                                 </div>
        //                             </div>

        //                         </div>
        //                     </div>
        //                     {/* Border Bottom */}
        //                     <div className="mt-3 pt-2.5 text-[#2B3E50] flex border-t gap-[20px]">
        //                         {tabs.map((tab: any) => (
        //                             <button
        //                                 key={tab}
        //                                 className={`p-[2px] ${activeTabBorder === tab ? 'text-[#2B3E50]' : 'text-[#9499A1]'} font-family`}
        //                                 style={{
        //                                     fontSize: '12px',
        //                                     fontWeight: '500',
        //                                     borderBottom: activeTabBorder === tab ? '2px solid #2B3E50' : 'none'
        //                                 }}
        //                                 onClick={() => setActiveTabBorder(tab)}
        //                             >
        //                                 {tab}
        //                             </button>
        //                         ))}
        //                     </div>
        //                 </div>

        //                 {/* Search Box */}
        //                 <div className="flex gap-5 mt-4 justify-between pl-3.5 bg-gray-100 rounded max-md:flex-wrap w-100">
        //                     <div className="flex gap-1.5 my-auto text-xs text-slate-700 w-100">
        //                         <img
        //                             loading="lazy"
        //                             src="https://cdn.builder.io/api/v1/image/assets/TEMP/20fb9969f01b88155a71df9793669c1a106fcf76c253e0e21f95d5d00e730d20?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
        //                             className="shrink-0 aspect-[0.94] w-[17px]"
        //                         />
        //                         <div className="my-auto w-100">
        //                             <input type="text" name="" id="" placeholder="Search Locations..." className="w-100 bg-gray-100 border-none outline-none" />
        //                         </div>
        //                     </div>
        //                     <div className="flex gap-0">
        //                         <img
        //                             loading="lazy"
        //                             srcSet="https://cdn.builder.io/api/v1/image/assets/TEMP/7bd586aad7cfe9928da038fb50c6e804f8fa522bb7f47920753c697fe1e0bf93?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=100 100w, https://cdn.builder.io/api/v1/image/assets/TEMP/7bd586aad7cfe9928da038fb50c6e804f8fa522bb7f47920753c697fe1e0bf93?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=200 200w, https://cdn.builder.io/api/v1/image/assets/TEMP/7bd586aad7cfe9928da038fb50c6e804f8fa522bb7f47920753c697fe1e0bf93?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=400 400w, https://cdn.builder.io/api/v1/image/assets/TEMP/7bd586aad7cfe9928da038fb50c6e804f8fa522bb7f47920753c697fe1e0bf93?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=800 800w, https://cdn.builder.io/api/v1/image/assets/TEMP/7bd586aad7cfe9928da038fb50c6e804f8fa522bb7f47920753c697fe1e0bf93?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1200 1200w, https://cdn.builder.io/api/v1/image/assets/TEMP/7bd586aad7cfe9928da038fb50c6e804f8fa522bb7f47920753c697fe1e0bf93?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1600 1600w, https://cdn.builder.io/api/v1/image/assets/TEMP/7bd586aad7cfe9928da038fb50c6e804f8fa522bb7f47920753c697fe1e0bf93?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=2000 2000w, https://cdn.builder.io/api/v1/image/assets/TEMP/7bd586aad7cfe9928da038fb50c6e804f8fa522bb7f47920753c697fe1e0bf93?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
        //                             className="shrink-0 rounded-none border-l-0 border-solid aspect-square border-stone-300 w-[37px]"
        //                         />
        //                         <img
        //                             loading="lazy"
        //                             srcSet="https://cdn.builder.io/api/v1/image/assets/TEMP/4c86e0610f03f137bcbb0a3f7ee5f11cef7d1b1826fb5fb4be362b3e5c8ee774?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=100 100w, https://cdn.builder.io/api/v1/image/assets/TEMP/4c86e0610f03f137bcbb0a3f7ee5f11cef7d1b1826fb5fb4be362b3e5c8ee774?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=200 200w, https://cdn.builder.io/api/v1/image/assets/TEMP/4c86e0610f03f137bcbb0a3f7ee5f11cef7d1b1826fb5fb4be362b3e5c8ee774?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=400 400w, https://cdn.builder.io/api/v1/image/assets/TEMP/4c86e0610f03f137bcbb0a3f7ee5f11cef7d1b1826fb5fb4be362b3e5c8ee774?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=800 800w, https://cdn.builder.io/api/v1/image/assets/TEMP/4c86e0610f03f137bcbb0a3f7ee5f11cef7d1b1826fb5fb4be362b3e5c8ee774?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1200 1200w, https://cdn.builder.io/api/v1/image/assets/TEMP/4c86e0610f03f137bcbb0a3f7ee5f11cef7d1b1826fb5fb4be362b3e5c8ee774?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1600 1600w, https://cdn.builder.io/api/v1/image/assets/TEMP/4c86e0610f03f137bcbb0a3f7ee5f11cef7d1b1826fb5fb4be362b3e5c8ee774?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=2000 2000w, https://cdn.builder.io/api/v1/image/assets/TEMP/4c86e0610f03f137bcbb0a3f7ee5f11cef7d1b1826fb5fb4be362b3e5c8ee774?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
        //                             className="shrink-0 rounded-none border-l-0 border-solid aspect-square border-stone-300 w-[37px]"
        //                         />
        //                     </div>
        //                 </div>

        //                 {/* Locations */}
        //                 {activeTabBorder === 'Locations' && (
        //                     <div className="px-6 pt-5 pb-3 mt-8 w-full textThemeColor  rounded-md shadow-xl max-md:flex-wrap max-md:px-5 max-md:max-w-full">
        //                         <h6>Locations</h6>
        //                     </div>
        //                 )}


        //                 {/* Billing */}
        //                 {activeTabBorder === 'Billing' && (
        //                     <div className="px-4 pt-2 pb-3 mt-3 w-full textThemeColor  rounded-md shadow-xl max-md:flex-wrap max-md:px-5 max-md:max-w-full">
        //                         <div className="border-b">
        //                             <div className="flex  gap-[20px] py-3 pl-3 pr-3">
        //                                 {billingTabs.map((tab: any) => (
        //                                     <button
        //                                         key={tab}
        //                                         className={`p-[2px] ${activeBilling === tab ? 'text-[#2B3E50]' : 'text-[#9499A1]'} font-family`}
        //                                         style={{
        //                                             fontSize: '12px',
        //                                             fontWeight: '500',
        //                                             borderBottom: activeBilling === tab ? '2px solid #2B3E50' : 'none'
        //                                         }}
        //                                         onClick={() => setActiveBilling(tab)}
        //                                     >
        //                                         {tab}
        //                                     </button>
        //                                 ))}
        //                             </div>
        //                         </div>
        //                         <div>
        //                             {/* Plan Information */}
        //                             {activeBilling === 'Plan Information' && (
        //                                 <div className=" p-2">
        //                                     <div className="pt-3">
        //                                         <span className="text-[#3D475C]" style={{ fontSize: '16px', fontWeight: '500' }}>Current Plan</span>
        //                                     </div>
        //                                     <div className="flex w-100 justify-between">
        //                                         <div className="flex flex-col w-[50%] ml-4 mt-3">

        //                                             <div><span className="text-[#3D475C] text-sm" style={{ fontWeight: 700 }}>Standard Plan</span></div>
        //                                             <div className="flex flex-col">
        //                                                 <div className="w-full text-[#3D475C] text-sm mt-2">
        //                                                     <span style={{ fontWeight: '400' }}>Active until Aug 24, 2025</span>
        //                                                 </div>
        //                                                 <div className="mt-1 w-full tracking-wide text-sm text-[#9499A1]">
        //                                                     <span style={{ fontWeight: '400' }}>We will send you a notification a week before Subscription expiration.</span>
        //                                                 </div>
        //                                                 <div className="flex gap-3.5 self-start text-sm mt-3.5">
        //                                                     <div className="grow my-auto text-sm tracking-wide text-[#3D475C]">
        //                                                         <span style={{ fontWeight: '400' }}>$89.99 Per Month</span>
        //                                                     </div>
        //                                                     <div className="px-2 py-1 text-xs tracking-wide leading-5 text-center text-[#2E746E] rounded-xl bg-[#B5D7D1]">
        //                                                         <span style={{ fontSize: '12px', fontWeight: '400' }}>Standard Plan</span>
        //                                                     </div>
        //                                                 </div>
        //                                                 <div className="mt-2.5 w-full text-sm tracking-wide text-[#9499A1] ">
        //                                                     <span>Standard plan for small to medium businesses.</span>
        //                                                 </div>
        //                                                 <div className="flex gap-5 self-start mt-3">
        //                                                     <div className="flex-auto my-auto text-sm tracking-wide text-[#3D475C]">
        //                                                         <span>**** **** **** **48</span>
        //                                                     </div>
        //                                                     <div className="px-4 py-1 text-xs tracking-wide leading-5 text-center whitespace-nowrap bg-teal-700 rounded-xl">
        //                                                         <span className="text-[#B5D7D1]">Visa</span>
        //                                                     </div>
        //                                                 </div>
        //                                                 <div className="mt-2 w-full text-sm tracking-wide text-[#9499A1]">
        //                                                     <span>Automatic payment will be made with your defined credit card.</span>
        //                                                 </div>
        //                                             </div>
        //                                         </div>
        //                                         <div className="flex flex-col w-[30%]">

        //                                             <div className="mt-3">
        //                                                 <div className="flex gap-5 justify-between w-full text-sm tracking-wide text-slate-700">
        //                                                     <div><span>Days</span></div>
        //                                                     <div className="text-right"><span>16 of 30 Days</span></div>
        //                                                 </div>
        //                                                 <div className="flex flex-col justify-center mt-2.5 w-full bg-gray-200 rounded-md">
        //                                                     <div
        //                                                         className="bg-[#9499A1] h-2 rounded-md"
        //                                                         style={{ width: `${progressPercentage}%` }}
        //                                                     ></div>
        //                                                 </div>
        //                                                 <div className="mt-4 w-full text-xs tracking-wide text-zinc-400">
        //                                                     <span>14 days remaining until your plan requires update</span>
        //                                                 </div>
        //                                                 <div className="flex justify-between mt-4">
        //                                                     <button className="text-[#2B3E50] bg-[#E9ECEF] px-3 py-2" style={{ fontSize: '14px', fontWeight: '400', borderRadius: '6px' }}>Cancel Subscription</button>
        //                                                     <button className="text-[#2B3E50] bg-[#FFB2A4] px-3 py-2" style={{ fontSize: '14px', fontWeight: '400', borderRadius: '6px' }} onClick={openModalUpgradePlan}>Upgrade Plan</button>
        //                                                 </div>
        //                                             </div>

        //                                         </div>
        //                                     </div>
        //                                 </div>
        //                             )}

        //                             {/* Payment History */}
        //                             {activeBilling === 'Payment History' && (
        //                                 <div className=" p-2">
        //                                     <div className="pl-4 pt-3">
        //                                         <span className="text-[#3D475C]" style={{ fontSize: '16px', fontWeight: '500' }}>Billing History</span>
        //                                     </div>
        //                                     <div className="w-100 mt-3 ml-2">

        //                                         <table className="w-full">
        //                                             <thead>
        //                                                 <tr className="border-b border-gray-300">
        //                                                     <th className="px-2 py-2 text-[#9499A1]" style={{ fontSize: '14px', fontWeight: '400' }}>DATE</th>
        //                                                     <th className="px-2 py-2 text-[#9499A1] text-center" style={{ fontSize: '14px', fontWeight: '400' }}>DESCRIPTION</th>
        //                                                     <th className="px-2 py-2 text-[#9499A1] text-center" style={{ fontSize: '14px', fontWeight: '400' }}>BILLING PROFILE</th>
        //                                                     <th className="px-2 py-2 text-[#9499A1] text-center" style={{ fontSize: '14px', fontWeight: '400' }}>AMOUNT</th>
        //                                                     <th className="px-2 py-2 text-[#9499A1] text-center" style={{ fontSize: '14px', fontWeight: '400' }}>STATUS</th>
        //                                                     <th className="px-2 py-2 text-[#9499A1] flex justify-center" style={{ fontSize: '14px', fontWeight: '400' }}>INVOICE</th>
        //                                                 </tr>
        //                                             </thead>
        //                                             <tbody>
        //                                                 {tableData.map((item, index) => (
        //                                                     <tr key={index} className="border-b border-gray-200">
        //                                                         <td className="px-2 py-3"><div className="flex flex-col"><span className="text-[#3D475C]" style={{ fontSize: '14px', fontWeight: '600' }} >{item.date}</span> <span className="text-[#9499A1]" style={{ fontSize: '12px', fontWeight: '400' }}>{item.time}</span></div></td>
        //                                                         <td className="px-2 py-3 text-[#9499A1] text-center" style={{ fontSize: '14px', fontWeight: '400' }}>{item.description}</td>
        //                                                         <td className="px-2 py-3 text-[#9499A1] text-center" style={{ fontSize: '14px', fontWeight: '400' }}>{item.billingProfile}</td>
        //                                                         <td className="px-2 py-3 text-[#3D475C] text-center" style={{ fontSize: '14px', fontWeight: '600' }}>{item.amount}</td>
        //                                                         <td className="px-3 py-3 flex justify-center items-center mt-[7px]"><div className={`flex justify-center items-center rounded-xl min-h-[21px] w-[80px] ${getStatusStyle(item.status)}`} style={{ fontSize: '12px' }}>{item.status}</div></td>
        //                                                         <td className="px-3 py-3 "><div className="flex justify-center items-center bg-[#E9ECEF] text-[#6C757D] rounded max-w-[75px] min-h-[31px]" style={{ fontSize: '14px' }}>PDF</div></td>
        //                                                     </tr>
        //                                                 ))}

        //                                             </tbody>
        //                                         </table>
        //                                     </div>
        //                                 </div>
        //                             )}

        //                             {/* Billing Profiles */}
        //                             {activeBilling === 'Billing Profiles' && (
        //                                 <div className=" p-2">
        //                                     <div>
        //                                         {concepts.map((concept, index) => (
        //                                             <div key={index} className="textThemeColor w-100 p-3 flex gap-5 mt-3 text-sm font-bold leading-5 text-slate-700 max-md:flex-wrap border-b">
        //                                                 <div className="flex flex-col w-100">
        //                                                     <div className="flex w-100 justify-between gap-3">
        //                                                         <div className="flex gap-2">
        //                                                             <div className="flex flex-col">
        //                                                                 <span className="text-[#737373]" style={{ fontSize: '14.421px', fontWeight: '700' }}> {concept.name}</span>
        //                                                                 <span className="text-[#737373]" style={{ fontSize: '9.42px', fontWeight: '400' }}>{concept.contact.primaryContact}</span>

        //                                                             </div>
        //                                                         </div>
        //                                                         <div className="flex gap-3">
        //                                                             {expandedConcept === index ? (
        //                                                                 <>
        //                                                                     <img
        //                                                                         loading="lazy"
        //                                                                         src="https://cdn.builder.io/api/v1/image/assets/TEMP/5b6e421ff31d1caab213897a596a6241d8f989490db7743d67d828a148aa9a0a?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
        //                                                                         className="shrink-0 aspect-square w-[13px] cursor-pointer"
        //                                                                     />
        //                                                                     <img
        //                                                                         loading="lazy"
        //                                                                         src="https://cdn.builder.io/api/v1/image/assets/TEMP/46b997be736a9e74c24872547e1b81092cf8fc788fd05595335e235f3267c860?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
        //                                                                         className="shrink-0 aspect-square w-[13px] cursor-pointer"
        //                                                                     />
        //                                                                     <img
        //                                                                         loading="lazy"
        //                                                                         src="https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
        //                                                                         className="shrink-0 w-3 aspect-[0.93] cursor-pointer"
        //                                                                         alt="DropUp"
        //                                                                         onClick={() => handleDropdownClick1(index)}
        //                                                                     />
        //                                                                 </>
        //                                                             ) : (
        //                                                                 <img
        //                                                                     loading="lazy"
        //                                                                     src="https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
        //                                                                     className="shrink-0 my-auto aspect-square w-[13px] cursor-pointer"
        //                                                                     alt="Dropdown"
        //                                                                     onClick={() => handleDropdownClick1(index)}
        //                                                                 />
        //                                                             )}
        //                                                         </div>
        //                                                     </div>
        //                                                     {expandedConcept === index && (
        //                                                         <div className="w-100">
        //                                                             <div className="ml-6 text-[#2B3E50] flex gap-[20px]">
        //                                                                 <div className="flex flex-col">
        //                                                                     <div className="flex gap-5">
        //                                                                         <div className="flex flex-col">
        //                                                                             <span className="text-[#2B3E50] py-1.5" style={{ fontSize: '12px', fontWeight: '700' }}>Primary Contact</span>
        //                                                                             <span className="text-[#2B3E50] py-1.5" style={{ fontSize: '12px', fontWeight: '700' }}>Address</span>
        //                                                                             <span className="text-[#2B3E50] py-1.5" style={{ fontSize: '12px', fontWeight: '700' }}>Phone Number</span>
        //                                                                             <span className="text-[#2B3E50] py-1.5" style={{ fontSize: '12px', fontWeight: '700' }}>Website</span>
        //                                                                         </div>
        //                                                                         <div className="flex flex-col">
        //                                                                             <div className="flex gap-3 py-1.5">
        //                                                                                 <span className="text-[#737373]" style={{ fontSize: '12px', fontWeight: '400' }}>John Smith, COO</span>
        //                                                                                 {/* <span className="flex justify-center items-center text-[#fff] px-3 bg-[#CA2430] rounded-lg py-0.5" style={{ fontSize: '7px', fontWeight: '400' }}>1587 Prime</span> */}
        //                                                                             </div>
        //                                                                             <span className="text-[#737373] py-1.5" style={{ fontSize: '12px', fontWeight: '400' }}>4381 NW N River Dr, Kansas City, KS 66012</span>
        //                                                                             <span className="text-[#737373] py-1.5" style={{ fontSize: '12px', fontWeight: '400' }}>+01234567890</span>
        //                                                                             <span className="text-[#737373] py-1.5" style={{ fontSize: '12px', fontWeight: '400' }}>https://www.1587prime.com</span>
        //                                                                         </div>
        //                                                                     </div>
        //                                                                     <div className="flex gap-5">
        //                                                                         <div className="flex flex-col py-1.5">
        //                                                                             <span className="py-1.5 mt-[4px]">**** **** **** **48</span>
        //                                                                         </div>
        //                                                                         <div className="flex flex-col py-1.5 gap-2">
        //                                                                             <div className="py-1.5">
        //                                                                                 <span className="text-[#B5D7D1] px-3 py-0.5 bg-[#2E746E] rounded-lg" style={{ fontSize: '12px', fontWeight: '400' }}>Visa</span>
        //                                                                             </div>
        //                                                                         </div>
        //                                                                     </div>
        //                                                                     <div>
        //                                                                         <span className="text-[9px] text-[#9499A1] ">Automatic payment will be made with your defined credit card.</span>
        //                                                                     </div>
        //                                                                 </div>
        //                                                             </div>
        //                                                         </div>
        //                                                     )}
        //                                                 </div>
        //                                             </div>
        //                                         ))}
        //                                     </div>
        //                                 </div>
        //                             )}
        //                         </div>
        //                     </div>
        //                 )}


        //                 {/* Plan Information Dropdown */}
        //                 {activeTabBorder === 'Billing' && activeBilling === 'Plan Information' && (
        //                     <div className="textThemeColor rounded-md shadow-xl w-100 mt-2">
        //                         <div className="flex justify-between items-center w-100 p-4">
        //                             <span className="text-sm text-[#3D475C]">Payment Methods</span>
        //                             <img
        //                                 loading="lazy"
        //                                 src={isContentVisible ? "https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&" : "https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"}
        //                                 className="shrink-0 w-3 aspect-[0.93] cursor-pointer"
        //                                 alt={isContentVisible ? "DropUp" : "Dropdown"}
        //                                 onClick={handleDropdownClick}
        //                             />
        //                         </div>
        //                         {isContentVisible && (
        //                             <div className="p-4 pb-5 w-100">
        //                                 <div className="flex">
        //                                     <div className="flex gap-4 mr-10">
        //                                         <div className="bg-[#F8F9FA] rounded-md">
        //                                             <span className="h-[60px] w-[130px] bg-[#F8F9FA] px-16 py-2"></span>
        //                                         </div>

        //                                         <div className="flex flex-col">
        //                                             <span className="text-sm text-[#3D475C]">Primary</span>
        //                                             <span className="text-sm text-[#9499A1]">****3257</span>
        //                                         </div>
        //                                     </div>
        //                                     <div className="flex gap-5 ml-10">
        //                                         <button className="text-[#6C757D] text-sm bg-[#E9ECEF] px-4 py-1 rounded-md">Delete</button>
        //                                         <button className="text-[#6C757D] text-sm bg-[#E9ECEF] px-4 py-1 rounded-md">Edit</button>
        //                                     </div>
        //                                 </div>
        //                                 <div className="flex w-100 justify-end mt-3">
        //                                     <button className="text-sm text-[#2B3E50] bg-[#FFB2A4] rounded-md px-4 py-1" onClick={openPaymentMethod}>Add New Method</button>
        //                                 </div>
        //                             </div>
        //                         )}
        //                     </div>

        //                 )}

        //                 {/*Plan Information Dropdown  Primary Billing Information */}
        //                 {activeTabBorder === 'Billing' && activeBilling === 'Plan Information' && (
        //                     <div className="textThemeColor rounded-md shadow-xl w-100 mt-2">
        //                         <div className="flex justify-between items-center w-100 p-4">
        //                             <span className="text-sm text-[#3D475C]">Primary Billing Information</span>
        //                             <img
        //                                 loading="lazy"
        //                                 src={isPrimaryBilling ? "https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&" : "https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"}
        //                                 className="shrink-0 w-3 aspect-[0.93] cursor-pointer"
        //                                 alt={isPrimaryBilling ? "DropUp" : "Dropdown"}
        //                                 onClick={handleDropDownClickPrimaryBilling}
        //                             />
        //                         </div>
        //                         {isPrimaryBilling && (
        //                             <div className="pl-8 pr-8  pb-5 w-100">
        //                                 <div className="flex w-[60%] justify-between">
        //                                     <div className="flex flex-col">
        //                                         <span className="text-[#3D475C] px-2 py-3 " style={{ fontSize: '11.858px', fontWeight: '500' }}>Name</span>
        //                                         <span className="text-[#3D475C] px-2 py-3 " style={{ fontSize: '11.858px', fontWeight: '500' }}>Title</span>
        //                                         <span className="text-[#3D475C] px-2 py-3 " style={{ fontSize: '11.858px', fontWeight: '500' }}>Email</span>
        //                                         <span className="text-[#3D475C] px-2 py-3 " style={{ fontSize: '11.858px', fontWeight: '500' }}>Phone Number</span>
        //                                         <span className="text-[#3D475C] px-2 py-3 " style={{ fontSize: '11.858px', fontWeight: '500' }}>Mailing Address</span>
        //                                         <span className="text-[#3D475C] px-2 py-3 " style={{ fontSize: '11.858px', fontWeight: '500' }}>Country</span>
        //                                     </div>
        //                                     <div className="flex flex-col">
        //                                         <span className="text-[#3D475C] px-2 py-3" style={{ fontSize: '11.858px', fontWeight: '400' }}>John Smith</span>
        //                                         <span className="text-[#3D475C] px-2 py-3" style={{ fontSize: '11.858px', fontWeight: '400' }}>Location Branch Manager</span>
        //                                         <span className="text-[#3D475C] px-2 py-3" style={{ fontSize: '11.858px', fontWeight: '400' }}>johnsmith@tocamadera.com</span>
        //                                         <span className="text-[#3D475C] px-2 py-3" style={{ fontSize: '11.858px', fontWeight: '400' }}>+1-202-555-0116</span>
        //                                         <span className="text-[#3D475C] px-2 py-3" style={{ fontSize: '11.858px', fontWeight: '400' }}>2540 Highland View Drive, Sacramento, CA 95821 </span>
        //                                         <span className="text-[#3D475C] px-2 py-3" style={{ fontSize: '11.858px', fontWeight: '400' }}>United States</span>
        //                                     </div>
        //                                 </div>
        //                                 <div className="flex w-100 justify-end mt-3">
        //                                     <button className="text-sm text-[#2B3E50] bg-[#FFB2A4] rounded-md px-4 py-1" onClick={OpenEditBillingProfile}>Edit Billing Info</button>
        //                                 </div>
        //                             </div>
        //                         )}
        //                     </div>

        //                 )}




        //                 {/* Integrations */}
        //                 {activeTabBorder === 'Integrations' && (
        //                     <div className="px-6 pt-5 pb-3 mt-8 w-full textThemeColor  rounded-md shadow-xl max-md:flex-wrap max-md:px-5 max-md:max-w-full">
        //                         <h6>Integrations</h6>
        //                     </div>
        //                 )}


        //                 {/* privacy Policy */}
        //                 <div className="flex w-30 h-[50px] gap-3 text-[#8A92A6] mt-[20px] pt-2" style={{ fontSize: '12px', fontWeight: '400' }}>
        //                     <div>Privacy Policy</div>
        //                     <div>Terms of Use</div>
        //                 </div>
        //             </div>
        //         </div>
        //     </div>



        //     {/* // Dailog Box */}

        //     {/* Upgrade your plan */}
        //     {isModalOpenUpgradePlan && (
        //         <div id="static-modal" data-modal-backdrop="static" aria-hidden="true" className="fixed inset-0 z-50  flex justify-center items-center backdrop-brightness-50">
        //             <div className="textThemeColor relative p-4 w-[70%] h-[90%]  mt-[60px] mb-[50px] flex flex-col px-6 py-7 bg-white rounded-2xl shadow-2xl content" style={{ overflowY: 'auto', width: '70%' }}>
        //                 <div className="flex flex-col">
        //                     <div className="flex gap-5 justify-between w-full border-b pb-3">
        //                         <div className="flex gap-5">
        //                             <span className="text-[#2B3E50] text-sm" style={{ fontWeight: '700' }}>Change your plan</span>

        //                         </div>
        //                         <img onClick={closeModal}
        //                             loading="lazy"
        //                             src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
        //                             className="shrink-0 self-start mt-2.5 w-4 aspect-square cursor-pointer"
        //                         />
        //                     </div>
        //                     <div>
        //                         <div className="mt-3">
        //                             <span className="text-[#2B3E50] p-2" style={{ fontSize: '19.42px', fontWeight: '700' }}>Here are some recommended plans for you, John</span>
        //                         </div>
        //                         <div className="flex w-100 justify-between p-4 mt-2">
        //                             {/* Card 1 */}
        //                             <div className="flex flex-col p-7 bg-white rounded-2xl shadow-xl max-w-[291px] h-[485px]">
        //                                 <div className="flex flex-col pb-4 border-b border-zinc-300 w-[160px]">
        //                                     <div className="text-xs font-semibold leading-4 uppercase text-slate-700 tracking-[1.99px]">
        //                                         <span className="text-[#2B3E50]" style={{ fontSize: '10px', fontWeight: '600' }}>Free Trial</span>
        //                                     </div>
        //                                     <div className="flex gap-2 mt-2">
        //                                         <div className="text-3xl font-bold text-slate-700"><span style={{ fontSize: '26.776px', fontWeight: '700', color: '#2B3E50' }}>Free</span></div>
        //                                         <div className="my-auto text-sm leading-6 text-slate-700">
        //                                             <span className="text-[#2B3E50]" style={{ fontSize: '13px', fontWeight: '400' }}>14 Days Trial</span>
        //                                         </div>
        //                                     </div>
        //                                 </div>
        //                                 <div className="mt-3 text-sm font-medium leading-6 text-[#2B3E50]">
        //                                     Lorem ipsum dolor sit amet consectetur adip
        //                                 </div>
        //                                 <div className="flex gap-3 mt-6">
        //                                     <div className="my-auto text-base font-black text-slate-700">
        //                                         <Image src={circleSVG} alt="" />
        //                                     </div>
        //                                     <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
        //                                         <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
        //                                     </div>
        //                                 </div>
        //                                 <div className="flex gap-3 mt-3">
        //                                     <div className="my-auto text-base font-black text-[#2B3E50]">
        //                                         <Image src={circleSVG} alt="" />
        //                                     </div>
        //                                     <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
        //                                         <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
        //                                     </div>
        //                                 </div>
        //                                 <div className="flex gap-3 mt-3">
        //                                     <div className="my-auto text-base font-black text-[#2B3E50]">
        //                                         <Image src={circleSVG} alt="" />
        //                                     </div>
        //                                     <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
        //                                         <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
        //                                     </div>
        //                                 </div>
        //                                 <div className="flex gap-3 mt-3">
        //                                     <div className="my-auto text-base font-black text-[#2B3E50]">
        //                                         <Image src={circleSVG} alt="" />
        //                                     </div>
        //                                     <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
        //                                         <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
        //                                     </div>
        //                                 </div>
        //                                 <div className="flex gap-3 mt-3">
        //                                     <div className="my-auto text-base font-black text-[#2B3E50]">
        //                                         <Image src={circleSVG} alt="" />
        //                                     </div>
        //                                     <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
        //                                         <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
        //                                     </div>
        //                                 </div>
        //                                 <div className=" mt-4  tracking-wider">
        //                                     <button className="px-4 py-1  rounded-lg border border-solid border-slate-700 " style={{ fontSize: '13px', fontWeight: '600' }}>Select Plan</button>
        //                                 </div>
        //                             </div>
        //                             {/* Card 2 */}
        //                             <div className="flex flex-col p-7 bg-white rounded-2xl shadow-xl max-w-[291px] h-[485px]">
        //                                 <div className="flex mt-[-27.5px] w-100 justify-end ml-[28px]">
        //                                     <span className="text-[#fff] px-2 py-2 bg-[#2E746E] w-[120px] flex justify-center items-center" style={{ fontSize: '10px', borderTopRightRadius: '10px', letterSpacing: '1.988px' }}>Current Plan</span>
        //                                 </div>

        //                                 <div className="flex flex-col pb-4 border-b border-zinc-300 w-[160px]">
        //                                     <div className="text-xs font-semibold leading-4 uppercase text-slate-700 tracking-[1.99px]">
        //                                         <span className="text-[#2B3E50]" style={{ fontSize: '10px', fontWeight: '600' }}>Standard Plan</span>
        //                                     </div>
        //                                     <div className="flex gap-2 mt-2">
        //                                         <div className="text-3xl font-bold text-slate-700"><span style={{ fontSize: '26.776px', fontWeight: '700', color: '#2B3E50' }}>$89</span></div>
        //                                         <div className="my-auto text-sm leading-6 text-slate-700">
        //                                             <span className="text-[#2B3E50]" style={{ fontSize: '13px', fontWeight: '400' }}>/Month</span>
        //                                         </div>
        //                                     </div>
        //                                 </div>


        //                                 <div className="mt-3 text-sm font-medium leading-6 text-[#2B3E50]">
        //                                     Lorem ipsum dolor sit amet consectetur adip
        //                                 </div>
        //                                 <div className="flex gap-3 mt-6">
        //                                     <div className="my-auto text-base font-black text-slate-700">
        //                                         <Image src={circleSVG} alt="" />
        //                                     </div>
        //                                     <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
        //                                         <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
        //                                     </div>
        //                                 </div>
        //                                 <div className="flex gap-3 mt-3">
        //                                     <div className="my-auto text-base font-black text-[#2B3E50]">
        //                                         <Image src={circleSVG} alt="" />
        //                                     </div>
        //                                     <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
        //                                         <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
        //                                     </div>
        //                                 </div>
        //                                 <div className="flex gap-3 mt-3">
        //                                     <div className="my-auto text-base font-black text-[#2B3E50]">
        //                                         <Image src={circleSVG} alt="" />
        //                                     </div>
        //                                     <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
        //                                         <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
        //                                     </div>
        //                                 </div>
        //                                 <div className="flex gap-3 mt-3">
        //                                     <div className="my-auto text-base font-black text-[#2B3E50]">
        //                                         <Image src={circleSVG} alt="" />
        //                                     </div>
        //                                     <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
        //                                         <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
        //                                     </div>
        //                                 </div>
        //                                 <div className="flex gap-3 mt-3">
        //                                     <div className="my-auto text-base font-black text-[#2B3E50]">
        //                                         <Image src={circleSVG} alt="" />
        //                                     </div>
        //                                     <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
        //                                         <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
        //                                     </div>
        //                                 </div>

        //                             </div>
        //                             {/* Card 3 */}
        //                             <div className="flex flex-col p-7 bg-white rounded-2xl shadow-xl max-w-[291px] h-[485px]">
        //                                 <div className="flex flex-col pb-4 border-b border-zinc-300 w-[160px]">
        //                                     <div className="text-xs font-semibold leading-4 uppercase text-slate-700 tracking-[1.99px]">
        //                                         <span className="text-[#2B3E50]" style={{ fontSize: '10px', fontWeight: '600' }}>PREmium PLAN</span>
        //                                     </div>
        //                                     <div className="flex gap-2 mt-2">
        //                                         <div className="text-3xl font-bold text-slate-700"><span style={{ fontSize: '26.776px', fontWeight: '700', color: '#2B3E50' }}>$119</span></div>
        //                                         <div className="my-auto text-sm leading-6 text-slate-700">
        //                                             <span className="text-[#2B3E50]" style={{ fontSize: '13px', fontWeight: '400' }}>/Month</span>
        //                                         </div>
        //                                     </div>
        //                                 </div>
        //                                 <div className="mt-3 text-sm font-medium leading-6 text-[#2B3E50]">
        //                                     Lorem ipsum dolor sit amet consectetur adip
        //                                 </div>
        //                                 <div className="flex gap-3 mt-6">
        //                                     <div className="my-auto text-base font-black text-slate-700">
        //                                         <Image src={circleSVG} alt="" />
        //                                     </div>
        //                                     <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
        //                                         <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
        //                                     </div>
        //                                 </div>
        //                                 <div className="flex gap-3 mt-3">
        //                                     <div className="my-auto text-base font-black text-[#2B3E50]">
        //                                         <Image src={circleSVG} alt="" />
        //                                     </div>
        //                                     <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
        //                                         <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
        //                                     </div>
        //                                 </div>
        //                                 <div className="flex gap-3 mt-3">
        //                                     <div className="my-auto text-base font-black text-[#2B3E50]">
        //                                         <Image src={circleSVG} alt="" />
        //                                     </div>
        //                                     <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
        //                                         <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
        //                                     </div>
        //                                 </div>
        //                                 <div className="flex gap-3 mt-3">
        //                                     <div className="my-auto text-base font-black text-[#2B3E50]">
        //                                         <Image src={circleSVG} alt="" />
        //                                     </div>
        //                                     <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
        //                                         <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
        //                                     </div>
        //                                 </div>
        //                                 <div className="flex gap-3 mt-3">
        //                                     <div className="my-auto text-base font-black text-[#2B3E50]">
        //                                         <Image src={circleSVG} alt="" />
        //                                     </div>
        //                                     <div className="flex-1 text-sm font-medium leading-6 text-[#2B3E50]">
        //                                         <span style={{ fontSize: '13px', fontWeight: '500' }}>Key Feature</span>
        //                                     </div>
        //                                 </div>
        //                                 <div className=" mt-4  tracking-wider">
        //                                     <button className="px-4 py-1  rounded-lg bg-[#FFB2A4]" style={{ fontSize: '13px', fontWeight: '600' }}>Select Plan</button>
        //                                 </div>
        //                             </div>
        //                         </div>

        //                         <div>
        //                             <div className="flex w-100 pl-10 pr-10 w-100 ">
        //                                 <div className="flex justify-center w-[100%]">
        //                                     <div className="flex justify-center gap-4 items-center bg-[#DEE2E6] px-6 py-3 rounded-md">
        //                                         <div><Image src={assistance} alt="" /></div>
        //                                         <div className="flex flex-col">
        //                                             <span className="text-[#2B3E50]" style={{ fontSize: '13px', fontWeight: '700' }}>Need assistance with updating or selecting a new plan?</span>
        //                                             <span className="text-[#2B3E50]" style={{ fontSize: '10px', fontWeight: '300' }}>Answer a few questions and we’ll find options that fit your needs.</span>
        //                                         </div>
        //                                         <div>
        //                                             <button className="px-4 py-1 text-[#2B3E50] bg-[#B5D7D1] rounded-md">Get Started</button>
        //                                         </div>
        //                                     </div>
        //                                 </div>
        //                             </div>
        //                         </div>
        //                     </div>

        //                 </div>
        //             </div>
        //         </div>
        //     )}

        //     {/* Add New Payment Method */}
        //     {isopenPaymentMethod && (
        //         <div id="static-modal" data-modal-backdrop="static" aria-hidden="true" className="fixed inset-0 z-50  flex justify-center items-center backdrop-brightness-50">
        //             <div className="textThemeColor relative p-4 w-[50%] h-[80%]  mt-[60px] mb-[50px] flex flex-col px-6 py-7 bg-white rounded-2xl shadow-2xl content" style={{ overflowY: 'auto', width: '40%' }}>
        //                 <div className="flex flex-col">
        //                     <div className="flex gap-5 justify-between w-full pb-3">
        //                         <div className="flex gap-5">
        //                             <span className="text-[#2B3E50] text-sm" style={{ fontWeight: '700' }}>Add New Payment Method</span>
        //                         </div>
        //                         <img onClick={closeModal}
        //                             loading="lazy"
        //                             src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
        //                             className="shrink-0 self-start mt-2.5 w-4 aspect-square cursor-pointer"
        //                         />
        //                     </div>
        //                     <div>
        //                         <div className="flex gap-5">
        //                             <div className="flex flex-col">
        //                                 <span className="text-[#2B3E50] py-1.5" style={{ fontSize: '12px', fontWeight: '700' }}>Primary Contact</span>
        //                                 <span className="text-[#2B3E50] py-1.5" style={{ fontSize: '12px', fontWeight: '700' }}>Address</span>
        //                                 <span className="text-[#2B3E50] py-1.5" style={{ fontSize: '12px', fontWeight: '700' }}>Phone Number</span>
        //                                 <span className="text-[#2B3E50] py-1.5" style={{ fontSize: '12px', fontWeight: '700' }}>Website</span>
        //                             </div>
        //                             <div className="flex flex-col">
        //                                 <div className="flex gap-3 py-1.5">
        //                                     <span className="text-[#737373]" style={{ fontSize: '12px', fontWeight: '400' }}>John Smith, COO</span>
        //                                     <span className="flex justify-center items-center text-[#fff] px-3 bg-[#CA2430] rounded-lg py-0.5" style={{ fontSize: '7px', fontWeight: '400' }}>1587 Prime</span>
        //                                 </div>
        //                                 <span className="text-[#737373] py-1.5" style={{ fontSize: '12px', fontWeight: '400' }}>4381 NW N River Dr, Kansas City, KS 66012</span>
        //                                 <span className="text-[#737373] py-1.5" style={{ fontSize: '12px', fontWeight: '400' }}>+01234567890</span>
        //                                 <span className="text-[#737373] py-1.5" style={{ fontSize: '12px', fontWeight: '400' }}>https://www.1587prime.com</span>
        //                             </div>
        //                         </div>
        //                         <div className="flex gap-5">
        //                             <div className="flex flex-col py-1.5">
        //                                 <span className="py-1.5 mt-[4px]">**** **** **** **48</span>
        //                                 <span className="py-1.5 mt-[3px]">********48</span>

        //                             </div>
        //                             <div className="flex flex-col py-1.5 gap-2">
        //                                 <div className="py-1.5">
        //                                     <span className="text-[#B5D7D1] px-3 py-0.5 bg-[#2E746E] rounded-lg" style={{ fontSize: '12px', fontWeight: '400' }}>Visa</span>
        //                                 </div>
        //                                 <div className="flex gap-2 py-1.5 items-center">
        //                                     <span className="text-[#2B3E50] bg-[#B5D7D1] px-3 py-0.5 bg-[#B5D7D1] rounded-lg" style={{ fontSize: '12px', fontWeight: '400' }}>ACH</span>
        //                                     <div className="flex gap-2">
        //                                         <span className="text-[#737373]" style={{ fontSize: '12px', fontWeight: '400' }}> + Make Primary</span>

        //                                     </div>
        //                                     <div>
        //                                         <img
        //                                             loading="lazy"
        //                                             srcSet="https://cdn.builder.io/api/v1/image/assets/TEMP/3183b9ff-b162-49dc-8ddd-234df23113a7?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=100 100w, https://cdn.builder.io/api/v1/image/assets/TEMP/3183b9ff-b162-49dc-8ddd-234df23113a7?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=200 200w, https://cdn.builder.io/api/v1/image/assets/TEMP/3183b9ff-b162-49dc-8ddd-234df23113a7?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=400 400w, https://cdn.builder.io/api/v1/image/assets/TEMP/3183b9ff-b162-49dc-8ddd-234df23113a7?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=800 800w, https://cdn.builder.io/api/v1/image/assets/TEMP/3183b9ff-b162-49dc-8ddd-234df23113a7?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1200 1200w, https://cdn.builder.io/api/v1/image/assets/TEMP/3183b9ff-b162-49dc-8ddd-234df23113a7?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1600 1600w, https://cdn.builder.io/api/v1/image/assets/TEMP/3183b9ff-b162-49dc-8ddd-234df23113a7?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=2000 2000w, https://cdn.builder.io/api/v1/image/assets/TEMP/3183b9ff-b162-49dc-8ddd-234df23113a7?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
        //                                             className="w-full aspect-[0.93] max-w-[12px]"
        //                                         />
        //                                     </div>
        //                                 </div>
        //                             </div>
        //                         </div>
        //                         <div>
        //                             <div className="flex items-center gap-1">
        //                                 <span style={{ fontSize: '12px', fontWeight: '500', letterSpacing: '0.359px' }}>Payment Method</span><span className="text-rose-600">*</span>
        //                             </div>
        //                             <div className="relative flex flex-col ">
        //                                 <div className="flex  border items-center gap-3 px-2 w-[110px] rounded-md py-1.5 mt-2">
        //                                     <span className="text-[#9499A1]" style={{ fontSize: '12px', fontWeight: '400' }}>{selectionCard}</span>
        //                                     <Image src={dropDown} alt="" onClick={dropDownCardClick} />
        //                                 </div>
        //                                 {isCardOpen && (
        //                                     <div className="absolute mt-1 w-[110px] bg-white shadow-lg top-[26%]">
        //                                         {cardOptions.map((option, index) => (
        //                                             <div
        //                                                 key={index}
        //                                                 className="px-2 py-1.5 hover:bg-gray-100 cursor-pointer text-[#9499A1]"
        //                                                 onClick={() => dropDownCardOptionClick(option)}
        //                                                 style={{ fontSize: '12px', fontWeight: '400' }}
        //                                             >
        //                                                 {option}
        //                                             </div>
        //                                         ))}
        //                                     </div>
        //                                 )}

        //                                 <div className="flex rounded-md py-1 mt-3 border w-100">
        //                                     <input type="text" name="" id="" className="border-none outline-none text-[#9499A1] px-1 w-100" placeholder="••••••••••••••48" />
        //                                 </div>

        //                                 <div className="flex gap-7 w-100">
        //                                     <div className="flex rounded-md py-1 mt-3 border w-[100px]" style={{ overflow: 'hidden' }}>
        //                                         <input type="password" name="" id="" className="border-none outline-none text-[#9499A1] px-1" placeholder="•••" />
        //                                     </div>
        //                                     <div className="flex rounded-md py-1 mt-3 border">
        //                                         <input type="text" name="" id="" className="border-none outline-none text-[#9499A1] px-1.5" placeholder="11/30" />
        //                                     </div>
        //                                     <div className="flex rounded-md py-1 mt-3 border w-[150px]" style={{ overflow: 'hidden' }}>
        //                                         <input type="text" name="" id="" className="border-none outline-none text-[#9499A1] px-1.5" placeholder="66012" />
        //                                     </div>
        //                                 </div>
        //                             </div>
        //                             <div className="mt-3">
        //                                 <span className="text-[#3D475C]" style={{ fontSize: '12px', fontWeight: '500' }}>+ Add Additional Payment Method</span>
        //                             </div>
        //                         </div>
        //                         <div className="flex w-100 justify-end gap-3 mt-3">
        //                             <button className="text-[#151A2E] px-3 py-2 rounded-md bg-[#EDE9E7]" style={{ fontSize: '12px', fontWeight: '400' }} onClick={closeModal}>Cancel</button>
        //                             <button className="text-[#151A2E] px-3 py-2 rounded-md bg-[#FFB2A4]" style={{ fontSize: '12px', fontWeight: '400' }}>Save Payment Method</button>
        //                         </div>
        //                     </div>
        //                 </div>
        //             </div>
        //         </div>
        //     )}

        //     {/* Edit Billing Profile */}
        //     {isOpenEditBillingProfile && (
        //         <div id="static-modal" data-modal-backdrop="static" aria-hidden="true" className="fixed inset-0 z-50  flex justify-center items-center backdrop-brightness-50">
        //             <div className="textThemeColor relative p-4 w-[50%] h-[80%]  mt-[60px] mb-[50px] flex flex-col px-6 py-7 bg-white rounded-2xl shadow-2xl content" style={{ overflowY: 'auto', width: '40%' }}>
        //                 <div className="flex flex-col">
        //                     <div className="flex gap-5 justify-between w-full pb-3">
        //                         <div className="flex gap-5">
        //                             <span className="text-[#2B3E50] text-sm" style={{ fontWeight: '700' }}>Edit Billing Profile</span>
        //                         </div>
        //                         <img onClick={closeModal}
        //                             loading="lazy"
        //                             src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
        //                             className="shrink-0 self-start mt-2.5 w-4 aspect-square cursor-pointer"
        //                         />
        //                     </div>
        //                     <div>
        //                         <div>
        //                             <div>
        //                                 <div>
        //                                     <span style={{ fontSize: '12px', fontWeight: '500', letterSpacing: '0.359px' }}>Billing Profile Name</span><span className="text-rose-600">*</span>

        //                                     <div className="flex rounded-md py-1 border w-100">
        //                                         <input type="text" name="" id="" className="border-none outline-none text-[#9499A1] px-2 w-100 text-sm" placeholder="1587 Prime - Kansas City" />
        //                                     </div>
        //                                 </div>

        //                                 <div className="flex w-100 gap-5 mt-3">
        //                                     <div className="w-[50%]">
        //                                         <span style={{ fontSize: '12px', fontWeight: '500', letterSpacing: '0.359px' }}>Phone Number</span><span className="text-rose-600">*</span>
        //                                         <div className="flex rounded-md py-1 border w-100">
        //                                             <input type="text" name="" id="" className="border-none outline-none text-[#9499A1] px-2 w-100 text-sm" placeholder="1+01234567890" />
        //                                         </div>
        //                                     </div>
        //                                     <div className="w-[50%]">
        //                                         <div className="flex w-100 justify-between">
        //                                             <div>
        //                                                 <span style={{ fontSize: '12px', fontWeight: '500', letterSpacing: '0.359px' }}>Website</span><span className="text-rose-600">*</span>
        //                                             </div>
        //                                             <Image src={dropDown} alt="" className="mr-3" />
        //                                         </div>
        //                                         <div className="flex rounded-md py-1 border w-100">
        //                                             <input type="text" name="" id="" className="border-none outline-none text-[#9499A1] px-2 w-100 text-sm" placeholder="www.1587prime.com" />
        //                                         </div>
        //                                     </div>
        //                                 </div>


        //                                 <div className="mt-3">
        //                                     <div className="flex w-100 justify-between">
        //                                         <div>
        //                                             <span style={{ fontSize: '12px', fontWeight: '500', letterSpacing: '0.359px' }}>Billing Profile Name</span><span className="text-rose-600">*</span>
        //                                         </div>
        //                                         <Image src={dropDown} alt="" className="mr-3" />
        //                                     </div>
        //                                     <div className="flex rounded-md py-1 border w-100">
        //                                         <input type="text" name="" id="" className="border-none outline-none text-[#9499A1] px-2 w-100 text-sm" placeholder="1715 Pacific Ave" />
        //                                     </div>
        //                                 </div>

        //                                 <div className="flex w-100 gap-3 mt-3">
        //                                     <div className="flex items-center  rounded-md py-1 border w-[35%]">
        //                                         <div className="flex">
        //                                             <input type="text" name="" id="" className="border-none outline-none text-[#9499A1] px-2 text-sm w-[90%]" placeholder="Kansas City" />
        //                                             <Image src={dropDown} alt="" className="" />
        //                                         </div>
        //                                     </div>
        //                                     <div className="flex items-center rounded-md py-1 border w-[35%]">
        //                                         <div className="flex">
        //                                             <input type="text" name="" id="" className="border-none outline-none text-[#9499A1] px-2 text-sm w-[90%]" placeholder="KS City" />
        //                                             <Image src={dropDown} alt="" className="" />
        //                                         </div>
        //                                     </div>
        //                                     <div className="flex items-center rounded-md py-1 border w-[30%]">
        //                                         <div className="flex">
        //                                             <input type="text" name="" id="" className="border-none outline-none text-[#9499A1] px-2 text-sm w-[90%]" placeholder="66012" />
        //                                             <Image src={dropDown} alt="" className="" />
        //                                         </div>
        //                                     </div>
        //                                 </div>


        //                             </div>

        //                         </div>
        //                         <div>
        //                             <div className="flex items-center gap-1 mt-3">
        //                                 <span style={{ fontSize: '12px', fontWeight: '500', letterSpacing: '0.359px' }}>Payment Method</span><span className="text-rose-600">*</span>
        //                             </div>
        //                             <div className="relative flex flex-col ">
        //                                 <div className="flex gap-3">
        //                                     <div className="flex  border items-center gap-3 px-2 w-[110px] rounded-md py-1.5 mt-2">
        //                                         <span className="text-[#9499A1]" style={{ fontSize: '12px', fontWeight: '400' }}>{selectionCard}</span>
        //                                         <Image src={dropDown} alt="" onClick={dropDownCardClick} />
        //                                     </div>
        //                                     <div className="flex items-center pt-[4px]">
        //                                         <span className="text-[#3D475C]" style={{ fontSize: '12px', fontWeight: '500' }}>+ Add Additional Payment Method</span>
        //                                     </div>
        //                                 </div>
        //                                 {isCardOpen && (
        //                                     <div className="absolute mt-1 w-[110px] bg-white shadow-lg top-[26%]">
        //                                         {cardOptions.map((option, index) => (
        //                                             <div
        //                                                 key={index}
        //                                                 className="px-2 py-1.5 hover:bg-gray-100 cursor-pointer text-[#9499A1]"
        //                                                 onClick={() => dropDownCardOptionClick(option)}
        //                                                 style={{ fontSize: '12px', fontWeight: '400' }}
        //                                             >
        //                                                 {option}
        //                                             </div>
        //                                         ))}
        //                                     </div>
        //                                 )}

        //                                 <div className="flex rounded-md py-1 mt-3 border w-100">
        //                                     <input type="text" name="" id="" className="border-none outline-none text-[#9499A1] px-1 w-100" placeholder="••••••••••••••48" />
        //                                 </div>

        //                                 <div className="flex gap-7 w-100">
        //                                     <div className="flex rounded-md py-1 mt-3 border w-[100px]" style={{ overflow: 'hidden' }}>
        //                                         <input type="password" name="" id="" className="border-none outline-none text-[#9499A1] px-1" placeholder="•••" />
        //                                     </div>
        //                                     <div className="flex rounded-md py-1 mt-3 border">
        //                                         <input type="text" name="" id="" className="border-none outline-none text-[#9499A1] px-1.5" placeholder="11/30" />
        //                                     </div>
        //                                     <div className="flex rounded-md py-1 mt-3 border w-[150px]" style={{ overflow: 'hidden' }}>
        //                                         <input type="text" name="" id="" className="border-none outline-none text-[#9499A1] px-1.5" placeholder="66012" />
        //                                     </div>
        //                                 </div>
        //                             </div>
        //                             <div className="mt-3">
        //                             </div>
        //                         </div>
        //                         <div className="flex w-100 justify-end gap-3 mt-4">
        //                             <button className="text-[#151A2E] px-3 py-2 rounded-md bg-[#EDE9E7]" style={{ fontSize: '12px', fontWeight: '400' }} onClick={closeModal}>Cancel</button>
        //                             <button className="text-[#151A2E] px-3 py-2 rounded-md bg-[#FFB2A4]" style={{ fontSize: '12px', fontWeight: '400' }} onClick={openNextEditingProfile}>Next</button>
        //                         </div>
        //                     </div>
        //                 </div>
        //             </div>
        //         </div>
        //     )}

        //     {/* Next Edit Billing Profile */}
        //     {isOpenNextEditingProfile && (
        //         <div id="static-modal" data-modal-backdrop="static" aria-hidden="true" className="fixed inset-0 z-50  flex justify-center items-center backdrop-brightness-50">
        //             <div className="textThemeColor relative p-4 w-[50%] h-[80%]  mt-[60px] mb-[50px] flex flex-col px-6 py-7 bg-white rounded-2xl shadow-2xl content" style={{ overflowY: 'auto', width: '40%' }}>
        //                 <div className="flex flex-col">
        //                     <div className="flex gap-5 justify-between w-full pb-3">
        //                         <div className="flex gap-5">
        //                             <span className="text-[#2B3E50] text-sm" style={{ fontWeight: '700' }}>Edit Billing Profile</span>
        //                         </div>
        //                         <img onClick={closeModal}
        //                             loading="lazy"
        //                             src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
        //                             className="shrink-0 self-start mt-2.5 w-4 aspect-square cursor-pointer"
        //                         />
        //                     </div>
        //                     <div>
        //                         <div>
        //                             <span className="text-[#2B3E50]" style={{ fontSize: '14.421px', fontWeight: '700' }}>1587 Prime - Kansas City</span>
        //                         </div>
        //                         <div className="pl-4 pt-4 p-4 pb-2 border-b">
        //                             <div className="flex gap-5">
        //                                 <div className="flex flex-col">
        //                                     <span className="text-[#2B3E50] py-1.5" style={{ fontSize: '12px', fontWeight: '700' }}>Primary Contact</span>
        //                                     <span className="text-[#2B3E50] py-1.5" style={{ fontSize: '12px', fontWeight: '700' }}>Address</span>
        //                                     <span className="text-[#2B3E50] py-1.5" style={{ fontSize: '12px', fontWeight: '700' }}>Phone Number</span>
        //                                     <span className="text-[#2B3E50] py-1.5" style={{ fontSize: '12px', fontWeight: '700' }}>Website</span>
        //                                 </div>
        //                                 <div className="flex flex-col">
        //                                     <div className="flex gap-3 py-1.5">
        //                                         <span className="text-[#737373]" style={{ fontSize: '12px', fontWeight: '400' }}>John Smith, COO</span>
        //                                         <span className="flex justify-center items-center text-[#fff] px-3 bg-[#CA2430] rounded-lg py-0.5" style={{ fontSize: '7px', fontWeight: '400' }}>1587 Prime</span>
        //                                     </div>
        //                                     <span className="text-[#737373] py-1.5" style={{ fontSize: '12px', fontWeight: '400' }}>4381 NW N River Dr, Kansas City, KS 66012</span>
        //                                     <span className="text-[#737373] py-1.5" style={{ fontSize: '12px', fontWeight: '400' }}>+01234567890</span>
        //                                     <span className="text-[#737373] py-1.5" style={{ fontSize: '12px', fontWeight: '400' }}>https://www.1587prime.com</span>
        //                                 </div>
        //                             </div>
        //                             <div className="flex gap-5">
        //                                 <div className="flex flex-col py-1.5">
        //                                     <span className="py-1.5 mt-[4px]">**** **** **** **48</span>
        //                                 </div>
        //                                 <div className="flex flex-col py-1.5 gap-2">
        //                                     <div className="py-1.5">
        //                                         <span className="text-[#B5D7D1] px-3 py-0.5 bg-[#2E746E] rounded-lg" style={{ fontSize: '12px', fontWeight: '400' }}>Visa</span>
        //                                     </div>
        //                                 </div>
        //                             </div>
        //                         </div>
        //                         <div>
        //                             <div className="flex flex-col mt-3">
        //                                 <span className="text-[#2B3E50]" style={{ fontSize: '14.421px', fontWeight: '700' }}>Choose Your Concept</span>
        //                                 <span className="text-[#9499A1]" style={{ fontSize: '9px', fontWeight: '400' }}>Link your billing profile to a concept or location.</span>
        //                             </div>
        //                             <div>
        //                                 <div className="flex w-100 gap-10 mt-3" >
        //                                     <div className="flex items-center gap-2">
        //                                         <input type="checkbox" name="" id="" />
        //                                         <label htmlFor="" className="text-[#2B3E50]" style={{ fontSize: '12px', fontWeight: '400' }}>1587 Prime</label>
        //                                     </div>
        //                                     <div className="flex items-center gap-2">
        //                                         <input type="checkbox" name="" id="" />
        //                                         <label htmlFor="" className="text-[#2B3E50]" style={{ fontSize: '12px', fontWeight: '400' }}>Casa Madera</label>
        //                                     </div>
        //                                     <div className="flex items-center gap-2">
        //                                         <input type="checkbox" name="" id="" />
        //                                         <label htmlFor="" className="text-[#2B3E50]" style={{ fontSize: '12px', fontWeight: '400' }}>Meduza Mediterannia</label>
        //                                     </div>
        //                                     <div className="flex items-center gap-2">
        //                                         <input type="checkbox" name="" id="" />
        //                                         <label htmlFor="" className="text-[#2B3E50]" style={{ fontSize: '12px', fontWeight: '400' }}>Sparrow Italia</label>
        //                                     </div>
        //                                 </div>
        //                                 <div className="flex mt-3">
        //                                     <div className="flex items-center gap-2">
        //                                         <input type="checkbox" name="" id="" />
        //                                         <label htmlFor="" className="text-[#2B3E50]" style={{ fontSize: '12px', fontWeight: '400' }}>Toca Madera</label>
        //                                     </div>
        //                                 </div>
        //                             </div>
        //                             <div className="flex flex-col mt-3">
        //                                 <span className="text-[#2B3E50]" style={{ fontSize: '14.421px', fontWeight: '700' }}>Choose Your Locations</span>
        //                                 <span className="text-[#9499A1]" style={{ fontSize: '9px', fontWeight: '400' }}>Link your billing profile to a concept or location.</span>

        //                                 <div className="flex w-100 gap-10 mt-3">
        //                                     <div className="flex items-center gap-2">
        //                                         <input type="checkbox" checked={checkedItems.selectAll} onChange={handleSelectAllChange} />
        //                                         <label htmlFor="selectAll" className="text-[#2B3E50]" style={{ fontSize: '12px', fontWeight: '400' }}>Select All</label>
        //                                     </div>
        //                                 </div>

        //                                 <div className="flex w-100 gap-10 mt-3">
        //                                     <div className="flex items-center gap-2">
        //                                         <input type="checkbox" checked={checkedItems.primeKansasCity} onChange={() => handleCheckboxChange('primeKansasCity')} />
        //                                         <label htmlFor="primeKansasCity" className="text-[#2B3E50]" style={{ fontSize: '12px', fontWeight: '400' }}>1587 Prime Kansas City</label>
        //                                     </div>
        //                                     <div className="flex items-center gap-2">
        //                                         <input type="checkbox" checked={checkedItems.tocaMaderaHouston} onChange={() => handleCheckboxChange('tocaMaderaHouston')} />
        //                                         <label htmlFor="tocaMaderaHouston" className="text-[#2B3E50]" style={{ fontSize: '12px', fontWeight: '400' }}>Toca Madera Houston</label>
        //                                     </div>
        //                                     <div className="flex items-center gap-2">
        //                                         <input type="checkbox" checked={checkedItems.tocaMaderaLasVegas} onChange={() => handleCheckboxChange('tocaMaderaLasVegas')} />
        //                                         <label htmlFor="tocaMaderaLasVegas" className="text-[#2B3E50]" style={{ fontSize: '12px', fontWeight: '400' }}>Toca Madera Las Vegas</label>
        //                                     </div>
        //                                 </div>

        //                                 <div className="flex w-100 mt-3 gap-[59px]">
        //                                     <div className="flex items-center gap-2">
        //                                         <input type="checkbox" checked={checkedItems.tocaMaderaMiami} onChange={() => handleCheckboxChange('tocaMaderaMiami')} />
        //                                         <label htmlFor="tocaMaderaMiami" className="text-[#2B3E50]" style={{ fontSize: '12px', fontWeight: '400' }}>Toca Madera Miami</label>
        //                                     </div>
        //                                     <div className="flex items-center gap-2">
        //                                         <input type="checkbox" checked={checkedItems.tocaMaderaWestHollywood} onChange={() => handleCheckboxChange('tocaMaderaWestHollywood')} />
        //                                         <label htmlFor="tocaMaderaWestHollywood" className="text-[#2B3E50]" style={{ fontSize: '12px', fontWeight: '400' }}>Toca Madera West Hollywood</label>
        //                                     </div>
        //                                 </div>
        //                             </div>

        //                         </div>

        //                         <div className="flex w-100 justify-end gap-3 mt-5">
        //                             <button className="text-[#151A2E] px-3 py-2 rounded-md bg-[#EDE9E7]" style={{ fontSize: '12px', fontWeight: '400' }} onClick={closeModal}>Cancel</button>
        //                             <button className="text-[#151A2E] px-3 py-2 rounded-md bg-[#EDE9E7]" style={{ fontSize: '12px', fontWeight: '400' }} onClick={previous}>Previous</button>
        //                             <button className="text-[#151A2E] px-3 py-2 rounded-md bg-[#FFB2A4]" style={{ fontSize: '12px', fontWeight: '400' }}>Save Billing Profile</button>
        //                         </div>
        //                     </div>
        //                 </div>
        //             </div>
        //         </div>
        //     )}

        // </div >

<>
</>
    );
}           
