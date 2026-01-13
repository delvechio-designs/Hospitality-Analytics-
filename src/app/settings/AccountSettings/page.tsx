'use client'
import { useState } from "react";
import './AccountSettings.css';

export default function Page() {

    const [activeTab, setActiveTab] = useState('Primary Contact');
    const tabs: string[] = ['Primary Contact', 'Concepts'];

    const openTab = (tab: string) => {
        setActiveTab(tab);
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
                                            <h1 className="text-3xl font-bold font-family textThemeColor">Settings</h1>
                                        </div>
                                        <p className="text-sm text-[#2E746E] font-family">Noble33</p> {/* This needs to be a token for the account brand or name. */}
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
                                            <button className="flex items-center justify-center px-2 py-1 text-xs rounded font-family">
                                                <svg style={{ marginRight: '10px' }} className='mr-1' width="17" height="17" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M4.5 11H7.5C10 11 11 10 11 7.5V4.5C11 2 10 1 7.5 1H4.5C2 1 1 2 1 4.5V7.5C1 10 2 11 4.5 11Z" stroke="#737373" stroke-width="0.5" stroke-linecap="round" stroke-linejoin="round" />
                                                    <path d="M4.5 5.755L6 7.255L7.5 5.755" stroke="#737373" stroke-width="0.5" stroke-linecap="round" stroke-linejoin="round" />
                                                    <path d="M6 7.255V3.255" stroke="#737373" stroke-width="0.5" stroke-linecap="round" stroke-linejoin="round" />
                                                    <path d="M3 8.255C4.945 8.90501 7.055 8.90501 9 8.255" stroke="#737373" stroke-width="0.5" stroke-linecap="round" stroke-linejoin="round" />
                                                </svg>
                                                Export Users
                                            </button>
                                            <button className="bg-[#EDE9E7] text-[#2B3E50] px-2 py-1 text-xs rounded font-family">Import Users</button>
                                            <button className="bg-[#FFB2A4] text-[#2B3E50] p-2 text-xs rounded font-family">Create User</button>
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
                                            onClick={() => setActiveTab(tab)}
                                        >
                                            {tab}
                                        </button>
                                    ))}
                                </div>


                            </div>

                            {/* primary Contact */}
                            {activeTab === 'Primary Contact' && (
                                <div className="textThemeColor p-4 cardColor rounded-md shadow-2xl mt-4">
                                    <div>
                                        <div>
                                            <span className="accountSetting-form-heading textThemeColor">Primary Contact Information</span>
                                        </div>
                                        <div className="flex mt-2 gap-48">
                                            <div className="flex flex-col">
                                                <span className="textThemeColor py-2">Name</span>
                                                <span className="textThemeColor py-2">Title</span>
                                                <span className="textThemeColor py-2">Email</span>
                                                <span className="textThemeColor py-2">Phone Number</span>
                                            </div>
                                            <div className="flex flex-col mt-2">
                                                <span className="textThemeColor py-2">John Smith</span>
                                                <span className="textThemeColor py-2">Location Branch Manager</span>
                                                <span className="textThemeColor py-2">johnsmith@tocamadera.com</span>
                                                <span className="textThemeColor py-2">+1-202-555-0116</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <div>
                                            <span className="textThemeColor accountSetting-form-heading ">Group Information</span>
                                        </div>
                                        <div className="flex mt-2 gap-[136px]">
                                            <div className="flex flex-col">
                                                <span className="textThemeColor py-2">Group Name</span>
                                                <span className="textThemeColor py-2">Group Mailing Address</span>
                                                <span className="textThemeColor py-2">Country</span>
                                                <div className="flex gap-2">
                                                    <span className="textThemeColor py-2">Group TIN/EIN</span>
                                                </div>
                                            </div>
                                            <div className="flex flex-col mt-2">
                                                <span className="textThemeColor py-2">Noble 33</span>
                                                <span className="textThemeColor py-2">2540 Highland View Drive, Sacramento, CA 95821 </span>
                                                <span className="textThemeColor py-2">United States</span>
                                                <div className="flex items-center gap-1">
                                                    <span className="textThemeColor py-2">
                                                        {isNumberVisible ? fullNumber : maskedNumber}
                                                    </span>
                                                    <img
                                                        loading="lazy"
                                                        src={isNumberVisible
                                                            ? "C:\Users\AnEarAche\Dropbox\My PC (Pats-PC)\Desktop\GitHub Folders\jinni-admin-fe\src\assets\eye-closed.svg"
                                                            : "src\assets\eye-open.svg"}
                                                        className="w-full aspect-[1.08] max-w-[14px] stroke-[0.989px] stroke-zinc-400 cursor-pointer"
                                                        onClick={toggleNumberVisibility}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex justify-between mt-2">
                                        <div><span className="textThemeColor"><a href="#">Edit Notifications</a> </span></div>
                                        <div><button onClick={openModal} className="bg-[#2E746E] rounded-md p-[10px] text-white    font-family">Edit Contact</button></div>
                                    </div>
                                </div>
                            )}



                            <div className=' flex flex-row gap-4 text-[#8A92A6] text-xs pt-[60px] m-2'>
                                <div className="font-family">Privacy Policy</div>
                                <div className="font-family">Terms of Use</div>
                            </div>

                            {/* // Dailog Box */}

                            {isModalOpen && (
                                <div id="static-modal" data-modal-backdrop="static" aria-hidden="true" className="fixed inset-0 z-50  flex justify-center items-center backdrop-brightness-50">
                                    <div className="relative p-4 w-[50%] h-[90%]  mt-[60px] mb-[50px] flex flex-col px-6 py-7 bg-white rounded-2xl shadow-2xl content" style={{ overflowY: 'auto', width: '50%' }}>
                                        <div className="flex flex-col">
                                            <div className="flex gap-5 justify-between w-full max-md:flex-wrap max-md:max-w-full">
                                                <div className="flex gap-5">
                                                    <div className="flex justify-center items-center text-xs font-bold tracking-wide leading-5 text-center text-slate-700">
                                                        <div className="flex overflow-hidden relative flex-col px-3.5 pt-20 aspect-[0.99] w-[155px]">
                                                            <img
                                                                loading="lazy"
                                                                srcSet="https://cdn.builder.io/api/v1/image/assets/TEMP/2aa058f05d9dc2f3fe6643c9055d17f01e0422a13e878cea0da6f15b7447012a?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=100 100w, https://cdn.builder.io/api/v1/image/assets/TEMP/2aa058f05d9dc2f3fe6643c9055d17f01e0422a13e878cea0da6f15b7447012a?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=200 200w, https://cdn.builder.io/api/v1/image/assets/TEMP/2aa058f05d9dc2f3fe6643c9055d17f01e0422a13e878cea0da6f15b7447012a?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=400 400w, https://cdn.builder.io/api/v1/image/assets/TEMP/2aa058f05d9dc2f3fe6643c9055d17f01e0422a13e878cea0da6f15b7447012a?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=800 800w, https://cdn.builder.io/api/v1/image/assets/TEMP/2aa058f05d9dc2f3fe6643c9055d17f01e0422a13e878cea0da6f15b7447012a?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1200 1200w, https://cdn.builder.io/api/v1/image/assets/TEMP/2aa058f05d9dc2f3fe6643c9055d17f01e0422a13e878cea0da6f15b7447012a?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1600 1600w, https://cdn.builder.io/api/v1/image/assets/TEMP/2aa058f05d9dc2f3fe6643c9055d17f01e0422a13e878cea0da6f15b7447012a?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=2000 2000w, https://cdn.builder.io/api/v1/image/assets/TEMP/2aa058f05d9dc2f3fe6643c9055d17f01e0422a13e878cea0da6f15b7447012a?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                className="object-cover absolute inset-0 size-full"
                                                            />
                                                            <div className="relative justify-center items-start px-11 py-3 mt-12 bg-zinc-300 bg-opacity-80 max-md:px-5 max-md:mt-10 font-family">
                                                                Edit Image
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="flex flex-col py-0.5 my-auto">
                                                        <div className="text-lg font-bold tracking-wide leading-5 text-slate-700 font-family">
                                                            John Smith
                                                        </div>
                                                        <div className="mt-1.5 text-xs tracking-wide leading-4 text-zinc-400 font-family">
                                                            Location Manager for West Hollywood
                                                        </div>
                                                    </div>
                                                </div>
                                                <img onClick={closeModal}
                                                    loading="lazy"
                                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                    className="shrink-0 self-start mt-2.5 w-4 aspect-square"
                                                />
                                            </div>
                                            <hr />
                                            <div className="flex gap-1 self-start  text-xs tracking-wide leading-4 whitespace-nowrap max-md:ml-2.5">
                                                <div className="font-medium text-slate-700 font-family">Name</div>
                                                <div className="text-rose-600">*</div>
                                            </div>
                                            <div className="flex gap-3 w-100 self-center text-xs tracking-wide leading-4 whitespace-nowrap text-zinc-400 max-md:flex-wrap ">

                                                <input type="text" name="" id="" placeholder="Westwood" className="w-50 border-none outline-none  py-2 bg-white rounded-md border border-solid" />

                                                <input type="text" name="" id="" placeholder="Westwood" className="w-50 border-none outline-none  py-2 bg-white rounded-md border border-solid" />

                                            </div>
                                            <div className="flex gap-1 self-start mt-6 text-xs tracking-wide leading-4 whitespace-nowrap max-md:ml-2.5">
                                                <div className="font-medium text-slate-700 font-family">Title</div>
                                                <div className="text-rose-600">*</div>
                                            </div>
                                            <div className="flex justify-between gap-5 w-100 self-center py-2 pr-4 pb-1 pl-2 text-sm leading-5 bg-white rounded-md border border-solid border-zinc-200 text-neutral-500 max-md:flex-wrap max-md:max-w-full">
                                                <input type="text" name="" id="" placeholder="Location Branch Manager" className="w-100 border-none outline-none" />
                                                <img
                                                    loading="lazy"
                                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/0d3e444cd33070a6dec667c629dce72b5e65e66a92dfe5a066e8ae0d97d14af4?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                    className="shrink-0 self-start w-3 border border-solid aspect-[1.59] border-neutral-500 stroke-[1.271px] stroke-neutral-500"
                                                />
                                            </div>
                                            <div className="flex gap-3 w-100 self-center mt-6 text-xs tracking-wide leading-4 max-md:flex-wrap max-md:max-w-full">
                                                <div className="flex flex-col flex-1 grow shrink-0 basis-0 w-fit">
                                                    <div className="flex gap-1">
                                                        <div className="font-medium text-slate-700 font-family">Phone Number</div>
                                                        <div className="text-rose-600 font-family">*</div>
                                                    </div>
                                                    <input type="text" name="" id="" placeholder="Westwood" className="py-2  border-none outline-none whitespace-nowrap bg-white rounded-md border border-solid" />

                                                </div>
                                                <div className="flex flex-col flex-1 grow shrink-0 whitespace-nowrap basis-0 w-fit">
                                                    <div className="flex gap-1 self-start">
                                                        <div className="font-medium text-slate-700 font-family">Email</div>
                                                        <div className="text-rose-600 font-family">*</div>
                                                    </div>
                                                    <input type="text" name="" id="" placeholder="Westwood" className="py-2  border-none outline-none whitespace-nowrap bg-white rounded-md border border-solid" />

                                                </div>
                                            </div>
                                            <div className="flex gap-1 self-start mt-6 text-xs tracking-wide leading-4 whitespace-nowrap max-md:ml-2.5">
                                                <div className="font-medium text-slate-700 font-family">Address</div>
                                                <div className="text-rose-600 font-family">*</div>
                                            </div>
                                            <div className="flex justify-between gap-5 w-100 self-center py-2 pr-4 pb-1 pl-2 text-sm leading-5 bg-white rounded-md border border-solid border-zinc-200 text-neutral-500 max-md:flex-wrap max-md:max-w-full">
                                                <input type="text" name="" id="" placeholder="Location Branch Manager" className="w-100 border-none outline-none" />
                                            </div>

                                            <div className="flex gap-5 w-100 justify-between self-center mt-4 text-xs tracking-wide leading-4 whitespace-nowrap text-zinc-400 max-md:flex-wrap max-md:max-w-full">
                                                <div className="flex flex-col w-100 justify-center">
                                                    <div className="flex gap-5 justify-between py-2 pr-4 pl-2 bg-white rounded-md border border-solid border-zinc-200">
                                                        <div className="font-family">Venice</div>
                                                        <img
                                                            loading="lazy"
                                                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/0d3e444cd33070a6dec667c629dce72b5e65e66a92dfe5a066e8ae0d97d14af4?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                            className="shrink-0 self-start w-3 border border-solid aspect-[1.59] border-neutral-500 stroke-[1.271px] stroke-neutral-500"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="flex flex-col w-100 justify-center">
                                                    <div className="flex gap-5 justify-between items-start px-3 py-2 bg-white rounded-md border border-solid border-zinc-200">
                                                        <div className="font-family">CA</div>
                                                        <img
                                                            loading="lazy"
                                                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/0d3e444cd33070a6dec667c629dce72b5e65e66a92dfe5a066e8ae0d97d14af4?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                            className="shrink-0 w-3 border border-solid aspect-[1.59] border-neutral-500 stroke-[1.271px] stroke-neutral-500"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="flex flex-col w-100 justify-center">
                                                    <div className="flex gap-5 justify-between py-2 pr-4 pl-2 bg-white rounded-md border border-solid border-zinc-200">
                                                        <div className="font-family">90291</div>
                                                        <img
                                                            loading="lazy"
                                                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/4c1b8ddb28a1d635096633313d537dda7dae6f7fdb098e9dc525c5c8b4093b8d?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                            className="shrink-0 self-start w-3 border border-solid aspect-[1.59] border-neutral-500 stroke-[1.271px] stroke-neutral-500"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex gap-3 w-100 self-center mt-6 text-xs tracking-wide leading-4 whitespace-nowrap text-zinc-400 max-md:flex-wrap max-md:max-w-full">
                                                <div className="grow justify-center py-2 bg-white rounded-md border border-solid border-zinc-200 w-fit">
                                                    <input type="text" name="" id="" placeholder="Westwood" className="w-100 border-none outline-none" />
                                                </div>
                                                <div className="grow justify-center py-2 bg-white rounded-md border border-solid border-zinc-200 w-fit">
                                                    <input type="text" name="" id="" placeholder="Westwood" className="w-100 border-none outline-none" />
                                                </div>
                                            </div>
                                            <div className="flex gap-1 self-start mt-6  text-xs tracking-wide leading-4 whitespace-nowrap max-md:ml-2.5">
                                                <div className="font-medium text-slate-700 font-family">Group TIN/EIN</div>
                                                <div className="text-rose-600 font-family">*</div>
                                            </div>
                                            <div className="flex justify-between gap-5 w-100 self-center py-2 pr-4 pb-1 pl-2 text-sm leading-5 bg-white rounded-md border border-solid border-zinc-200 text-neutral-500 max-md:flex-wrap max-md:max-w-full">
                                                <input type="text" name="" id="" placeholder="Location Branch Manager" className="w-100 border-none outline-none" />
                                            </div>
                                            <div className="flex gap-1 self-start mt-6  text-xs tracking-wide leading-4 whitespace-nowrap max-md:ml-2.5">
                                                <div className="font-medium text-slate-700 font-family">Communication</div>
                                                <div className="text-rose-600 font-family">*</div>
                                            </div>
                                            <div className="flex gap-5 justify-between items-center mt-6 max-w-full text-xs tracking-wide leading-4 whitespace-nowrap text-zinc-400 w-[263px] max-md:ml-2.5">
                                                <div className="flex gap-2.5">
                                                    <input type="checkbox" name="" id="" className="shrink-0 h-3 rounded-md bg-stone-200 w-[21px]" />
                                                    <div className="my-auto font-family">Email</div>
                                                </div>
                                                <div className="flex gap-2 justify-end">
                                                    <input type="checkbox" name="" id="" className="shrink-0 h-3 rounded-md bg-stone-200 w-[21px]" />
                                                    <div className="my-auto font-family">Phone</div>
                                                </div>
                                                <div className="flex gap-2 justify-center">
                                                    <input type="checkbox" name="" id="" className="shrink-0 h-3 rounded-md bg-stone-200 w-[21px] custom-checkbox" />
                                                    <div className="my-auto font-family ">SMS</div>
                                                </div>
                                            </div>
                                            <div className="flex gap-5 justify-between self-end mt-5 text-xs leading-5 text-center text-slate-900 max-md:mt-10 max-md:mr-1.5">
                                                <div className="flex flex-col justify-center whitespace-nowrap">
                                                    <div className="justify-center px-9 py-2 rounded-md bg-stone-200 max-md:px-5 bg-[#EDE9E7] cursor-pointer font-family" onClick={closeModal}>
                                                        Cancel
                                                    </div>
                                                </div>
                                                <div className="flex flex-col justify-center">
                                                    <div className="justify-center px-4 py-2 bg-red-300 rounded-md font-family cursor-pointer">
                                                        Save Location
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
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
