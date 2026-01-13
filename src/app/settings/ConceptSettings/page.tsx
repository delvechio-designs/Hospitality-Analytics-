'use client'

import { useState } from "react";

interface Concept {
  name: string;
  brandInformation: string;
  primaryLanguage: string;
  links: {
    billing: string;
    voices: string;
    personalities: string;
  };
}

// Your original concepts array
const concepts: Concept[] = [
  {
    "name": "Toca Madera",
    "brandInformation": "Toca Madera is a modern Mexican steakhouse that  combines traditional Mexican cuisine with a contemporary twist. It emphasizes  high-quality, sustainable, organic ingredients and offers a diverse menu catering  to various dietary preferences, including vegan and gluten-free options. The dining  experience includes live music, fire performers, and a visually stunning  environment that creates an immersive and timeless atmosphere",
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
  },
  {
    "name": "1587 Prime",
    "brandInformation": "1587 Prime brings the vibrant flavors...",
    "primaryLanguage": "English",
    "links": {
      "billing": "Link to Billing System",
      "voices": "Link to Brand Voice Guidelines",
      "personalities": "Link to Key Personalities"
    }
  },
  {
    "name": "Test Alphabetical Restaurant Title",
    "brandInformation": "This is a test restaurant to show the alphabetizing in action",
    "primaryLanguage": "English",
    "links": {
      "billing": "Link to Billing System",
      "voices": "Link to Brand Voice Guidelines",
      "personalities": "Link to Key Personalities"
    }
  }
]

// Sort the concepts array alphabetically by the "name" property
const sortedConcepts = concepts.sort((a, b) => a.name.localeCompare(b.name));

export default function Page() {
  const [activeTab, setActiveTab] = useState<string>('Concepts');
  const tabs: string[] = ['Primary Contact', 'Concepts'];

  const openTab = (tab: string) => {
    setActiveTab(tab);
  };

  // Dialog
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const [expandedConcept, setExpandedConcept] = useState<number | null>(null);

  const handleDropdownClick = (index: number) => {
    if (expandedConcept === index) {
      setExpandedConcept(null); // Collapse if already expanded
    } else {
      setExpandedConcept(index); // Expand if not already expanded
    }
  };

  return (
    <>
      <div className="pt-10 pl-10 pr-10 w-100 bg-stone-50" style={{ backgroundColor: 'var(--hot-main-color)',borderTopRightRadius:'50px'}}>
        <div className="flex gap-5 max-md:flex-col max-md:gap-0">
          <div className="flex flex-col w-[100%] max-md:ml-0 max-md:w-full">
            <div className="px-9 pt-6 pl-6 pr-6 font-manrope" style={{ backgroundColor: 'var(--hot-main-color)',borderTopRightRadius:'50px'}}>
              {/* Header */}
              <div className=''>
                <div className="flex items-center ">
                  <div className="mr-2">
                    <div className="flex items-center gap-[10px]">
                      <h1 className="text-3xl font-bold font-family textThemeColor">Concept Settings</h1>
                    </div>
                    <p className="text-sm text-[#2E746E] font-family">View and manage your restaurant brands</p>
                  </div>
                </div>
              </div>

              <div className="text-xs text-[#3D475C] cardColor shadow rounded w-xl p-4 mt-4 flex flex-col">
                <div className='flex'>
                  <div className="relative rounded-full object:contain">
                    <img
                      loading="lazy"
                      srcSet="https://cdn.builder.io/api/v1/image/assets/TEMP/283d034a-ab2f-4e2c-be3c-8cc77cc71a13?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=100 100w, https://cdn.builder.io/api/v1/image/assets/TEMP/283d034a-ab2f-4e2c-be3c-8cc77cc71a13?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=200 200w"
                      className="w-full mr-5 mt-5 aspect-square fill-black max-w-[100px]"
                    />
                  </div>
                  <div className="ml-4 flex-grow flex flex-col justify-between w-3/4">
                    <div className="flex justify-end space-x-5">
                      <button className="bg-[#FFB2A4] text-[#2B3E50] p-2 text-xs rounded font-family">Add New Location</button>
                      <button className="flex items-center justify-center bg-[#F8F9FA] text-[#9499A1] p-2 text-xs rounded font-family"><span>...</span></button>
                    </div>

                    <div className="flex flex-col mt-2">
                      <div className='flex flex-row gap-2 items-center'>
                        <div className="font-bold text-[21px] font-family textThemeColor">Noble33</div>
                        <button className='bg-[#B5D7D1] text-[16px] px-3 py-1 text-[#2B3E50] rounded-full font-family'>Pro</button>
                      </div>
                      <div className='mb-4 mt-2 font-family'><span className="font-family text-[#9499A1]">(424 744-8692)</span></div>

                      <div className='flex flex-row gap-4 text-[#9499A1]'>
                        <div className='flex items-center'>
                          <svg className='mr-2' width="17" height="19" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M9.78481 5.57275C9.78481 8.81821 5.39247 11.6 5.39247 11.6C5.39247 11.6 1.00012 8.81821 1.00012 5.57275C1.00012 3.26822 2.96664 1.40002 5.39247 1.40002C7.81829 1.40002 9.78481 3.26822 9.78481 5.57275V5.57275Z" stroke="#3D475C" strokeWidth="1.27053" strokeLinecap="round" strokeLinejoin="round" />
                            <ellipse cx="5.39246" cy="5.57273" rx="1.46411" ry="1.39091" stroke="#3D475C" strokeWidth="1.27053" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <span className="font-family text-[#9499A1]">Las Vegas, Nevada</span>
                        </div>
                        <div className='flex items-center '>
                          <svg className='mr-2' width="17" height="17" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5.27661 7.01344C5.74442 7.60986 6.4608 7.98312 7.23982 8.03632C8.01884 8.08953 8.78368 7.81744 9.33584 7.29068L10.9509 5.75044C11.971 4.74319 11.9564 3.1421 10.9181 2.1519C9.87981 1.1617 8.20092 1.14779 7.14472 2.12063L6.21874 2.99856" stroke="#3D475C" strokeWidth="1.27053" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M7.43005 5.98661C6.96224 5.39018 6.24586 5.01693 5.46684 4.96372C4.68782 4.91051 3.92298 5.1826 3.37082 5.70936L1.75574 7.2496C0.735626 8.25686 0.750215 9.85794 1.78853 10.8481C2.82685 11.8383 4.50574 11.8523 5.56194 10.8794L6.48254 10.0015" stroke="#3D475C" strokeWidth="1.27053" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <span className="font-family text-[#9499A1]">noble33.com</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-5 pt-3 text-[#2B3E50] flex border-t  gap-[20px]">
                  {tabs.map((tab) => (
                    <button
                      key={tab}
                      className={`p-2 ${activeTab === tab ? 'border-b-2 border-[#2B3E50]' : 'text-[#9499A1]'}  font-family`}
                      style={{fontSize:'16px'}}
                      onClick={() => setActiveTab(tab)}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              <div className="my-9 flex gap-5 justify-between pl-3.5 bg-gray-100 rounded max-md:flex-wrap w-100">
                <div className="flex gap-1.5 my-auto text-xs text-slate-700 w-100">
                  <img
                    loading="lazy"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/20fb9969f01b88155a71df9793669c1a106fcf76c253e0e21f95d5d00e730d20?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                    className="shrink-0 aspect-[0.94] w-[17px]"
                  />
                  <div className="my-auto w-100">
                    <input type="text" name="" id="" placeholder="Search Locations..." className="w-100 bg-gray-100 border-none outline-none" />
                  </div>
                </div>
                <div className="flex gap-0">
                  <img
                    loading="lazy"
                    srcSet="https://cdn.builder.io/api/v1/image/assets/TEMP/7bd586aad7cfe9928da038fb50c6e804f8fa522bb7f47920753c697fe1e0bf93?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=100 100w, https://cdn.builder.io/api/v1/image/assets/TEMP/7bd586aad7cfe9928da038fb50c6e804f8fa522bb7f47920753c697fe1e0bf93?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=200 200w"
                    className="shrink-0 rounded-none border-l-0 border-solid aspect-square border-stone-300 w-[37px]"
                  />
                  <img
                    loading="lazy"
                    srcSet="https://cdn.builder.io/api/v1/image/assets/TEMP/4c86e0610f03f137bcbb0a3f7ee5f11cef7d1b1826fb5fb4be362b3e5c8ee774?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=100 100w, https://cdn.builder.io/api/v1/image/assets/TEMP/4c86e0610f03f137bcbb0a3f7ee5f11cef7d1b1826fb5fb4be362b3e5c8ee774?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=200 200w"
                    className="shrink-0 rounded-none border-l-0 border-solid aspect-square border-stone-300 w-[37px]"
                  />
                </div>
              </div>

              <div className="flex  w-100 flex-col p-6 text-xs font-bold cardColor rounded-md shadow-lg text-slate-700 max-md:px-5">
                <div className="textThemeColor mb-3 text-sm leading-4 max-md:max-w-full">Concepts</div>
                {sortedConcepts.map((concept, index) => (
                  <div key={index} className="w-100 p-3 flex gap-5 mt-3 text-sm font-bold leading-5 text-slate-700 max-md:flex-wrap border-b">
                    <div className="flex flex-col w-100">
                      <div className="flex w-100  justify-between gap-3">
                        <span className="textThemeColor">{concept.name}</span>
                        <div className="flex gap-3">
                          {expandedConcept === index ? (
                            <>
                              <img
                                loading="lazy"
                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/5b6e421ff31d1caab213897a596a6241d8f989490db7743d67d828a148aa9a0a?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                className="shrink-0 aspect-square w-[13px]"
                              />
                              <img
                                loading="lazy"
                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/46b997be736a9e74c24872547e1b81092cf8fc788fd05595335e235f3267c860?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                className="shrink-0 aspect-square w-[13px]"
                              />
                              <img
                                loading="lazy"
                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                className="shrink-0 w-3 aspect-[0.93]"
                                alt="DropUp"
                                onClick={() => handleDropdownClick(index)}
                              />
                            </>
                          ) : (
                            <img
                              loading="lazy"
                              src="https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                              className="shrink-0 my-auto aspect-square w-[13px]"
                              alt="Dropdown"
                              onClick={() => handleDropdownClick(index)}
                            />
                          )}
                        </div>
                      </div>
                      <div>
                        {/* DropDown data */}
                        {expandedConcept === index && (
                          <div className="mt-4 w-full text-xs font-bold leading-4 text-slate-700 max-md:max-w-full">
                            <div className="textThemeColor">Brand Information</div>
                            <div className="text-[#737373] font-thin mt-2.5 w-full text-xs leading-4 text-neutral-500 max-md:max-w-full">
                              {concept.brandInformation}
                            </div>
                            <div className="flex gap-2.5 mt-3.5 text-xs leading-4 max-md:flex-wrap">
                              <div className="font-bold textThemeColor">Primary Language :</div>
                              <div className="text-[#737373] font-thin max-md:max-w-full">{concept.primaryLanguage}</div>
                            </div>
                            <div className="flex gap-5 pr-20 mt-6 max-md:flex-wrap max-md:pr-5">
                              <div className="flex gap-3.5 my-auto text-xs font-bold leading-4 text-sky-400">
                                <div className="flex gap-1 pr-1.5 whitespace-nowrap">
                                  <div className="text-[#39ACFF]">Billing</div>
                                  <img
                                    loading="lazy"
                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/91d2f3225e3b6e53cd1cb39bc96e5eda100bad92901366329e63e30558a6bd69?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                    className="shrink-0 fill-sky-400 stroke-[1.038px] stroke-sky-400 w-[9px]"
                                  />
                                </div>
                                <div className="flex gap-1 px-px">
                                  <div className="text-[#39ACFF]">Voice & Personality</div>
                                  <img
                                    loading="lazy"
                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/91d2f3225e3b6e53cd1cb39bc96e5eda100bad92901366329e63e30558a6bd69?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                    className="shrink-0 fill-sky-400 stroke-[1.038px] stroke-sky-400 w-[9px]"
                                  />
                                </div>
                              </div>
                              <div className="flex gap-5 justify-between text-xs tracking-wide leading-4 text-center whitespace-nowrap text-slate-700">
                                <div className="flex flex-col justify-center">
                                  <div className="justify-center px-4 py-2 rounded-lg bg-[#AACAC4]">
                                    <span>Restaurant</span>
                                  </div>
                                </div>
                                <div className="flex flex-col justify-center">
                                  <div className="justify-center px-4 py-2 bg-[#71D1DE] rounded-lg">
                                    <span>Steakhouse</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex mt-5 gap-5 text-xs text-gray-400">
              <div>Privacy Policy</div>
              <div>Terms of Use</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
