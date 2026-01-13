'use client'

import { useState } from "react";

export default function Page() {
  const [expandedUser1, setExpandedUser1] = useState<boolean>(false);
  const [expandedUser2, setExpandedUser2] = useState<boolean>(false);
  const [expandedUser3, setExpandedUser3] = useState<boolean>(false);
  const [expandedUser4, setExpandedUser4] = useState<boolean>(false);
  const [expandedUser5, setExpandedUser5] = useState<boolean>(false);

  const [activeUserTab1, setActiveUserTab1] = useState<string>('About');
  const [activeUserTab2, setActiveUserTab2] = useState<string>('About');
  const [activeUserTab3, setActiveUserTab3] = useState<string>('About');
  const [activeUserTab4, setActiveUserTab4] = useState<string>('About');
  const [activeUserTab5, setActiveUserTab5] = useState<string>('About');

  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState<boolean>(false);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: '',
    phoneNumber: '',
    location: '',
    hours: Array(7).fill({ open: '', close: '' }) // Initialize with empty open and close times for 7 days
  });

  const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const hoursData = [
    { day: 'Sunday', open: '9.00AM', close: '5.00PM' },
    { day: 'Monday', open: '9.00AM', close: '5.00PM' },
    { day: 'Tuesday', open: '9.00AM', close: '5.00PM' },
    { day: 'Wednesday', open: '9.00AM', close: '5.00PM' },
    { day: 'Thursday', open: '9.00AM', close: '5.00PM' },
    { day: 'Friday', open: '9.00AM', close: '5.00PM' },
    { day: 'Saturday', open: '9.00AM', close: '5.00PM' },
  ];

  const toggleModal = (user: number) => {
    switch(user) {
      case 1:
        setExpandedUser1(!expandedUser1);
        break;
      case 2:
        setExpandedUser2(!expandedUser2);
        break;
      case 3:
        setExpandedUser3(!expandedUser3);
        break;
      case 4:
        setExpandedUser4(!expandedUser4);
        break;
      case 5:
        setExpandedUser5(!expandedUser5);
        break;
      default:
        break;
    }
  };

  const handleUserTabClick = (user: number, tab: string) => {
    switch(user) {
      case 1:
        setActiveUserTab1(tab);
        break;
      case 2:
        setActiveUserTab2(tab);
        break;
      case 3:
        setActiveUserTab3(tab);
        break;
      case 4:
        setActiveUserTab4(tab);
        break;
      case 5:
        setActiveUserTab5(tab);
        break;
      default:
        break;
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
      role: '',
      phoneNumber: '',
      location: '',
      hours: Array(7).fill({ open: '', close: '' })
    });
  };

  const handleSaveNewUser = () => {
    console.log(newUser);
    handleCloseAddUserModal();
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
                      <h1 className="text-3xl font-bold font-family textThemeColor">User Management</h1>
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
                      srcSet="https://cdn.builder.io/api/v1/image/assets/TEMP/283d034a-ab2f-4e2c-be3c-8cc77cc71a13?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=100 100w, https://cdn.builder.io/api/v1/image/assets/TEMP/283d034a-ab2f-4e2c-be3c-8cc77cc71a13?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=200 200w"
                      className="w-full aspect-square mt-5 mr-5 fill-black max-w-[100px]"
                    />
                  </div>
                  <div className="ml-4 flex-grow flex flex-col justify-between w-3/4">
                    <div className="flex justify-end space-x-5">
                      <button className="bg-[#FFB2A4] text-[#2B3E50] p-2 text-xs rounded font-family" onClick={() => setIsAddUserModalOpen(true)}>Add User</button>
                      <button className="flex items-center justify-center bg-[#F8F9FA] text-[#9499A1] p-2 text-xs rounded font-family"><span>...</span></button>
                    </div>

                    <div className="flex flex-col mt-2">
                      <div className='flex flex-row gap-2 items-center'>
                        <div className="font-bold text-[21px] font-family textThemeColor">Noble33</div>
                        <button className='bg-[#B5D7D1] text-[16px] px-3 py-1 text-[#2B3E50] rounded-full font-family'>Pro</button>
                      </div>
                      <div className='mb-4 mt-2 font-family'><span className="font-family text-[#9499A1]">User Management for West Hollywood</span></div>
                      <div className='flex flex-row gap-4 text-[#9499A1]'>
                        <div className='flex items-center'>
                          <svg className='mr-2' width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M9.78481 5.57275C9.78481 8.81821 5.39247 11.6 5.39247 11.6C5.39247 11.6C5.39247 11.6C1.00012 8.81821 1.00012 5.57275C1.00012 3.26822 2.96664 1.40002 5.39247 1.40002C7.81829 1.40002 9.78481 3.26822 9.78481 5.57275V5.57275Z" stroke="#3D475C" strokeWidth="1.27053" strokeLinecap="round" strokeLinejoin="round" />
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
                  <button
                    className={`p-2 border-b-2 border-[#2B3E50]  font-family`}
                    style={{ fontSize: '16px' }}
                  >
                    User Management
                  </button>
                </div>
              </div>

              <div className="text-xs text-[#3D475C] cardColor shadow rounded w-xl p-4 mt-4 flex flex-col">
                <div className="p-4 pb-5">
                  <h2 className="self-start mt-2 text-base font-medium tracking-wide leading-none text-[#2b3e50]">
                    User Details
                  </h2>

                  {/* User 1 */}
                  <div className="flex flex-col px-4 mt-4 w-full max-md:pr-5 max-md:max-w-full">
                    <div className="flex flex-wrap gap-5 justify-between mt-8 w-full whitespace-nowrap max-md:max-w-full text-[#2b3e50]">
                      <div className="flex gap-4 items-center">
                        <div className="self-stretch my-auto text-base font-medium tracking-wide leading-none text-[#2b3e50]">
                          <p>John Smith</p>
                          <p className="text-xs">COO - Super Admin</p>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        {expandedUser1 ? (
                          <>
                            <img
                              loading="lazy"
                              src="https://cdn.builder.io/api/v1/image/assets/TEMP/5b6e421ff31d1caab213897a596a6241d8f989490db7743d67d828a148aa9a0a?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                              className="shrink-0 aspect-square w-[17px] cursor-pointer"
                              onClick={() => console.log('Edit User')}
                            />
                            <img
                              loading="lazy"
                              src="https://cdn.builder.io/api/v1/image/assets/TEMP/46b997be736a9e74c24872547e1b81092cf8fc788fd05595335e235f3267c860?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                              className="shrink-0 aspect-square w-[17px] cursor-pointer"
                              onClick={() => console.log('Delete User')}
                            />
                            <img
                              loading="lazy"
                              src="https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                              className="shrink-0 w-3 aspect-[0.93] cursor-pointer w-[17px]"
                              alt="DropUp"
                              onClick={() => toggleModal(1)}
                            />
                          </>
                        ) : (
                          <img
                            loading="lazy"
                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                            className="shrink-0 my-auto aspect-square w-[17px] cursor-pointer"
                            alt="Dropdown"
                            onClick={() => toggleModal(1)}
                          />
                        )}
                      </div>
                    </div>
                    {expandedUser1 && (
                      <div className="flex flex-col gap-5 justify-between w-full max-md:max-w-full mt-4">
                        <div className="flex flex-col max-md:max-w-full">
                          {/* Tabs for About and Hours */}
                          <nav className="flex gap-4 border-b pb-3">
                            <button
                              className={`p-2 text-sm font-medium ${activeUserTab1 === 'About' ? 'border-b-2 border-[#2b3e50] text-[#2b3e50]' : 'text-[#9499A1]'}`}
                              onClick={() => handleUserTabClick(1, 'About')}
                            >
                              About
                            </button>
                            <button
                              className={`p-2 text-sm font-medium ${activeUserTab1 === 'Hours' ? 'border-b-2 border-[#2b3e50] text-[#2b3e50]' : 'text-[#9499A1]'}`}
                              onClick={() => handleUserTabClick(1, 'Hours')}
                            >
                              Hours
                            </button>
                          </nav>

                          {/* Content for each tab */}
                          <div className="pt-4">
                            {activeUserTab1 === 'About' && (
                              <div className="text-xs text-[#2B3E50]">
                                {/* User information details */}
                                <p><b>Email Address:</b> john.smith@noble33.com</p>
                                <p><b>Phone Number:</b> +01234567890</p>
                                <p><b>Role:</b> COO - Super Admin</p>
                                <p><b>Location:</b> Toca Madera</p>
                              </div>
                            )}
                            {activeUserTab1 === 'Hours' && (
                              <div className="mt-10 ml-6">
                                <div className="grid grid-cols-4 w-[60%]">
                                  {daysOfWeek.map((day, index) => (
                                    <div key={index} className={`flex flex-col ${index >= 4 ? 'col-span-1 mt-8' : ''}`}>
                                      <span className="text-[#000000]" style={{ fontSize: '10.173px', fontWeight: '700' }}>{day}</span>
                                      <div className="flex gap-4">
                                        <div className="flex flex-col">
                                          <span className="text-[#737373]" style={{ fontSize: '7.588px', fontWeight: '700' }}>Open</span>
                                          <span className="text-[#000000]" style={{ fontSize: '9.157px', fontWeight: '500' }}>{hoursData[index]?.open}</span>
                                        </div>
                                        <div className="flex flex-col">
                                          <span className="text-[#737373]" style={{ fontSize: '7.588px', fontWeight: '700' }}>Close</span>
                                          <span className="text-[#000000]" style={{ fontSize: '9.157px', fontWeight: '500' }}>{hoursData[index]?.close}</span>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <hr className="border-t-2 border-[#DBDADA] my-4" />

                  {/* User 2 */}
                  <div className="flex flex-col px-4 mt-4 w-full max-md:pr-5 max-md:max-w-full">
                    <div className="flex flex-wrap gap-5 justify-between mt-8 w-full whitespace-nowrap max-md:max-w-full text-[#2b3e50]">
                      <div className="flex gap-4 items-center">
                        <div className="self-stretch my-auto text-base font-medium tracking-wide leading-none text-[#2b3e50]">
                          <p>Jane Smith</p>
                          <p className="text-xs">Events Director - Manager</p>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        {expandedUser2 ? (
                          <>
                            <img
                              loading="lazy"
                              src="https://cdn.builder.io/api/v1/image/assets/TEMP/5b6e421ff31d1caab213897a596a6241d8f989490db7743d67d828a148aa9a0a?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                              className="shrink-0 aspect-square w-[17px] cursor-pointer"
                              onClick={() => console.log('Edit User')}
                            />
                            <img
                              loading="lazy"
                              src="https://cdn.builder.io/api/v1/image/assets/TEMP/46b997be736a9e74c24872547e1b81092cf8fc788fd05595335e235f3267c860?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                              className="shrink-0 aspect-square w-[17px] cursor-pointer"
                              onClick={() => console.log('Delete User')}
                            />
                            <img
                              loading="lazy"
                              src="https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                              className="shrink-0 w-3 aspect-[0.93] w-[17px] cursor-pointer"
                              alt="DropUp"
                              onClick={() => toggleModal(2)}
                            />
                          </>
                        ) : (
                          <img
                            loading="lazy"
                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                            className="shrink-0 my-auto aspect-square w-[17px] cursor-pointer"
                            alt="Dropdown"
                            onClick={() => toggleModal(2)}
                          />
                        )}
                      </div>
                    </div>
                    {expandedUser2 && (
                      <div className="flex flex-col gap-5 justify-between w-full max-md:max-w-full mt-4">
                        <div className="flex flex-col max-md:max-w-full">
                          {/* Tabs for About and Hours */}
                          <nav className="flex gap-4 border-b pb-3">
                            <button
                              className={`p-2 text-sm font-medium ${activeUserTab2 === 'About' ? 'border-b-2 border-[#2b3e50] text-[#2b3e50]' : 'text-[#9499A1]'}`}
                              onClick={() => handleUserTabClick(2, 'About')}
                            >
                              About
                            </button>
                            <button
                              className={`p-2 text-sm font-medium ${activeUserTab2 === 'Hours' ? 'border-b-2 border-[#2b3e50] text-[#2b3e50]' : 'text-[#9499A1]'}`}
                              onClick={() => handleUserTabClick(2, 'Hours')}
                            >
                              Hours
                            </button>
                          </nav>

                          {/* Content for each tab */}
                          <div className="pt-4">
                            {activeUserTab2 === 'About' && (
                              <div className="text-xs text-[#2B3E50]">
                                {/* User information details */}
                                <p><b>Email Address:</b> jane.smith@tocamadera.com</p>
                                <p><b>Phone Number:</b> +01234567890</p>
                                <p><b>Role:</b> Events Director - Manager</p>
                                <p><b>Location:</b> Toca Madera</p>
                              </div>
                            )}
                            {activeUserTab2 === 'Hours' && (
                              <div className="mt-10 ml-6">
                                <div className="grid grid-cols-4 w-[60%]">
                                  {daysOfWeek.map((day, index) => (
                                    <div key={index} className={`flex flex-col ${index >= 4 ? 'col-span-1 mt-8' : ''}`}>
                                      <span className="text-[#000000]" style={{ fontSize: '10.173px', fontWeight: '700' }}>{day}</span>
                                      <div className="flex gap-4">
                                        <div className="flex flex-col">
                                          <span className="text-[#737373]" style={{ fontSize: '7.588px', fontWeight: '700' }}>Open</span>
                                          <span className="text-[#000000]" style={{ fontSize: '9.157px', fontWeight: '500' }}>{hoursData[index]?.open}</span>
                                        </div>
                                        <div className="flex flex-col">
                                          <span className="text-[#737373]" style={{ fontSize: '7.588px', fontWeight: '700' }}>Close</span>
                                          <span className="text-[#000000]" style={{ fontSize: '9.157px', fontWeight: '500' }}>{hoursData[index]?.close}</span>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <hr className="border-t-2 border-[#DBDADA] my-4" />

                  {/* User 3 */}
                  <div className="flex flex-col px-4 mt-4 w-full max-md:pr-5 max-md:max-w-full">
                    <div className="flex flex-wrap gap-5 justify-between mt-8 w-full whitespace-nowrap max-md:max-w-full text-[#2b3e50]">
                      <div className="flex gap-4 items-center">
                        <div className="self-stretch my-auto text-base font-medium tracking-wide leading-none text-[#2b3e50]">
                          <p>Ryan Young</p>
                          <p className="text-xs">Host - User</p>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        {expandedUser3 ? (
                          <>
                            <img
                              loading="lazy"
                              src="https://cdn.builder.io/api/v1/image/assets/TEMP/5b6e421ff31d1caab213897a596a6241d8f989490db7743d67d828a148aa9a0a?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                              className="shrink-0 aspect-square w-[17px] cursor-pointer"
                              onClick={() => console.log('Edit User')}
                            />
                            <img
                              loading="lazy"
                              src="https://cdn.builder.io/api/v1/image/assets/TEMP/46b997be736a9e74c24872547e1b81092cf8fc788fd05595335e235f3267c860?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                              className="shrink-0 aspect-square w-[17px] cursor-pointer"
                              onClick={() => console.log('Delete User')}
                            />
                            <img
                              loading="lazy"
                              src="https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                              className="shrink-0 w-3 aspect-[0.93] w-[17px] cursor-pointer"
                              alt="DropUp"
                              onClick={() => toggleModal(3)}
                            />
                          </>
                        ) : (
                          <img
                            loading="lazy"
                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                            className="shrink-0 my-auto aspect-square w-[17px] cursor-pointer"
                            alt="Dropdown"
                            onClick={() => toggleModal(3)}
                          />
                        )}
                      </div>
                    </div>
                    {expandedUser3 && (
                      <div className="flex flex-col gap-5 justify-between w-full max-md:max-w-full mt-4">
                        <div className="flex flex-col max-md:max-w-full">
                          {/* Tabs for About and Hours */}
                          <nav className="flex gap-4 border-b pb-3">
                            <button
                              className={`p-2 text-sm font-medium ${activeUserTab3 === 'About' ? 'border-b-2 border-[#2b3e50] text-[#2b3e50]' : 'text-[#9499A1]'}`}
                              onClick={() => handleUserTabClick(3, 'About')}
                            >
                              About
                            </button>
                            <button
                              className={`p-2 text-sm font-medium ${activeUserTab3 === 'Hours' ? 'border-b-2 border-[#2b3e50] text-[#2b3e50]' : 'text-[#9499A1]'}`}
                              onClick={() => handleUserTabClick(3, 'Hours')}
                            >
                              Hours
                            </button>
                          </nav>

                          {/* Content for each tab */}
                          <div className="pt-4">
                            {activeUserTab3 === 'About' && (
                              <div className="text-xs text-[#2B3E50]">
                                {/* User information details */}
                                <p><b>Email Address:</b> ryan.young@tocamadera.com</p>
                                <p><b>Phone Number:</b> +01234567890</p>
                                <p><b>Role:</b> Host - User</p>
                                <p><b>Location:</b> Toca Madera</p>
                              </div>
                            )}
                            {activeUserTab3 === 'Hours' && (
                              <div className="mt-10 ml-6">
                                <div className="grid grid-cols-4 w-[60%]">
                                  {daysOfWeek.map((day, index) => (
                                    <div key={index} className={`flex flex-col ${index >= 4 ? 'col-span-1 mt-8' : ''}`}>
                                      <span className="text-[#000000]" style={{ fontSize: '10.173px', fontWeight: '700' }}>{day}</span>
                                      <div className="flex gap-4">
                                        <div className="flex flex-col">
                                          <span className="text-[#737373]" style={{ fontSize: '7.588px', fontWeight: '700' }}>Open</span>
                                          <span className="text-[#000000]" style={{ fontSize: '9.157px', fontWeight: '500' }}>{hoursData[index]?.open}</span>
                                        </div>
                                        <div className="flex flex-col">
                                          <span className="text-[#737373]" style={{ fontSize: '7.588px', fontWeight: '700' }}>Close</span>
                                          <span className="text-[#000000]" style={{ fontSize: '9.157px', fontWeight: '500' }}>{hoursData[index]?.close}</span>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <hr className="border-t-2 border-[#DBDADA] my-4" />

                  {/* User 4 */}
                  <div className="flex flex-col px-4 mt-4 w-full max-md:pr-5 max-md:max-w-full">
                    <div className="flex flex-wrap gap-5 justify-between mt-8 w-full whitespace-nowrap max-md:max-w-full text-[#2b3e50]">
                      <div className="flex gap-4 items-center">
                        <div className="self-stretch my-auto text-base font-medium tracking-wide leading-none text-[#2b3e50]">
                          <p>Emily Johnson</p>
                          <p className="text-xs">Server - User</p>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        {expandedUser4 ? (
                          <>
                            <img
                              loading="lazy"
                              src="https://cdn.builder.io/api/v1/image/assets/TEMP/5b6e421ff31d1caab213897a596a6241d8f989490db7743d67d828a148aa9a0a?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                              className="shrink-0 aspect-square w-[17px] cursor-pointer"
                              onClick={() => console.log('Edit User')}
                            />
                            <img
                              loading="lazy"
                              src="https://cdn.builder.io/api/v1/image/assets/TEMP/46b997be736a9e74c24872547e1b81092cf8fc788fd05595335e235f3267c860?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                              className="shrink-0 aspect-square w-[17px] cursor-pointer"
                              onClick={() => console.log('Delete User')}
                            />
                            <img
                              loading="lazy"
                              src="https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                              className="shrink-0 w-3 aspect-[0.93] w-[17px] cursor-pointer"
                              alt="DropUp"
                              onClick={() => toggleModal(4)}
                            />
                          </>
                        ) : (
                          <img
                            loading="lazy"
                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                            className="shrink-0 my-auto aspect-square w-[17px] cursor-pointer"
                            alt="Dropdown"
                            onClick={() => toggleModal(4)}
                          />
                        )}
                      </div>
                    </div>
                    {expandedUser4 && (
                      <div className="flex flex-col gap-5 justify-between w-full max-md:max-w-full mt-4">
                        <div className="flex flex-col max-md:max-w-full">
                          {/* Tabs for About and Hours */}
                          <nav className="flex gap-4 border-b pb-3">
                            <button
                              className={`p-2 text-sm font-medium ${activeUserTab4 === 'About' ? 'border-b-2 border-[#2b3e50] text-[#2b3e50]' : 'text-[#9499A1]'}`}
                              onClick={() => handleUserTabClick(4, 'About')}
                            >
                              About
                            </button>
                            <button
                              className={`p-2 text-sm font-medium ${activeUserTab4 === 'Hours' ? 'border-b-2 border-[#2b3e50] text-[#2b3e50]' : 'text-[#9499A1]'}`}
                              onClick={() => handleUserTabClick(4, 'Hours')}
                            >
                              Hours
                            </button>
                          </nav>

                          {/* Content for each tab */}
                          <div className="pt-4">
                            {activeUserTab4 === 'About' && (
                              <div className="text-xs text-[#2B3E50]">
                                {/* User information details */}
                                <p><b>Email Address:</b> emily.johnson@tocamadera.com</p>
                                <p><b>Phone Number:</b> +01234567890</p>
                                <p><b>Role:</b> Server - User</p>
                                <p><b>Location:</b> Toca Madera</p>
                              </div>
                            )}
                            {activeUserTab4 === 'Hours' && (
                              <div className="mt-10 ml-6">
                                <div className="grid grid-cols-4 w-[60%]">
                                  {daysOfWeek.map((day, index) => (
                                    <div key={index} className={`flex flex-col ${index >= 4 ? 'col-span-1 mt-8' : ''}`}>
                                      <span className="text-[#000000]" style={{ fontSize: '10.173px', fontWeight: '700' }}>{day}</span>
                                      <div className="flex gap-4">
                                        <div className="flex flex-col">
                                          <span className="text-[#737373]" style={{ fontSize: '7.588px', fontWeight: '700' }}>Open</span>
                                          <span className="text-[#000000]" style={{ fontSize: '9.157px', fontWeight: '500' }}>{hoursData[index]?.open}</span>
                                        </div>
                                        <div className="flex flex-col">
                                          <span className="text-[#737373]" style={{ fontSize: '7.588px', fontWeight: '700' }}>Close</span>
                                          <span className="text-[#000000]" style={{ fontSize: '9.157px', fontWeight: '500' }}>{hoursData[index]?.close}</span>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <hr className="border-t-2 border-[#DBDADA] my-4" />

                  {/* User 5 */}
                  <div className="flex flex-col px-4 mt-4 w-full max-md:pr-5 max-md:max-w-full">
                    <div className="flex flex-wrap gap-5 justify-between mt-8 w-full whitespace-nowrap max-md:max-w-full text-[#2b3e50]">
                      <div className="flex gap-4 items-center">
                        <div className="self-stretch my-auto text-base font-medium tracking-wide leading-none text-[#2b3e50]">
                          <p>Amy Adams</p>
                          <p className="text-xs">Chef - User</p>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        {expandedUser5 ? (
                          <>
                            <img
                              loading="lazy"
                              src="https://cdn.builder.io/api/v1/image/assets/TEMP/5b6e421ff31d1caab213897a596a6241d8f989490db7743d67d828a148aa9a0a?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                              className="shrink-0 aspect-square w-[17px] cursor-pointer"
                              onClick={() => console.log('Edit User')}
                            />
                            <img
                              loading="lazy"
                              src="https://cdn.builder.io/api/v1/image/assets/TEMP/46b997be736a9e74c24872547e1b81092cf8fc788fd05595335e235f3267c860?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                              className="shrink-0 aspect-square w-[17px] cursor-pointer"
                              onClick={() => console.log('Delete User')}
                            />
                            <img
                              loading="lazy"
                              src="https://cdn.builder.io/api/v1/image/assets/TEMP/c9b87c55470f1f5b7fe0f3a5383bb2cd84048da24390f7640df40ca8d7f434ae?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                              className="shrink-0 w-3 aspect-[0.93] w-[17px] cursor-pointer"
                              alt="DropUp"
                              onClick={() => toggleModal(5)}
                            />
                          </>
                        ) : (
                          <img
                            loading="lazy"
                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/b08c5fb9a0fbc87b2bb888172bc8707298813a9fa5a243828c63936e40244aee?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                            className="shrink-0 my-auto aspect-square w-[17px] cursor-pointer"
                            alt="Dropdown"
                            onClick={() => toggleModal(5)}
                          />
                        )}
                      </div>
                    </div>
                    {expandedUser5 && (
                      <div className="flex flex-col gap-5 justify-between w-full max-md:max-w-full mt-4">
                        <div className="flex flex-col max-md:max-w-full">
                          {/* Tabs for About and Hours */}
                          <nav className="flex gap-4 border-b pb-3">
                            <button
                              className={`p-2 text-sm font-medium ${activeUserTab5 === 'About' ? 'border-b-2 border-[#2b3e50] text-[#2b3e50]' : 'text-[#9499A1]'}`}
                              onClick={() => handleUserTabClick(5, 'About')}
                            >
                              About
                            </button>
                            <button
                              className={`p-2 text-sm font-medium ${activeUserTab5 === 'Hours' ? 'border-b-2 border-[#2b3e50] text-[#2b3e50]' : 'text-[#9499A1]'}`}
                              onClick={() => handleUserTabClick(5, 'Hours')}
                            >
                              Hours
                            </button>
                          </nav>

                          {/* Content for each tab */}
                          <div className="pt-4">
                            {activeUserTab5 === 'About' && (
                              <div className="text-xs text-[#2B3E50]">
                                {/* User information details */}
                                <p><b>Email Address:</b> amy.adams@tocamadera.com</p>
                                <p><b>Phone Number:</b> +01234567890</p>
                                <p><b>Role:</b> Chef - User</p>
                                <p><b>Location:</b> Toca Madera</p>
                              </div>
                            )}
                            {activeUserTab5 === 'Hours' && (
                              <div className="mt-10 ml-6">
                                <div className="grid grid-cols-4 w-[60%]">
                                  {daysOfWeek.map((day, index) => (
                                    <div key={index} className={`flex flex-col ${index >= 4 ? 'col-span-1 mt-8' : ''}`}>
                                      <span className="text-[#000000]" style={{ fontSize: '10.173px', fontWeight: '700' }}>{day}</span>
                                      <div className="flex gap-4">
                                        <div className="flex flex-col">
                                          <span className="text-[#737373]" style={{ fontSize: '7.588px', fontWeight: '700' }}>Open</span>
                                          <span className="text-[#000000]" style={{ fontSize: '9.157px', fontWeight: '500' }}>{hoursData[index]?.open}</span>
                                        </div>
                                        <div className="flex flex-col">
                                          <span className="text-[#737373]" style={{ fontSize: '7.588px', fontWeight: '700' }}>Close</span>
                                          <span className="text-[#000000]" style={{ fontSize: '9.157px', fontWeight: '500' }}>{hoursData[index]?.close}</span>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal for adding a new user */}
      {isAddUserModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg p-6 w-1/3">
            <h2 className="text-xl font-bold mb-4">Add New User</h2>
            <form>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
                  Name
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="name"
                  type="text"
                  name="name"
                  value={newUser.name}
                  onChange={handleNewUserChange}
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                  Email
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="email"
                  type="email"
                  name="email"
                  value={newUser.email}
                  onChange={handleNewUserChange}
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="role">
                  Role
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="role"
                  type="text"
                  name="role"
                  value={newUser.role}
                  onChange={handleNewUserChange}
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="phoneNumber">
                  Phone Number
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="phoneNumber"
                  type="text"
                  name="phoneNumber"
                  value={newUser.phoneNumber}
                  onChange={handleNewUserChange}
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="location">
                  Location
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="location"
                  type="text"
                  name="location"
                  value={newUser.location}
                  onChange={handleNewUserChange}
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="hours">
                  Hours
                </label>
                {daysOfWeek.map((day, index) => (
                  <div key={index} className="flex mb-2">
                    <span className="w-1/4">{day}</span>
                    <input
                      className="shadow appearance-none border rounded w-1/3 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                      type="text"
                      placeholder="Open"
                      value={newUser.hours[index].open}
                      onChange={(e) => handleNewUserChange(e, index, 'open')}
                    />
                    <input
                      className="shadow appearance-none border rounded w-1/3 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ml-2"
                      type="text"
                      placeholder="Close"
                      value={newUser.hours[index].close}
                      onChange={(e) => handleNewUserChange(e, index, 'close')}
                    />
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <button
                  className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                  type="button"
                  onClick={handleSaveNewUser}
                >
                  Save
                </button>
                <button
                  className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                  type="button"
                  onClick={handleCloseAddUserModal}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
