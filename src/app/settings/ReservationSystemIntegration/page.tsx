'use client'
import { useState } from "react";

export default function Page() {

    const [activeTab, setActiveTab] = useState('Integrations');
    const tabs: string[] = ['Locations', 'Billing', 'Integrations'];

    // Set Reservation System Integrations as the default active integration tab
    const [activeIntegrationTab, setActiveIntegrationTab] = useState('Reservation System Integrations');
    const integrationTabs = [
        "Phone System Integrations",
        "Reservation System Integrations",
        "CRM & POS Integrations",
        "Web & Social Media Integrations"
    ];

    const openTab = (tab: string) => {
        setActiveTab(tab);
    };

    const handleIntegrationTabClick = (tab: string) => {
        setActiveIntegrationTab(tab);
    };

    // Modal
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = () => {
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
    };

    // Toggle TIN/EIN visibility
    const [isNumberVisible, setIsNumberVisible] = useState(false);
    const fullNumber = "123456789";  // Replace with the actual full TIN/EIN number
    const maskedNumber = "•••••6789";  // Replace with the last 4 digits of the TIN/EIN

    const toggleNumberVisibility = () => {
        setIsNumberVisible(!isNumberVisible);
    };

    return (
        <>
            <div className="pt-10 pl-10 pr-10 w-100 bg-stone-50" style={{ backgroundColor: 'var(--hot-main-color)', borderTopRightRadius: '50px' }}>
                <div className="flex gap-15 max-md:flex-col max-md:gap-0">
                    <div className="flex flex-col w-[100%] max-md:ml-0 max-md:w-full">
                        <div className="px-9 pt-6 pl-6 pr-6 font-manrope" style={{ backgroundColor: 'var(--hot-main-color)', borderTopRightRadius: '50px' }}>
                            {/* Header */}
                            <div className=''>
                                <div className="flex items-center ">
                                    <div className="mr-2">
                                        <div className="flex items-center gap-[10px]">
                                            <h1 className="text-3xl font-bold font-family textThemeColor">Integrations &gt; Reservation System Integrations</h1>
                                        </div>
                                        <p className="text-sm text-[#2E746E] font-family">Noble33</p>
                                    </div>
                                </div>
                            </div>

                            <div className="text-xs text-[#3D475C] cardColor shadow rounded w-xl p-4 mt-4 flex flex-col" >
                                <div className='flex '>
                                    <div className="relative rounded-full object:contain ">
                                        <img
                                            loading="lazy"
                                            srcSet="https://cdn.builder.io/api/v1/image/assets/TEMP/283d034a-ab2f-4e2c-be3c-8cc77cc71a13?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=100 100w, https://cdn.builder.io/api/v1/image/assets/TEMP/283d034a-ab2f-4e2c-be3c-8cc77cc71a13?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=200 200w, https://cdn.builder.io/api/v1/image/assets/TEMP/283d034a-ab2f-4e2c-be3c-8cc77cc71a13?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=400 400w, https://cdn.builder.io/api/v1/image/assets/TEMP/283d034a-ab2f-4e2c-be3c-8cc77cc71a13?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=800 800w, https://cdn.builder.io/api/v1/image/assets/TEMP/283d034a-ab2f-4e2c-be3c-8cc77cc71a13?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1200 1200w, https://cdn.builder.io/api/v1/image/assets/TEMP/283d034a-ab2f-4e2c-be3c-8cc77cc71a13?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1600 1600w, https://cdn.builder.io/api/v1/image/assets/TEMP/283d034a-ab2f-4e2c-be3c-8cc77cc71a13?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=2000 2000w, https://cdn.builder.io/api/v1/image/assets/TEMP/283d034a-ab2f-4e2c-be3c-8cc77cc71a13?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                            className="w-full mr-5 mt-5 aspect-square fill-black max-w-[100px]"
                                        />
                                    </div>
                                    <div className="ml-4 flex-grow flex flex-col justify-between w-3/4">
                                        <div className="flex justify-end space-x-5">
                                            <button className="bg-[#FFB2A4] text-[#2B3E50] p-2 text-xs rounded font-family">Add Integration</button>
                                            <button className="flex items-center justify-center bg-[#F8F9FA] text-[#9499A1] p-2 text-xs rounded font-family"><span>...</span></button>
                                        </div>

                                        <div className="flex flex-col mt-2">
                                            <div className='flex flex-row gap-2 items-center'>
                                                <div className="font-bold text-[21px] font-family textThemeColor">John Smith</div>
                                                <button className='bg-[#B5D7D1] text-[16px] px-3 py-1 text-[#2B3E50] rounded-full font-family'>Pro</button>

                                            </div>
                                            <div className='mb-4 mt-2 font-family'><span className="font-family text-[#9499A1]">Location Manager for West Hollywood</span></div>

                                            <div className='flex flex-row gap-4 text-[#9499A1]'>
                                                <div className='flex items-center'>
                                                    <svg className='mr-2' width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path fillRule="evenodd" clipRule="evenodd" d="M9.78481 5.57275C9.78481 8.81821 5.39247 11.6 5.39247 11.6C5.39247 11.6 1.00012 8.81821 1.00012 5.57275C1.00012 3.26822 2.96664 1.40002 5.39247 1.40002C7.81829 1.40002 9.78481 3.26822 9.78481 5.57275V5.57275Z" stroke="#3D475C" strokeWidth="1.27053" strokeLinecap="round" strokeLinejoin="round" />
                                                        <ellipse cx="5.39246" cy="5.57273" rx="1.46411" ry="1.39091" stroke="#3D475C" strokeWidth="1.27053" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                    <span className="font-family text-[#9499A1]">California, United States</span>
                                                </div>
                                                <div className='flex items-center '>
                                                    <svg className='mr-2' width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M5.27661 7.01344C5.74442 7.60986 6.4608 7.98312 7.23982 8.03632C8.01884 8.08953 8.78368 7.81744 9.33584 7.29068L10.9509 5.75044C11.971 4.74319 11.9564 3.1421 10.9181 2.1519C9.87981 1.1617 8.20092 1.14779 7.14472 2.12063L6.21874 2.99856" stroke="#3D475C" strokeWidth="1.27053" strokeLinecap="round" strokeLinejoin="round" />
                                                        <path d="M7.43005 5.98661C6.96224 5.39018 6.24586 5.01693 5.46684 4.96372C4.68782 4.91051 3.92298 5.1826 3.37082 5.70936L1.75574 7.2496C0.735626 8.25686 0.750215 9.85794 1.78853 10.8481C2.82685 11.8383 4.50574 11.8523 5.56194 10.8794L6.48254 10.0015" stroke="#3D475C" strokeWidth="1.27053" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                    <span className="font-family text-[#9499A1]">john.smith@tocamadera.com</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-5 pt-3 text-[#2B3E50] flex border-t  gap-[20px]">
                                    {tabs.map((tab: string) => (
                                        <button
                                            key={tab}
                                            className={`p-2 ${activeTab === tab ? 'border-b-2 border-[#2B3E50]' : 'text-[#9499A1]'}  font-family`}
                                            style={{ fontSize: '16px' }}
                                            onClick={() => openTab(tab)}
                                        >
                                            {tab}
                                        </button>
                                    ))}
                                </div>


                            </div>


{/* Reservation System Integrations */}
{activeTab === 'Integrations' && (
    <div className="p-4 cardColor rounded-md shadow-2xl mt-4 ">
        <nav className="flex flex-wrap gap-10 mt-3.5 max-w-full text-xs font-medium tracking-wide leading-none border-b pb-3.5">
            <div className="flex flex-col grow shrink-0 self-start whitespace-nowrap basis-0 w-fit">
                <div className="flex overflow-hidden gap-6 items-start px-1">
                    {integrationTabs.map((tab) => (
                        <a
                            key={tab}
                            href={`#${tab.toLowerCase().replace(/\s+/g, '-')}`}
                            className={`${
                                activeIntegrationTab === tab
                                    ? 'text-[#2b3e50] border-b-2 border-[#2b3e50]'
                                    : 'text-[#9499A1]'
                            } no-underline`}
                            onClick={() => handleIntegrationTabClick(tab)}
                        >
                            {tab}
                        </a>
                    ))}
                </div>
            </div>
        </nav>
        <div className="flex flex-col items-center self-stretch pt-4 pb-16 mt-5 text-xs bg-white rounded-lg shadow-[0px_2px_41px_rgba(0,0,0,0.04)] max-md:max-w-full">
            <img
                loading="lazy"
                src="https://cdn.builder.io/api/v1/image/assets/TEMP/03ba40201eee43fee4a935c516a6ddd7ed7015e0c14581b46fb15754b10f955a?placeholderIfAbsent=true&apiKey=30d4beefa4e34f04b1c767f4598e057f"
                alt="Integration icon"
                className="object-contain mt-20 aspect-square w-[70px] max-md:mt-10"
            />
            <h3 className="mt-4 text-base font-bold tracking-wide leading-none text-center text-slate-700 text-[#2b3e50]">Connect your first integration</h3>
            <button className="px-3.5 py-1.5 mt-8 max-w-full leading-5 text-center bg-red-300 rounded-md text-slate-700 w-[150px] text-[#2b3e50]">
                Connect Integration
            </button>
        </div>
    </div>
)}


                            <div className=' flex flex-row gap-4 text-[#8A92A6] text-xs pt-[20px] pb-[20px] m-2'>
                                <div className="font-family">Privacy Policy</div>
                                <div className="font-family">Terms of Use</div>
                            </div>

                            {/* Dialog Box */}
                            {isModalOpen && (
                                <div id="static-modal" data-modal-backdrop="static" aria-hidden="true" className="fixed inset-0 z-50  flex justify-center items-center backdrop-brightness-50">
                                    <div className="relative p-4 w-[50%] h-[90%]  mt-[60px] mb-[50px] flex flex-col px-6 py-7 bg-white rounded-2xl shadow-2xl content" style={{ overflowY: 'auto', width: '50%' }}>
                                        {/* Modal Content */}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
