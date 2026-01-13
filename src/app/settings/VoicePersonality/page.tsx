'use client'

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import timer from '../../../assets/timer.svg'

export default function Page() {

    const dropdownRef = useRef<HTMLDivElement>(null);

    // Dropdown
    const [selectedValue, setSelectedValue] = useState('Tocaya');
    const [isOpen, setIsOpen] = useState(false);

    const toggleDropdown = () => {
        setIsOpen(!isOpen);
    };

    const handleOptionClick = (value: any) => {
        setSelectedValue(value);
        setIsOpen(false);
    };

    useEffect(() => {
        const handleClickOutside = (event: any) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    })


    return (
        <>
            <div className="pr-10 w-100 bg-stone-50 max-md:pr-5" style={{ backgroundColor: 'var(--hot-main-color)', borderTopRightRadius: '50px' }}>
                <div className="flex gap-5 max-md:flex-col max-md:gap-0">
                    <div className="flex flex-col ml-5 w-[100%] max-md:ml-0 max-md:w-full">
                        <div className="flex flex-col items-start mt-10 max-md:mt-10 max-md:max-w-full">
                            <div className="textThemeColor text-3xl font-semibold tracking-wide max-md:max-w-full">
                                Voice & Personality Customization
                            </div>
                            <div className="mt-2 text-sm font-medium tracking-normal text-teal-700 max-md:max-w-full">
                                Customize your brands voice and personality
                            </div>
                            {/* Profile section */}

                            <div className=" px-6 py-9 mt-8 w-full cardColor rounded-md shadow-2xl max-md:flex-wrap max-md:px-5 max-md:max-w-full">
                                <div className="flex gap-5 justify-between self-stretch">
                                    <div className="max-md:max-w-full">
                                        <div className="flex gap-4 max-md:flex-col max-md:gap-0">
                                            <div className="flex flex-col w-[37%] max-md:ml-0 max-md:w-full">
                                                <img
                                                    loading="lazy"
                                                    srcSet="https://cdn.builder.io/api/v1/image/assets/TEMP/ff394c224b89fc40ff0f2bdf0455f914b3b032f12d1fa7059deee4f445380610?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=100 100w, https://cdn.builder.io/api/v1/image/assets/TEMP/ff394c224b89fc40ff0f2bdf0455f914b3b032f12d1fa7059deee4f445380610?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=200 200w, https://cdn.builder.io/api/v1/image/assets/TEMP/ff394c224b89fc40ff0f2bdf0455f914b3b032f12d1fa7059deee4f445380610?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=400 400w, https://cdn.builder.io/api/v1/image/assets/TEMP/ff394c224b89fc40ff0f2bdf0455f914b3b032f12d1fa7059deee4f445380610?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=800 800w, https://cdn.builder.io/api/v1/image/assets/TEMP/ff394c224b89fc40ff0f2bdf0455f914b3b032f12d1fa7059deee4f445380610?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1200 1200w, https://cdn.builder.io/api/v1/image/assets/TEMP/ff394c224b89fc40ff0f2bdf0455f914b3b032f12d1fa7059deee4f445380610?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1600 1600w, https://cdn.builder.io/api/v1/image/assets/TEMP/ff394c224b89fc40ff0f2bdf0455f914b3b032f12d1fa7059deee4f445380610?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=2000 2000w, https://cdn.builder.io/api/v1/image/assets/TEMP/ff394c224b89fc40ff0f2bdf0455f914b3b032f12d1fa7059deee4f445380610?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                    className="grow shrink-0 max-w-full aspect-[0.99] w-[170px] max-md:mt-6"
                                                />
                                            </div>
                                            <div className="flex flex-col ml-5 w-[70%] max-md:ml-0 max-md:w-full">
                                                <div className="flex flex-col grow py-0.5 mt-20 text-zinc-400 max-md:mt-10">
                                                    <div className="flex gap-2 px-0.5 text-lg font-bold tracking-wide leading-5">
                                                        <div className="textThemeColor">1587 Prime</div>
                                                        <img
                                                            loading="lazy"
                                                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/05662bb7f3e4ce35f07a6459d955b0cd157cbfa1e6e1b7413d6a0ba8cffdf41a?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                            className="shrink-0 self-start w-4 aspect-square"
                                                        />
                                                    </div>
                                                    <div className="flex gap-5 mt-2 w-full text-xs tracking-wide leading-4 items-center">
                                                        <div className="flex gap-1.5 py-1">
                                                            <img
                                                                loading="lazy"
                                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/e8b1cb37e5d24f0dd6aebc77ddf1942bf795cd9c2839a3433c49632b1970a0ef?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                className="shrink-0 self-start aspect-square w-[11px] mt-[2px]"
                                                            />
                                                            <div className="flex-auto text-[#9499A1]">1587prime.com</div>
                                                        </div>
                                                        <div className="flex gap-2.5 py-0.5 whitespace-nowrap">
                                                            <img
                                                                loading="lazy"
                                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/5ba0b611ebad57257f777d01a9590265ae1158211a4093e1baae05d290ab1a37?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                                className="shrink-0 self-start w-2 aspect-[0.72] mt-[2px]"
                                                            />
                                                            <div className="text-[#9499A1]">Locations</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col self-start text-xs font-medium leading-3 text-right text-slate-700">
                                        <div className="flex gap-5 justify-between self-end text-xs font-light leading-3 whitespace-nowrap" ref={dropdownRef}>
                                            <div className="flex gap-2 my-auto" onClick={toggleDropdown}>
                                                <div className="textThemeColor">{selectedValue}</div>
                                                <img
                                                    loading="lazy"
                                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/818be7f173f88348a1582162c2bd3502432d5dc948ac14504e501eb7e9ee57d5?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                    className="shrink-0 self-start w-3 aspect-square"
                                                />
                                            </div>
                                            {isOpen && (
                                                <div className="w-[100px] textThemeColor absolute mt-2  bg-[#F9FAFA]  " style={{ top: '260px', right: '145px',textWrap:'wrap'}}>
                                                    {['1587 Prime', 'Casa Madera', 'Meduza Mediterrania', 'Sparrow Italia', 'Toca Madera'].map((item) => (
                                                        <div
                                                            key={item}
                                                            className="pl-2 pr-2 pt-2 pb-2 cursor-pointer hover:bg-[#E1E4E8]"
                                                            onClick={() => handleOptionClick(item)}
                                                        >
                                                            {item}
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                            <div className="flex gap-3.5 text-xs leading-5 text-center text-slate-700">
                                                <img
                                                    loading="lazy"
                                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/149ca4818c4e5365a2c67e6c1570a9c680a04cca1ffd2c19b1b135c11f0ba79c?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                    className="shrink-0 aspect-[1.03] w-[33px]"
                                                />
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>




                            {/* main */}
                            <div className="flex gap-4 w-full textThemeColor">

                                {/* Selected  voice */}
                                <div className="w-3/5">
                                    <div className="flex flex-col px-6 py-4 mt-4 cardColor rounded-md shadow-2xl max-md:px-5  w-100">
                                        <div className="text-sm font-bold tracking-wide leading-4 text-slate-700 max-md:max-w-full">
                                            <span style={{ fontSize: '13px', fontWeight: '700' }}>Selected Voices &gt; 1587 Prime</span>
                                        </div>

                                        <div className="flex w-full mt-4 ">
                                            <div className="flex flex-col py-3 pr-2.5 pl-7  w-full rounded-lg bg-stone-50 bg-[#F9F9F9]">
                                                <div className="flex gap-3 items-center mt-4">
                                                    <div className="my-auto text-sm font-bold text-slate-700">
                                                        <span style={{ fontSize: '14px', fontWeight: '700' }}>Mina</span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <div className="pt-[4px]">
                                                            <img
                                                                loading="lazy"
                                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/937cc69cbef63a1e0738bfc99c8f214a48dca1f8a76e7471e0ea8c3bcd34deb0?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
                                                                className="shrink-0 self-start w-3 aspect-square"
                                                            />
                                                        </div>
                                                        <div className="pt-[4px]" style={{ fontSize: '12px', fontWeight: '400' }}>
                                                            <span className="text-[#737373] ">Voice Selected</span>
                                                        </div>
                                                    </div>
                                                    <div className="flex gap-3.5 pr-4 text-xs tracking-wide leading-4 text-center text-slate-700 text-opacity-50">
                                                        <div className="px-3 py-2 bg-[#CA2430] rounded-lg">
                                                            <span className="text-[#EDE9E7]" style={{ fontSize: '12px', fontWeight: '400' }}>1587 Prime</span>
                                                        </div>
                                                        <div className="px-3 py-2 rounded-lg bg-[#BFB4A3] bg-opacity-50">
                                                            <span className="text-[#747979]" style={{ fontSize: '12px', fontWeight: '400' }}>Toca Madera</span>
                                                        </div>
                                                        <div className="px-3 py-2 rounded-lg bg-[#BFB4A3] bg-opacity-50">
                                                            <span className="text-[#747979]" style={{ fontSize: '12px', fontWeight: '400' }}>Casa Madera</span>
                                                        </div>
                                                    </div>

                                                </div>
                                                <div className="mt-4 text-[#201F1F]">
                                                    <span style={{ fontSize: '15px', fontWeight: '400' }}>Young Female with British accent</span>
                                                </div>
                                                <div className="mt-3 text-[#737373] ">
                                                    <span style={{ fontSize: '15px', fontWeight: '400' }}>Young British woman with a cute voice. Great for Podcast and conversations.</span>
                                                </div>
                                                <div className="flex justify-center w-100 mt-16">
                                                    <img
                                                        loading="lazy"
                                                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/2b4a2b5fd1901a839fbb748dde1add7cd2b8270da62c51f307ef72dce4c9fe5c?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
                                                        className="w-full aspect-[2.5] max-w-[167px]"
                                                    />
                                                </div>
                                                <div className="flex justify-center w-100 mt-10">
                                                    <div className="flex gap-1 px-2.5 py-1 text-xs rounded-md bg-[#E4E4E4]">
                                                        <img
                                                            loading="lazy"
                                                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/def2f271dd783208073bf3f799b0ef3c2cc4afac43a6b328fbe5239f05edc915?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                            className="shrink-0 aspect-square w-[13px]"
                                                        />
                                                        <div className="justify-center self-start py-0.5">
                                                            Play Sample
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex justify-between mt-6">
                                                    <div className="flex gap-3 items-center">
                                                        <div className="flex gap-2 items-center">
                                                            <img
                                                                loading="lazy"
                                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/d1486fd4a41e2e9bdcb67f03465c65ab06b50995b466d8e7f4aff0d367367c18?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
                                                                className="w-full aspect-square max-w-[13px]"
                                                            />
                                                            <span className="text-[#737373] font-normal" style={{ fontSize: '10px', fontWeight: '400' }}>864</span>
                                                        </div>
                                                        <div className="flex gap-2 items-center">
                                                            <Image src={timer} alt="" />
                                                            <span className="text-[#737373]" style={{ fontSize: '10px', fontWeight: '400' }}>7.9M</span>
                                                        </div>
                                                    </div>
                                                    <div className="flex flex-col justify-center px-3 py-2 text-xs leading-3 text-center rounded-md bg-[#B5D7D1] text-stone-900 items-center">
                                                        <div className="px-1 py-0.5">Assign Voice</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Assign voiced */}
                                <div className="w-2/5">
                                    <div className="flex flex-col px-6 py-4 mt-6 cardColor rounded-md shadow-lg">
                                        <div className="text-sm font-bold leading-4 text-slate-700">
                                            Assign a Voice
                                        </div>

                                        <div className="contentHost h-[450px]" style={{overflowY :'auto'}}>
                                            <div className="w-full flex flex-col items-center pt-6 pb-2.5 mt-4 rounded-lg bg-[#F9F9F9] pl-10 pr-10">
                                                <div className="flex flex-col justify-center items-start">
                                                    <div className="flex gap-3 pr-11 text-xs leading-4 whitespace-nowrap text-slate-700 items-center">
                                                        <span className="text-[#2B3E50]" style={{ fontSize: '18px', fontWeight: '700' }}>Bill</span>
                                                    </div>
                                                    <div className="mt-4 text-sm leading-5 text-[#201F1F]">
                                                        <span style={{ fontSize: '15px', fontWeight: '400' }}>Young Male with American accent</span>
                                                    </div>
                                                    <div className="mt-3 text-sm leading-5 text-[#737373]">
                                                        <span style={{ fontSize: '13px', fontWeight: '400' }}>A young American Male voice. Great for the... </span>
                                                    </div>
                                                    <div className="flex justify-center rounded-3xl bg-[#86714E] h-[25px] w-[105px] mt-4 items-center">
                                                        <span className="text-white" style={{ fontSize: '10px', fontWeight: '400' }}>Toca Madera</span>
                                                    </div>
                                                    <div className="flex mt-4 gap-5">
                                                        <div className="flex gap-1 px-3 text-xs leading-3 rounded-md bg-[#E4E4E4] text-stone-900 items-center">
                                                            <img
                                                                loading="lazy"
                                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/f09f81b41d8dcbcfba1f9d64f8c44eae94b10a96ab448a2192507389d7eed3b3?apiKey=ded84b436c6b4100b72c3ab41f926a6e&&apiKey=ded84b436c6b4100b72c3ab41f926a6e"
                                                                className="shrink-0 aspect-[0.93] w-[15px]"
                                                            />
                                                            <span>Play Sample</span>
                                                        </div>
                                                        <div className="flex flex-col px-3 py-2 text-xs leading-3 text-center rounded-md bg-[#B5D7D1] text-stone-900 items-center">
                                                            <div className="px-1 py-0.5">Assign to Location</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="w-full flex flex-col  items-center pt-6 pb-2.5 mt-4 rounded-lg bg-[#F9F9F9] pl-10 pr-10">
                                                <div className="flex flex-col justify-center items-start">
                                                    <div className="flex gap-3 pr-11 text-xs leading-4 whitespace-nowrap text-slate-700 items-center">
                                                        <span className="text-[#2B3E50]" style={{ fontSize: '18px', fontWeight: '700' }}>Nick</span>
                                                        <span className="text-[#737373]" style={{ fontSize: '10px', fontWeight: '400' }}>Voice not Selected</span>
                                                    </div>
                                                    <div className="mt-4 text-sm leading-5 text-[#201F1F]">
                                                        <span style={{ fontSize: '15px', fontWeight: '400' }}>Young Male</span>
                                                    </div>
                                                    <div className="mt-3 text-sm leading-5 text-[#737373]">
                                                        <span style={{ fontSize: '13px', fontWeight: '400' }}>A young American Male voice. Great for restaurants who want to have a confident voice for customers.</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>

                            {/* privacy Policy */}
                            <div className="flex mt-5 gap-5 text-xs text-gray-400">
                                <div>Privacy Policy</div>
                                <div>Terms of Use</div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </>
    );
}
