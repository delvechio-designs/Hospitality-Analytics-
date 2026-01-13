'use client'


export default function Page() {

  const callFlows = [
    { id: 1, name: 'Sparrow Italia - Event Booking', concept: 'Sparrow Italia', type: 'Call', enrollments: 32, createdDate: '03/15/2024', owner: 'John Smith' },
    { id: 2, name: 'Another Call Flow', concept: 'Another Concept', type: 'Call', enrollments: 20, createdDate: '04/20/2024', owner: 'Jane Doe' },
    { id: 3, name: 'Yet Another Call Flow', concept: 'Another Concept', type: 'Call', enrollments: 15, createdDate: '05/10/2024', owner: 'David Johnson' },
    { id: 4, name: 'Event Booking 4', concept: 'Concept 4', type: 'Call', enrollments: 25, createdDate: '06/12/2024', owner: 'Emily Brown' },
    { id: 5, name: 'Conference Call Flow', concept: 'Conference Concept', type: 'Call', enrollments: 18, createdDate: '07/05/2024', owner: 'Michael Clark' },
    { id: 6, name: 'Special Event Flow', concept: 'Special Concept', type: 'Event', enrollments: 10, createdDate: '08/20/2024', owner: 'Sarah Adams' },
    { id: 7, name: 'Training Session Flow', concept: 'Training Concept', type: 'Call', enrollments: 30, createdDate: '09/15/2024', owner: 'Daniel White' },
    { id: 8, name: 'Webinar Flow', concept: 'Webinar Concept', type: 'Online', enrollments: 22, createdDate: '10/10/2024', owner: 'Jessica Lee' }
  ];

  return (
    <>
      <div className="pt-10 pr-10 pl-10 w-100 bg-stone-50" style={{ backgroundColor: 'var(--hot-main-color)',borderTopRightRadius:'50px'}}>
        <div className="flex gap-5 max-md:flex-col max-md:gap-0">
          <div className="flex flex-col w-[100%] max-md:ml-0 max-md:w-full">
            <div className="flex flex-col items-start max-md:mt-10 max-md:max-w-full">
              <div className="textThemeColor text-3xl font-semibold tracking-wide text-stone-900 max-md:max-w-full">
                Scripts & Call Flows
              </div>
              <div className="mt-2 text-sm font-medium tracking-normal text-teal-700 max-md:max-w-full">
                View and manage your restaurant brands
              </div>
              {/* Profile section */}

              <div className=" px-6 py-4 pt-9 mt-8 w-full cardColor rounded-md shadow-2xl max-md:flex-wrap max-md:px-5 max-md:max-w-full">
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
                      <div className="flex flex-col ml-5 w-[63%] max-md:ml-0 max-md:w-full">
                        <div className="flex flex-col grow py-0.5 mt-20 text-zinc-400 max-md:mt-10">
                          <div className="flex gap-2.5 px-0.5 text-lg font-bold tracking-wide leading-5 text-slate-700">
                            <div className="textThemeColor">Noble 33</div>
                            <img
                              loading="lazy"
                              src="https://cdn.builder.io/api/v1/image/assets/TEMP/05662bb7f3e4ce35f07a6459d955b0cd157cbfa1e6e1b7413d6a0ba8cffdf41a?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                              className="shrink-0 self-start w-4 aspect-square"
                            />
                          </div>
                          <div className="mt-1.5 text-xs tracking-wide leading-4 textThemeColor">
                            (424) 744-8692
                          </div>
                          <div className="flex gap-5 justify-between mt-6 w-full text-xs tracking-wide leading-4 items-center">
                            <div className="flex gap-1.5 py-1">
                              <img
                                loading="lazy"
                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/5ba0b611ebad57257f777d01a9590265ae1158211a4093e1baae05d290ab1a37?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                className="shrink-0 self-start w-2 aspect-[0.72] mt-[2px]"
                              />
                              <div className="flex-auto text-[#9499A1]">Venice, California</div>
                            </div>
                            <div className="flex gap-2.5 py-0.5 whitespace-nowrap">
                              <img
                                loading="lazy"
                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/e8b1cb37e5d24f0dd6aebc77ddf1942bf795cd9c2839a3433c49632b1970a0ef?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                className="shrink-0 self-start aspect-square w-[11px] mt-[2px]"
                              />
                              <div className="text-[#9499A1]">tocaya.com</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col self-start text-xs font-medium leading-3 text-right text-slate-700">
                    <div className="flex gap-5 justify-between self-end text-xs font-light leading-3 whitespace-nowrap">
                      <div className="flex gap-3.5 text-xs leading-5 text-center text-slate-700">
                        <div className="justify-center px-4 py-2.5 rounded-md bg-stone-200 bg-[#EDE9E7] text-[#2B3E50]" >
                          Create Folder
                        </div>
                        <div className="flex gap-3.5 p-2.5 bg-red-300 rounded-md">
                          <div className="my-auto">Create Call Flow</div>
                          <img
                            loading="lazy"
                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/efc523cb78c502692c918963945cc36be7a07bd636dc600d4a61ba5cf2376ac6?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                            className="shrink-0 aspect-square w-[13px]"
                          />
                        </div>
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

              {/* Search Box */}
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
                    srcSet="https://cdn.builder.io/api/v1/image/assets/TEMP/7bd586aad7cfe9928da038fb50c6e804f8fa522bb7f47920753c697fe1e0bf93?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=100 100w, https://cdn.builder.io/api/v1/image/assets/TEMP/7bd586aad7cfe9928da038fb50c6e804f8fa522bb7f47920753c697fe1e0bf93?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=200 200w, https://cdn.builder.io/api/v1/image/assets/TEMP/7bd586aad7cfe9928da038fb50c6e804f8fa522bb7f47920753c697fe1e0bf93?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=400 400w, https://cdn.builder.io/api/v1/image/assets/TEMP/7bd586aad7cfe9928da038fb50c6e804f8fa522bb7f47920753c697fe1e0bf93?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=800 800w, https://cdn.builder.io/api/v1/image/assets/TEMP/7bd586aad7cfe9928da038fb50c6e804f8fa522bb7f47920753c697fe1e0bf93?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1200 1200w, https://cdn.builder.io/api/v1/image/assets/TEMP/7bd586aad7cfe9928da038fb50c6e804f8fa522bb7f47920753c697fe1e0bf93?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1600 1600w, https://cdn.builder.io/api/v1/image/assets/TEMP/7bd586aad7cfe9928da038fb50c6e804f8fa522bb7f47920753c697fe1e0bf93?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=2000 2000w, https://cdn.builder.io/api/v1/image/assets/TEMP/7bd586aad7cfe9928da038fb50c6e804f8fa522bb7f47920753c697fe1e0bf93?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                    className="shrink-0 rounded-none border-l-0 border-solid aspect-square border-stone-300 w-[37px]"
                  />
                  <img
                    loading="lazy"
                    srcSet="https://cdn.builder.io/api/v1/image/assets/TEMP/4c86e0610f03f137bcbb0a3f7ee5f11cef7d1b1826fb5fb4be362b3e5c8ee774?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=100 100w, https://cdn.builder.io/api/v1/image/assets/TEMP/4c86e0610f03f137bcbb0a3f7ee5f11cef7d1b1826fb5fb4be362b3e5c8ee774?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=200 200w, https://cdn.builder.io/api/v1/image/assets/TEMP/4c86e0610f03f137bcbb0a3f7ee5f11cef7d1b1826fb5fb4be362b3e5c8ee774?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=400 400w, https://cdn.builder.io/api/v1/image/assets/TEMP/4c86e0610f03f137bcbb0a3f7ee5f11cef7d1b1826fb5fb4be362b3e5c8ee774?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=800 800w, https://cdn.builder.io/api/v1/image/assets/TEMP/4c86e0610f03f137bcbb0a3f7ee5f11cef7d1b1826fb5fb4be362b3e5c8ee774?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1200 1200w, https://cdn.builder.io/api/v1/image/assets/TEMP/4c86e0610f03f137bcbb0a3f7ee5f11cef7d1b1826fb5fb4be362b3e5c8ee774?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=1600 1600w, https://cdn.builder.io/api/v1/image/assets/TEMP/4c86e0610f03f137bcbb0a3f7ee5f11cef7d1b1826fb5fb4be362b3e5c8ee774?apiKey=ded84b436c6b4100b72c3ab41f926a6e&width=2000 2000w, https://cdn.builder.io/api/v1/image/assets/TEMP/4c86e0610f03f137bcbb0a3f7ee5f11cef7d1b1826fb5fb4be362b3e5c8ee774?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                    className="shrink-0 rounded-none border-l-0 border-solid aspect-square border-stone-300 w-[37px]"
                  />
                </div>
              </div>


              {/* Table */}
              <div className="flex  w-100 flex-col p-6 text-xs font-bold cardColor rounded-md shadow-lg text-slate-700 max-md:px-5">
                <div className="mb-3 text-sm leading-4 max-md:max-w-full">Call Flows</div>
                <table>
                  <thead>
                    <tr className="border-b border-gray-800">
                      <th className="px-3 py-3 text-center  text-m text-[#2B3E50] font-thin"></th>
                      <th className="px-3 py-3  text-m text-[#2B3E50] font-thin">Name of Call Flow</th>
                      <th className="px-3 py-3 text-center  text-m text-[#2B3E50] font-thin">Concept</th>
                      <th className="px-3 py-3 text-center  text-m text-[#2B3E50] font-thin">Type</th>
                      <th className="px-3 py-3 text-center  text-m text-[#2B3E50] font-thin">Enrollments</th>
                      <th className="px-3 py-3 text-center  text-m text-[#2B3E50] font-thin">Created Date</th>
                      <th className="px-3 py-3 text-center  text-m text-[#2B3E50] font-thin">Owner</th>
                    </tr>
                  </thead>
                  <tbody>
                    {callFlows.map((item, index) => (
                      <tr key={index} className="items-center border-b text-[#2B3E50]">
                        <td className="px-3 py-4 text-center"><input type="checkbox" name="" id="" className="border-none outline-none" /></td>
                        <td className="px-3 py-4 relative">
                          {item.name}
                          {item.name === 'Sparrow Italia - Event Booking' && (
                            <div className="text-xs font-thin">Active</div>
                          )}
                        </td>
                        <td className="px-3 py-4 text-center">{item.concept}</td>
                        <td className="px-3 py-4 text-center">{item.type}</td>
                        <td className="px-3 py-4 text-center">{item.enrollments}</td>
                        <td className="px-3 py-4 text-center">{item.createdDate}</td>
                        <td className="px-3 py-4 text-center">{item.owner}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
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
    </>
  );
}
