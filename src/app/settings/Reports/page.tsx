'use client'
import '../../theme.scss';
import SpinnerMin from '../../../components/spinner/spinner-min';
import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react';
import { ApexOptions } from 'apexcharts';
import filter from '../../../assets/filter.svg';
import dataRange from '../../../assets/dateRange.svg';
import scheduleReports from '../../../assets/ScheduleReports.svg';
import i from '../../../assets/i.svg';
import upArrow from '../../../assets/upArrowGreen.svg';
import downArrowRed from '../../../assets/downArrowRed.svg';
import range from '../../../assets/range.svg';
import './report.css';
import '../../globals.css';
import '../../theme.scss';
import HeatmapChart from "./HeatmapChart";
import leftArrow from '../../../assets/leftArrow.svg';
import rightArrow from '../../../assets/rightArrow.svg';
import sms from '../../../assets/SMSIcon.svg';
import sms1 from '../../../assets/sms.svg';
import moment from 'moment';
import dynamic from 'next/dynamic';
import axiosInterceptor from '@/interceptors/axiosInterceptor';
import { flatMap } from 'lodash';
import SessionRating from './SessionRating';
import ErrorTypeChart from './ErrorTypeChart';
import Spinner from '@/components/spinner/spinner';
const DynamicReactApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });

type SeriesData = {
    name: string;
    data: number[];
};

interface CallsData {
    callCount: number;
    hourOfDay: number;
    weekDay: number;
}

interface InteractionAnalytics {
    comparison: ComparisonInt;
    current: CurrentInt;
}

interface CurrentInt {
    totalMessages: number;
    totalPhoneCalls: number;
    totalPhoneCallsDuration: TotalPhoneCallsDuration;
    averagePhoneCallsDuration: AveragePhoneCallsDuration;
}

interface TotalPhoneCallsDuration {
    formatted: string;
}

interface AveragePhoneCallsDuration {
    formatted: string;
}

interface ComparisonInt {
    difference: DifferenceInt;
}

interface DifferenceInt {
    totalMessages: number;
    totalPhoneCalls: number;
    totalPhoneCallsDuration: TotalPhoneCallsDuration;
    averagePhoneCallsDuration: AveragePhoneCallsDuration;
}
interface ReservationAnalytics {
    currentWeek: CurrentWeek;
}

interface Location {
	id: string;
	name: string;
}


interface CurrentWeek {
    meta: Meta;
    reservations: Reservations;
}

interface Meta {
    currentEndDate: string;
    currentStartDate: string;
    previousEndDate: string;
    previousStartDate: string;
}

interface Reservations {
    comparison: Comparison;
    current: Current;
}


interface Comparison {
    difference: Difference;
}
interface Difference {
    totalNewGuests: number;
    totalRepeatedGuests: number;
    totalReservations: number;
}

interface Current {
    totalNewGuests: number;
    totalRepeatedGuests: number;
    totalReservations: number;
}

export default function Page() {

    const dropdownRef = useRef<HTMLDivElement>(null);
    const [showWidgetReservationsMeta, setWidgetReservationsMeta] = useState([]);
    const [showWidgetReservationsCurr, setWidgetReservationsCurr] = useState([]);
    const [showWidgetReservationsPrev, setWidgetReservationsPrev] = useState([]);
    const [reservationAnalytics, setReservationAnalytics] = useState<ReservationAnalytics>();
    const [interactionAnalytics, setInteractionAnalytics] = useState<InteractionAnalytics>();
    const [peakCallTimes, setPeakCallTimes] = useState<CallsData[]>([]);
    const [heatmapSeriesTeamTrends, setHeatmapSeriesTeamTrends] = useState<SeriesData[]>([]);
    const [heatMapDataLoading, setHeatMapDataLoading] = useState<boolean>(false); 
    const [reservationsSuccessLoading, setReservationsSuccessLoading] = useState<boolean>(false); 
    const [sessionRatingsByRangeLoading, setSessionRatingsByRangeLoading] = useState<boolean>(false); 
    const [errorsByRangeLoading, setErrorsByRangeLoading] = useState<boolean>(false); 
    const [reservationAnalyticsLoading, setReservationAnalyticsLoading] = useState<boolean>(false); 
    const [interactionAnalyticsLoading, setInteractionAnalyticsLoading] = useState<boolean>(false); 
   

    
    // Row 2
    //First Time Guests
    const [chartOptions, setChartOptions] = useState<ApexOptions>({
        chart: {
            height: 200,
            type: "area",
            fontFamily: "Inter, sans-serif",
            toolbar: {
                show: false,
            },
        },
        tooltip: {
            enabled: true,
            x: {
                show: true,
            },
            y: {
                formatter: (val: number) => val.toLocaleString(),
            },
        },
        fill: {
            type: "gradient",
            gradient: {
                opacityFrom: 0.55,
                opacityTo: 0,
                shade: "var(--graph-color)",
                    gradientToColors: ["var(--graph-color)"],
            },
        },
        dataLabels: {
            enabled: false,
        },
        stroke: {
            width: 3,
            curve: "smooth",
        },
        grid: {
            show: false,
        },
        xaxis: {
            categories: [],
            labels: {
                show: true,
                rotate: -45,
                formatter: (value: string) => new Date(value + "-01").toLocaleString("en-US", { month: "short" }),
                style: {
                    colors: "var(--text-color)",
                },
            },
            axisBorder: {
                show: false,
            },
            axisTicks: {
                show: false,
            },
        },
        yaxis: {
            min: 0,
            forceNiceScale: true,
            labels: {
                formatter: (value: number) => value.toLocaleString(),
                style: {
                    colors: "var(--text-color)",
                },
            },
            axisBorder: {
                show: false,
            },
            axisTicks: {
                show: false,
            },
        },
        legend: {
            show: false,
        },
    });
    const [series, setSeries] = useState<ApexAxisChartSeries>([]);
    const [firstTimeCallers, setFirstTimeCallers] = useState<string>('');
    const [returningCallers, setReturningCallers] =  useState<string>('');
    const [callerTypeLoading, setCallerTypeLoading] = useState<boolean>(false);
    // pie chart
    const pieChart: ApexOptions = {
        chart: {
            type: 'donut',
        },
        series: [70, 15, 10, 20, 15],
        colors: ['#2E746E', '#FFB2A4', '#B5D7D1','#BFB9B6',  '#EDE9E7'], //#2C3E50
        responsive: [
            {
                breakpoint: 480,
                options: {
                    chart: {
                        width: 200,
                    },
                    legend: {
                        position: 'bottom',
                    },
                },
            },
        ],
        legend: {
            show: false,
        },
        tooltip: {
            shared: false,
            intersect: true,
            y: {
                formatter: (value: number, { seriesIndex }: { seriesIndex: number }) => {
                    const labels = ['Reservations', 'Issues', 'Events', 'Operations', 'Misc'];
                    return `${labels[seriesIndex]} - ${value}`;
                },
            },
            custom: function ({ series, seriesIndex }) {
                const labels = ['Reservations', 'Issues', 'Events', 'Operations', 'Misc'];
                return `<div>${labels[seriesIndex]} - ${series[seriesIndex]}</div>`;
            }
        },
    };

    // Row 3
    //Peak Call Times Heat Map
    const generateTeamTrends = (count: number, { min, max }: { min: number; max: number }) => {
        return Array.from({ length: count }, () => Math.floor(Math.random() * (max - min + 1)) + min);
    };

    const labels = {
        'Peak Call Times': ['Non-Peak Hours', 'Peak Hours'],
        'Reservation Intensity': ['Low Reservation Intensity', 'High Reservation Intensity'],
    };

    const colorMapping: Record<DataType, string[]> = {
        'Peak Call Times': ['#E8FDFC', '#C5FBFA', '#99F9F6', '#1FCBBE', '#13817E', '#073130'],
        'Reservation Intensity': ['#D8EBE8', '#72B0A6', '#5A8D85', '#416667', '#2A4748'],
    };

    const [selectedType, setSelectedType] = useState<DataType>('Peak Call Times');

    const updateHeatmapOptions = () => {
        heatmapTeamTrendsOptions.colors = colorMapping[selectedType];
    };

    const heatmapTeamTrendsOptions: ApexOptions = {
        chart: {
            height: 350,
            type: 'heatmap',
        },
        dataLabels: {
            enabled: false
        },
        colors: colorMapping[selectedType],
        title: {
            text: 'HeatMap Chart (Multi-color)'
        },
        xaxis: {
            categories: [
                '12', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11',
                '12', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'
            ],
            labels: {
                style: {
                    colors: "var(--text-color)",
                },
            },
        },
        yaxis: {
            labels: {
                style: {
                    colors: "var(--text-color)",
                },
            },
        },
        plotOptions: {
            heatmap: {
                colorScale: {
                    ranges: [
                        { from: 0, to: 15, color: colorMapping[selectedType][0] },
                        { from: 16, to: 30, color: colorMapping[selectedType][1] },
                        { from: 31, to: 45, color: colorMapping[selectedType][2] },
                        { from: 46, to: 60, color: colorMapping[selectedType][3] },
                        { from: 61, to: 75, color: colorMapping[selectedType][4] },
                        { from: 76, to: 90, color: colorMapping[selectedType][5] },
                        { from: 90, to: 110, color: colorMapping[selectedType][6] },
                    ],
                },
            },
        },
    };

    const initialOptions: ApexOptions = {
        chart: { type: 'bar', height: 300, toolbar: { show: false }, zoom: { enabled: false } },
        series: [], // Initialize with an empty series
        colors: ['var(--caller-type-graph-new)', '#B5D7D1'],
        grid: { show: false },
        plotOptions: { bar: { horizontal: false, columnWidth: '16px', borderRadius: 3.5 } },
        legend: { show: false },
        dataLabels: { enabled: false },
        stroke: { show: true, width: 8, colors: ['transparent'] },
        xaxis: { categories: ['Sun', 'Mon', 'Tues', 'Wed', 'Thurs', 'Fri', 'Sat'], axisBorder: { show: false }, axisTicks: { show: false }, crosshairs: { show: false }, labels: { show: true, style: { colors: 'var(--text-color)' } } },
        yaxis: { tickAmount: 5, min: 0, max: 100, labels: { align: 'left', style: { colors: 'var(--text-color)', fontSize: '11px', fontFamily: 'Inter, ui-sans-serif', fontWeight: 400 }, formatter: (value: any) => value >= 1000 ? `${value / 1000}k` : value } },
        tooltip: { y: { formatter: (value: any) => `$${value >= 1000 ? `${value / 1000}k` : value}` } },
        responsive: [{ breakpoint: 568, options: { chart: { height: 300 }, plotOptions: { bar: { columnWidth: '8px', borderRadius: 4 } }, stroke: { width: 8 }, labels: { style: { colors: '#9ca3af', fontSize: '6px', fontFamily: 'Inter, ui-sans-serif', fontWeight: 400 }, offsetX: -2, formatter: (title: any) => title.slice(0, 3) }, yaxis: { tickAmount: 5, min: 0, max: 120000, labels: { align: 'left', style: { colors: '#9ca3af', fontSize: '6px', fontFamily: 'Inter, ui-sans-serif', fontWeight: 400 }, formatter: (value: any) => value >= 1000 ? `${value / 1000}k` : value } } } }]
    };

    const [interactionSuccessRate, setInteractionSuccessRate] = useState<ApexOptions>(initialOptions);
    const[sessionRatingData, setSessionRatingData] = useState({});
    const [errorTypeData, setErrorTypeData] = useState([
        { dayOfWeek: 1, unavailable: 0, unfulfilled: 0, redirected: 0 },
        { dayOfWeek: 2, unavailable: 0, unfulfilled: 0, redirected: 0 },
        { dayOfWeek: 3, unavailable: 0, unfulfilled: 0, redirected: 0 },
        { dayOfWeek: 4, unavailable: 0, unfulfilled: 0, redirected: 0 },
        { dayOfWeek: 5, unavailable: 0, unfulfilled: 0, redirected: 0 },
        { dayOfWeek: 6, unavailable: 0, unfulfilled: 0, redirected: 0 },
        { dayOfWeek: 7, unavailable: 0, unfulfilled: 0, redirected: 0 }
    ]);


    //DropDown
    const [isOpenDropDown, setIsOpenDropDown] = useState(false);
    const [selectedLocation, setSelectedLocation] = useState<Location>();
    const [locations, setLocations] = useState<Location[]>([{ id: '', name: 'All' }]);

    useEffect(() => {
        const fetchCallerData = async () => {
            try {
                setCallerTypeLoading(true);
                const response = await axiosInterceptor(`accounts/${localStorage.getItem("accountId")}/get_caller_type_data?venue_id=${selectedLocation?.id}`);
                const apiData = await response.data;
    
                setChartOptions(prevOptions => ({
                    ...prevOptions,
                    xaxis: {
                        ...prevOptions.xaxis,
                        categories: apiData.categories.map((date: string) =>
                            new Date(date + "-01").toLocaleString("en-US", { month: "short" })
                        ),
                    },
                    yaxis: {
                        ...prevOptions.yaxis,
                        min: Math.min(...apiData.series.flatMap((series: { data: any }) => series.data)),
                        max: Math.max(...apiData.series.flatMap((series: { data: any }) => series.data)) + 2,
                    },
                }));
    
                setSeries([
                    {
                        name: "First-Time Callers",
                        data: apiData.series[0].data,
                        color: "var(--caller-type-graph-new)",
                    },
                    {
                        name: "Returning Callers",
                        data: apiData.series[1].data,
                        color: "var(--caller-type-graph-return)",
                    },
                ]);
    
                setFirstTimeCallers(formatNumber(apiData.totals.newCallers));
                setReturningCallers(formatNumber(apiData.totals.returningCallers));
                setCallerTypeLoading(false);
            } catch (error) {
                console.error("Error fetching caller type data:", error);
                setCallerTypeLoading(false);
            }
        };
    
        fetchCallerData(); 
    }, [selectedLocation]); 
    

    function formatNumber(value: number): string {
        if (value >= 1_000_000) {
            return (value / 1_000_000).toFixed(1) + "M"; // 1M, 2.5M
        } else if (value >= 1_000) {
            return (value / 1_000).toFixed(1) + "K"; // 1K, 12.3K
        } else {
            return value.toString(); // Show exact number
        }
    }
    




    const toggleDropdownBilling = () => {
        setIsOpenDropDown(!isOpenDropDown);
    };

    const handleOptionClickDropDown = (location: Location) => {
        setSelectedLocation(location);
        setIsOpenDropDown(false);
    };

    async function populateLocations() {

		const venues_res = await axiosInterceptor(`accounts/${localStorage.getItem("accountId")}/venues?All=true`);
		if (venues_res.data && venues_res.data.length && venues_res.data.length > 0) {
			setLocations(venues_res.data)
			setSelectedLocation(venues_res.data[0]);
		} else {
			setLocations([])
			setSelectedLocation({ id: '', name: 'All Locations' });

		}

	}


    const loadData = async () => {
        setHeatMapDataLoading(true);
        setHeatmapSeriesTeamTrends(emptyHeatMapData);
        switch (selectedType) {
            case 'Reservation Intensity':
                await loadReservationIntensityData();
                break;
            default:
                await loadPeakCallsData();
        }
        setHeatMapDataLoading(false);
    };

    const loadReservationsSuccess = async () => {
        setReservationsSuccessLoading(true);
        const res_data = await axiosInterceptor.get(`/accounts/${localStorage.getItem("accountId")}/reports/reservationsSuccess/${periods[selectedIndex]}?venueId=${selectedLocation?.id ? selectedLocation.id : undefined}`);
     
        const successData = res_data.data.result.map((item: { totalReservations: any; }) => item?.totalReservations);
        const escalationsData = res_data.data.result.map((item: { totalEscalations: any; }) => item.totalEscalations);
        // Update series in the chart options
        setInteractionSuccessRate({
            ...initialOptions,
            series: [
                { name: 'Success', data: successData },
                { name: 'Escalations', data: escalationsData }
            ]
        });
        setReservationsSuccessLoading(false);
    }

    const getSessionRatingsByRange = async () => {
        setSessionRatingsByRangeLoading(true);
        const res_data = await axiosInterceptor.get(`/accounts/${localStorage.getItem("accountId")}/reports/sessionRatings/${periods[selectedIndex]}?venueId=${selectedLocation?.id ? selectedLocation.id : undefined}`);
        setSessionRatingData(res_data.data);
        setSessionRatingsByRangeLoading(false);

    }

    const getErrorsByRange = async () => {
        setErrorsByRangeLoading(true);
        const res_data = await axiosInterceptor.get(`/accounts/${localStorage.getItem("accountId")}/reports/errors/${periods[selectedIndex]}?venueId=${selectedLocation?.id ? selectedLocation.id : undefined}`);
        setErrorTypeData(res_data.data);
        setErrorsByRangeLoading(false);
    }

    //Peak Call Times
    const loadPeakCallsData = async () => {
        const peakCallTimesRes = await axiosInterceptor.get(`/accounts/${localStorage.getItem("accountId")}/reports/peackCallTimes/${periods[selectedIndex]}?venueId=${selectedLocation?.id ? selectedLocation.id : undefined}`);
      
        const groupedByWeekDay = peakCallTimesRes.data.reduce((acc: any, item: any) => {
            const { weekDay, hourOfDay, callCount } = item;
            if (!acc[weekDay]) {
                acc[weekDay] = Array(24).fill(0);  // Initialize an array of 24 hours
            }
            acc[weekDay][hourOfDay] = callCount;
            return acc;
        }, {});
        const heatmapSeriesTeamTrendsTemp: SeriesData[] = [
            { name: 'Sunday', data: groupedByWeekDay[1] || Array(24).fill(0) },
            { name: 'Monday', data: groupedByWeekDay[2] || Array(24).fill(0) },
            { name: 'Tuesday', data: groupedByWeekDay[3] || Array(24).fill(0) },
            { name: 'Wednesday', data: groupedByWeekDay[4] || Array(24).fill(0) },
            { name: 'Thursday', data: groupedByWeekDay[5] || Array(24).fill(0) },
            { name: 'Friday', data: groupedByWeekDay[6] || Array(24).fill(0) },
            { name: 'Saturday', data: groupedByWeekDay[7] || Array(24).fill(0) },
        ];
      
        setHeatmapSeriesTeamTrends(heatmapSeriesTeamTrendsTemp);
    }

    const emptyHeatMapData: SeriesData[] = [
        { name: 'Sunday', data:  Array(24).fill(0) },
        { name: 'Monday', data: Array(24).fill(0) },
        { name: 'Tuesday', data:  Array(24).fill(0) },
        { name: 'Wednesday', data:  Array(24).fill(0) },
        { name: 'Thursday', data: Array(24).fill(0) },
        { name: 'Friday', data: Array(24).fill(0) },
        { name: 'Saturday', data: Array(24).fill(0) },
    ];

    //Call Intensity
    const loadCallIntensityData = async () => {
        const res_data = await axiosInterceptor.get(`/accounts/${localStorage.getItem("accountId")}/reports/phoneCallsIntensity/${periods[selectedIndex]}?venueId=${selectedLocation?.id ? selectedLocation.id : undefined}`);
      
        const groupedByWeekDay = res_data.data.reduce((acc: any, item: any) => {
            const { weekDay, hourOfDay, callCount } = item;
            if (!acc[weekDay]) {
                acc[weekDay] = Array(24).fill(0);  // Initialize an array of 24 hours
            }
            acc[weekDay][hourOfDay] = callCount;
            return acc;
        }, {});
        const heatmapSeriesTeamTrendsTemp: SeriesData[] = [
            { name: 'Sunday', data: groupedByWeekDay[1] || Array(24).fill(0) },
            { name: 'Monday', data: groupedByWeekDay[2] || Array(24).fill(0) },
            { name: 'Tuesday', data: groupedByWeekDay[3] || Array(24).fill(0) },
            { name: 'Wednesday', data: groupedByWeekDay[4] || Array(24).fill(0) },
            { name: 'Thursday', data: groupedByWeekDay[5] || Array(24).fill(0) },
            { name: 'Friday', data: groupedByWeekDay[6] || Array(24).fill(0) },
            { name: 'Saturday', data: groupedByWeekDay[7] || Array(24).fill(0) },
        ];
      
        setHeatmapSeriesTeamTrends(heatmapSeriesTeamTrendsTemp);
    }

    //Reservation Intensity
    const loadReservationIntensityData = async () => {
        const res_data = await axiosInterceptor.get(`/accounts/${localStorage.getItem("accountId")}/reports/reservationsIntensity/${periods[selectedIndex]}?venueId=${selectedLocation?.id ? selectedLocation.id : undefined}`);
        
        const groupedByWeekDay = res_data.data.reduce((acc: any, item: any) => {
            const { weekDay, hourOfDay, reservationCount } = item;
            if (!acc[weekDay]) {
                acc[weekDay] = Array(24).fill(0);  // Initialize an array of 24 hours
            }
            acc[weekDay][hourOfDay] = reservationCount;
            return acc;
        }, {});
        const heatmapSeriesTeamTrendsTemp: SeriesData[] = [
            { name: 'Sunday', data: groupedByWeekDay[1] || Array(24).fill(0) },
            { name: 'Monday', data: groupedByWeekDay[2] || Array(24).fill(0) },
            { name: 'Tuesday', data: groupedByWeekDay[3] || Array(24).fill(0) },
            { name: 'Wednesday', data: groupedByWeekDay[4] || Array(24).fill(0) },
            { name: 'Thursday', data: groupedByWeekDay[5] || Array(24).fill(0) },
            { name: 'Friday', data: groupedByWeekDay[6] || Array(24).fill(0) },
            { name: 'Saturday', data: groupedByWeekDay[7] || Array(24).fill(0) },
        ];
        //console.log('Peak calls data loaded');
        setHeatmapSeriesTeamTrends(heatmapSeriesTeamTrendsTemp);
    }

    useEffect(() => {
        populateLocations();
        //reportwidgetsData();
      
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpenDropDown(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const reportwidgetsData1 = async () => {
        try {
            setReservationAnalyticsLoading(true)
            const response = await axiosInterceptor.get(`/accounts/${localStorage.getItem("accountId")}/reports/reservations?range=${periods[selectedIndex]}`);
            setReservationAnalytics(response.data);
            setReservationAnalyticsLoading(false)

          
        } catch (error) {
            console.log(error)
        }
    }

    const reportwidgetsData = async () => {
        try {
        
            setInteractionAnalyticsLoading(true)
            const response1 = await axiosInterceptor.get(`/accounts/${localStorage.getItem("accountId")}/reports/interactions?range=${periods[selectedIndex]}`);
            setInteractionAnalytics(response1.data)
            setInteractionAnalyticsLoading(false)
            //const peakCallTimesRes = await axiosInterceptor.get(`/accounts/${localStorage.getItem("accountId")}/reports/peackCallTimes`);
            //setPeakCallTimes(peakCallTimesRes.data);
        } catch (error) {
            console.log(error)
        }
    }

    function getArrow(totalNewGuests: number | undefined): string | import("next/dist/shared/lib/get-img-props").StaticImport {
        if (!totalNewGuests) {
            return upArrow;
        }
        return totalNewGuests >= 0 ? upArrow : downArrowRed
    }

    // HeatMap chart Dailog box 
    type DataType = 'Peak Call Times' | 'Reservation Intensity';
    const dataType: DataType[] = ['Peak Call Times','Reservation Intensity'];
    const rollingDateRangeType = ["All Data", "Today", "Yesterday", "Tomorrow", "This week", "Last Week", "Next Week", "This Month", "Last Month", "Next Month", "This Quarter", "This Fiscal Quarter", "Last Quarter", "Last Fiscal Quarter", "Next Quarter", "Next Fiscal Quarter", "This Year", "This Fiscal Year", "Last Year", "Last Fiscal Year", "Next Year", "Next Fiscal Year", "Rolling Date Range", "Custom Date Range", "Equal To", "Before", "After"];
    const last30DaysType = ["Last 7 Days (Excluding Today)", "Last 14 Days (Excluding Today)", "Last 30 Days (Excluding Today)", "Last 60 Days (Excluding Today)", "Last 90 Days (Excluding Today)", "Last 180 Days (Excluding Today)", "Last 365 Days (Excluding Today)"];
    const [showDataType, setShowDataType] = useState(false);
    const [rollingDateRange, setrollingDateRange] = useState(false);
    const [last30Day, setLast30Days] = useState(false);
    const [openHeatDailogBox, setHeatDailogBox] = useState(false);
    const [showRollingDateRangeType, setRollingDateRangeType] = useState('All Data')
    const [showLast30DyasText, setLast30DaysText] = useState('Last 7 Days')

    const heatMapDailogBox = () => {
        setHeatDailogBox(true);
    };

    const closeModalDailog = () => {
        setHeatDailogBox(false);
    };

    const dataTypeDropDown = () => { setShowDataType((prev) => !prev); };

    const rollingDateRangeDropDown = () => { setrollingDateRange((prev) => !prev); }

    const last30Days = () => { setLast30Days((prev) => !prev); }

    const handleDataTypeSelection = (type: DataType) => {
        setSelectedType(type);
        setShowDataType(false);
        updateHeatmapOptions();
        loadData()
    };

    const rollingDateRangeTypeSelection = (type: string) => {
        setRollingDateRangeType(type);
        setrollingDateRange(false);
    }

    const last30DaysTypeSelection = (type: string) => {
        setLast30DaysText(type);
        setLast30Days(false);
    }

    const handleLeftClick = () => {
        setSelectedType((prev: any) => {
            const currentIndex = dataType.indexOf(prev);
            return currentIndex === 0 ? dataType[dataType.length - 1] : dataType[currentIndex - 1];
        });
    };

    const handleRightClick = () => {
        setSelectedType((prev: any) => {
            const currentIndex = dataType.indexOf(prev);
            return currentIndex === dataType.length - 1 ? dataType[0] : dataType[currentIndex + 1];
        });
    };


    const periods = ['Weekly', 'Monthly', 'Yearly'];
    const [selectedIndex, setSelectedIndex] = useState(1);

    const handleClickDayWise = (direction: 'left' | 'right') => {
        setSelectedIndex((prev) =>
            direction === 'left'
                ? (prev - 1 + periods.length) % periods.length
                : (prev + 1) % periods.length
        );
     };

    useEffect(() => {
        loadData();
    }, [selectedType, selectedIndex]);

    useEffect(() => {
        loadReservationsSuccess();
        getSessionRatingsByRange();
        getErrorsByRange();
        reportwidgetsData();
        reportwidgetsData1();
    }, [selectedIndex]);

    useEffect(() => {
        loadReservationsSuccess();
        getSessionRatingsByRange();
        getErrorsByRange();
    }, [selectedLocation]);

    return (
        <div className='p-[35px] h-full mobile-dashboard' style={{ backgroundColor: 'var(--hot-main-color)', borderTopRightRadius: '50px' }}>
            <div className='textThemeColor w-100'>
                <div className='flex w-full md:w-[80%] lg:w-[60%] items-center justify-between'>
                    <span className='text-3xl font-bold font-family text-color'>Reports</span>
                </div>
                <div className='flex flex-col md:flex-row justify-between'>
                    <div className='pb-2'>
                        <span className='profile-color font-p-small' style={{ fontWeight: '500' }}>Noble33</span>
                    </div>
                    <div className='flex gap-4 md:gap-4 md:flex-row flex-col items-center'>
                        {/* Location */}
                        <div className="relative flex gap-4  justify-between items-center">
                            {/* First Dropdown */}
                            <div className="flex gap-2">
                                <span className="w-auto text-nowrap font-p-small text-color">{selectedLocation ? selectedLocation.name : 'Locations Loading....'}</span>
                                <img
                                    loading="lazy"
                                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/818be7f173f88348a1582162c2bd3502432d5dc948ac14504e501eb7e9ee57d5?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                    className="shrink-0 self-start w-4 aspect-square cursor-pointer mt-[4px]"
                                    onClick={toggleDropdownBilling}
                                />
                            </div>
                            {isOpenDropDown && (
                                <div
                                    ref={dropdownRef}
                                    className="w-[182px] alternate-text-color absolute mt-2 rounded bg-[#2B3E50] z-[9999] shadow-lg"
                                    style={{ top: '59%', right: '3px', textWrap: 'wrap' }}
                                >
                                    {locations.map(
                                        (location) =>
                                            selectedLocation !== location && (
                                                <div
                                                    key={location.id}
                                                    className="pl-2 pr-2 pt-2 pb-2 cursor-pointer hover:bg-[#425f7a]"
                                                    onClick={() => handleOptionClickDropDown(location)}
                                                >
                                                    <span className="font-p-small alternate-text-color">{location.name}</span>
                                                </div>
                                            )
                                    )}
                                </div>
                            )}
                        </div>

                        <div className='flex flex-col items-center'>
                            <div className='flex gap-3 items-center'>
                            <div className="flex items-center gap-2">
    {/* Left Arrow SVG */}
    <svg 
        width="15" 
        height="15" 
        viewBox="0 0 15 15" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg" 
        className="cursor-pointer"
        onClick={() => handleClickDayWise('left')}
    >
        <path 
            d="M5.625 13.75H9.375C12.5 13.75 13.75 12.5 13.75 9.375V5.625C13.75 2.5 12.5 1.25 9.375 1.25H5.625C2.5 1.25 1.25 2.5 1.25 5.625V9.375C1.25 12.5 3 13.75 5.625 13.75Z" 
            stroke="var(--text-color)" 
            strokeWidth="0.9375" 
            strokeLinecap="round" 
            strokeLinejoin="round"
        />
        <path 
            d="M8.28789 9.7062L6.08789 7.49995L8.28789 5.2937" 
            stroke="var(--text-color)" 
            strokeWidth="0.9375" 
            strokeLinecap="round" 
            strokeLinejoin="round"
        />
    </svg>

    {/* Selected Period */}
    <span className="text-gray-400 text-color">{periods[selectedIndex]}</span>

    {/* Right Arrow SVG */}
    <svg 
        width="16" 
        height="15" 
        viewBox="0 0 16 15" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg" 
        className="cursor-pointer"
        onClick={() => handleClickDayWise('right')}
    >
        <path 
            d="M6.125 13.75H9.875C13 13.75 14.25 12.5 14.25 9.375V5.625C14.25 2.5 13 1.25 9.875 1.25H6.125C3 1.25 1.75 2.5 1.75 5.625V9.375C1.75 12.5 3 13.75 6.125 13.75Z" 
            stroke="var(--text-color)" 
            strokeWidth="0.9375" 
            strokeLinecap="round" 
            strokeLinejoin="round"
        />
        <path 
            d="M7.21289 9.7062L9.41289 7.49995L7.21289 5.2937" 
            stroke="var(--text-color)" 
            strokeWidth="0.9375" 
            strokeLinecap="round" 
            strokeLinejoin="round"
        />
    </svg>
</div>

                            </div>
                            <div className='w-[200px] h-[10px] bg-gray-300 rounded-md flex items-center pl-1 pr-1'>
                                {periods.map((_, index) => (
                                    <div
                                        key={index}
                                        className={`w-[66.66px] h-[6px] rounded-md ${selectedIndex === index ? 'bg-gray-600' : 'x'
                                            }`}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
                {/* row 1 */}
                <div className='flex flex-col md:flex-row mt-5 gap-4'>
                    {/* Widget 1 */}
                    <div className='flex flex-col w-full md:w-[33.33%] shadow-xl rounded-md p-4 dark-card'>
                        <div className='flex gap-1'>
                            <span className='text-color font-p-large' style={{ fontWeight: '500' }}>Interaction Type</span>
                        </div>
                        {interactionAnalyticsLoading ? (
                            <div className="flex justify-between gap-3 mt-2">
                                <Spinner />
                            </div>
                        ) : (
                            <div className='flex justify-between gap-3 mt-2'>
                                <div className='flex flex-col'>
                                    <span className='font-p-small text-color'>Phone Calls</span>
                                    <div className='flex items-center gap-1 '>
                                        <span className='text-color font-p-large ' style={{ fontWeight: '800' }}>{interactionAnalytics?.current.totalPhoneCalls}</span>
                                        <div className='flex bg-[#E1F2DB] px-1 gap-1 mt-[5px] rounded-md items-center'>
                                            <Image src={upArrow} alt='upArrow' />
                                            <span className='font-p-small button-text-color' style={{fontWeight: '600'}}>{interactionAnalytics?.comparison.difference.totalPhoneCalls}</span>
                                        </div>
                                    </div>
                                    <span className='font-p-small text-color'>Previous Week Date Range</span>
                                </div>
                                <div className='flex flex-col'>
                                    <span className='font-p-small text-color'>SMS</span>
                                    <div className='flex items-center gap-1'>
                                        <span className='text-color font-p-large' style={{ fontWeight: '800' }}>{interactionAnalytics?.current.totalMessages}</span>
                                        <div className='flex bg-[#E1F2DB] px-1 gap-1 mt-[5px] rounded-md items-center'>
                                            <Image src={upArrow} alt='upArrow' />
                                            <span className='font-p-small button-text-color' style={{fontWeight: '600'}}>{interactionAnalytics?.comparison.difference.totalMessages}</span>
                                        </div>
                                    </div>
                                    <span className='font-p-small text-color'>Previous Week Date Range</span>
                                </div>
                            </div>
                        )}
                    </div>
                    {/* Widget 2 */}
                    <div className='flex flex-col w-full md:w-[33.33%] shadow-xl rounded-md p-4 dark-card'>
                        <div className='flex justify-between'>
                            <span className='text-color font-p-large' style={{ fontWeight: '500' }}>Reservations Booked</span>
                        </div>
                        {reservationAnalyticsLoading ? (
                            <div className="flex justify-between gap-3 mt-2">
                                <Spinner />
                            </div>
                        ) : (
                            <div className='flex justify-between gap-3 mt-2'>
                                <div className='flex flex-col'>
                                    <span className='font-p-small text-color'>New guests</span>
                                    <div className='flex items-center gap-1'>
                                        <span className='text-color font-p-large' style={{ fontWeight: '800' }}>{reservationAnalytics?.currentWeek.reservations.current.totalNewGuests}</span>
                                        <div className='flex bg-[#E1F2DB] px-1 gap-1 mt-[5px] rounded-md items-center'>
                                            <Image src={getArrow(reservationAnalytics?.currentWeek.reservations?.comparison?.difference?.totalNewGuests)} alt='upArrow' />
                                            <span className='font-p-small button-text-color' style={{fontWeight: '600'}}>{reservationAnalytics?.currentWeek.reservations.comparison.difference.totalNewGuests}</span>
                                        </div>
                                    </div>
                                    <span className='font-p-small text-color'>Previous Week Date Range </span>
                                </div>
                                <div className='flex flex-col'>
                                    <span className='font-p-small text-color'>Repeat Guests</span>
                                    <div className='flex items-center gap-1'>
                                        <span className='text-color font-p-large' style={{ fontWeight: '800' }}>{reservationAnalytics?.currentWeek.reservations.current.totalRepeatedGuests}</span>
                                        <div className='flex bg-[#E1F2DB] px-1 gap-1 mt-[5px] rounded-md items-center'>
                                            <Image src={getArrow(reservationAnalytics?.currentWeek.reservations?.comparison?.difference?.totalRepeatedGuests)} alt='upArrow' />
                                            <span className='font-p-small button-text-color' style={{fontWeight: '600'}}>{reservationAnalytics?.currentWeek.reservations.comparison.difference.totalRepeatedGuests}</span>
                                        </div>
                                    </div>
                                    <span className='font-p-small text-color'>Previous Week Date Range</span>
                                </div>
                            </div>
                        )}
                    </div>
                    {/* Widget 3 */}
                    <div className='flex flex-col w-full md:w-[33.33%] shadow-xl rounded-md p-4 dark-card'>
                        <div className='flex justify-between'>
                            <span className='text-color font-p-large' style={{ fontWeight: '500' }}>Interaction Duration</span>
                            
                        </div>
                        {interactionAnalyticsLoading ? (
                            <div className="flex justify-between gap-3 mt-2">
                                <Spinner />
                            </div>
                        ) : (
                            <div className='flex justify-between gap-3 mt-2'>
                                <div className='flex flex-col'>
                                    <span className='font-p-small text-color'>Phone Calls avg. m/s</span>
                                    <div className='flex items-center gap-1'>
                                        <span className='text-color font-p-large' style={{ fontWeight: '800' }}>{interactionAnalytics?.current.averagePhoneCallsDuration.formatted} </span>
                                        <div className='flex bg-[#E1F2DB] px-1 gap-1 mt-[5px] rounded-md items-center'>
                                            <Image src={upArrow} alt='upArrow' />
                                            <span className='font-p-small button-text-color' style={{fontWeight: '600'}}>{interactionAnalytics?.comparison.difference.averagePhoneCallsDuration.formatted}</span>
                                        </div>
                                    </div>
                                    <span className='font-p-small text-color'>previous week date range</span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                {/* row 2 */}
                <div className='flex flex-col md:flex-row mt-4 gap-4'>
                    <div className='w-full md:w-[66.66%] shadow-xl rounded-md p-1 dark-card'>
                        <div className='flex flex-col w-full md:w-[100%]'>
                            <div className='dark-card' style={{ position: 'relative' }}>
                                <div className='flex flex-col gap-1 pl-4 mt-3'>
                                    <span className='text-color font-p-large font-bold'>Caller Types</span>
                                </div>
                                <div className='flex flex-col pl-4' style={{ position: 'absolute', top: '25%', left: '6.5%' }}>
                                    <div className='flex gap-4'>
                                        <div className='flex flex-col'>
                                            <div className='flex gap-1'>
                                                <Image src={range} alt='range' height={20} />
                                                <span className='font-p-large text-color'>{firstTimeCallers}</span>
                                            </div>
                                            <div>
                                                <span className='font-p-small text-color font-thin'>First Time Callers</span>
                                            </div>
                                        </div>

                                        <div className='flex flex-col'>
                                            <div className='flex gap-1'>
                                                <Image src={range} alt='range' height={20} />
                                                <span className='font-p-large text-color'>{returningCallers}</span>
                                            </div>
                                            <div>
                                                <span className='font-p-small text-color font-thin'>Returning Callers</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full  rounded-lg text-color" style={{minHeight: "300px"}}>
                                   
                                    {!callerTypeLoading ? (
                                         <DynamicReactApexChart options={chartOptions} series={series} type="area" height={300} />
                                    ) : (
                                        <div className="flex items-center justify-center w-full h-[300px]">
                                            <Spinner />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Pie Chart */}
                    <div className='w-full md:w-[32.33%] shadow-xl rounded-md p-3 dark-card'>
                        <div className='pb-2'>
                            <div className='flex flex-col'>
                                <div className='flex w-full justify-between'>
                                    <span className="text-color font-p-large font-bold">Top Contact Reasons</span>
                                </div>
                            </div>
                        </div>
                        <div id="chart">
                            <DynamicReactApexChart options={pieChart} series={pieChart.series} type="donut" height={250} />
                        </div>
                        <div className='pl-4 pr-4 pt-2 pb-2 w-full'>
                            <div className='w-full flex justify-between '>
                                <div className='w-[50%] flex items-center'>
                                    <div className='flex w-[10%]'>
                                        <span className='w-4 h-4 rounded-full bg-[#2E746E] mr-1'></span>
                                    </div>
                                    <div className='flex w-[90%] justify-between'>
                                        <span className='text-color'>Reservations</span>
                                        <span className='text-color'>70%</span>
                                    </div>
                                </div>
                                <div className='w-[50%] flex justify-end items-center'>
                                    <div className='flex w-[10%]'>
                                        <span className='w-4 h-4 rounded-full bg-[#FFB2A4] mr-1'></span>
                                    </div>
                                    <div className='flex w-[70%] justify-between'>
                                        <span className='text-color'>Issues</span>
                                        <span className='text-color'>15%</span>
                                    </div>
                                </div>
                            </div>
                            <div className='w-full flex justify-between '>
                                <div className='w-[50%] flex items-center'>
                                    <div className='flex w-[10%]'>
                                        <span className='w-4 h-4 rounded-full bg-[#B5D7D1] mr-1'></span>
                                    </div>
                                    <div className='flex w-[90%] justify-between'>
                                        <span className='text-color'>Events</span>
                                        <span className='text-color'>10%</span>
                                    </div>
                                </div>
                                <div className='w-[50%] flex justify-end items-center'>
                                    <div className='flex w-[10%]'>
                                        <span className='w-4 h-4 rounded-full bg-[#BFB9B6] mr-1'></span>
                                    </div>
                                    <div className='flex w-[70%] justify-between'>
                                        <span className='text-color'>Operations</span>
                                        <span className='text-color'>20%</span>
                                    </div>
                                </div>
                            </div>
                            <div className='w-full flex justify-between '>
                                <div className='w-[50%] flex items-center'>
                                    <div className='flex w-[10%]'>
                                        <span className='w-4 h-4 rounded-full bg-[#EDE9E7] mr-1'></span>
                                    </div>
                                    <div className='flex w-[90%] justify-between'>
                                        <span className='text-color'>Misc</span>
                                        <span className='text-color'>05%</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
                {/* row 3 */}
                <div className='w-100 mt-4'>
                    <div className='shadow-xl rounded-md p-3 dark-card'>
                        <div className='flex justify-between'>
                            <div className='flex flex-col gap-1 pl-4 pt-2'>
                                <span className='font-p-large text-color font-bold'>{selectedType}</span>
                                <span className='font-p-small text-color font-thin text-[#2B3E50]'>Y Days of the Week, X Time of Day</span>
                            </div>

                            <div className='flex gap-4'>
                                <div className='flex gap-3 items-center'><div className="flex items-center gap-2">
    {/* Left Arrow SVG */}
    <svg 
        width="15" 
        height="15" 
        viewBox="0 0 15 15" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg" 
        className="cursor-pointer"
        onClick={handleLeftClick}
    >
        <path 
            d="M5.625 13.75H9.375C12.5 13.75 13.75 12.5 13.75 9.375V5.625C13.75 2.5 12.5 1.25 9.375 1.25H5.625C2.5 1.25 1.25 2.5 1.25 5.625V9.375C1.25 12.5 3 13.75 5.625 13.75Z" 
            stroke="var(--text-color)" 
            strokeWidth="0.9375" 
            strokeLinecap="round" 
            strokeLinejoin="round"
        />
        <path 
            d="M8.28789 9.7062L6.08789 7.49995L8.28789 5.2937" 
            stroke="var(--text-color)" 
            strokeWidth="0.9375" 
            strokeLinecap="round" 
            strokeLinejoin="round"
        />
    </svg>

    {/* Selected Period */}
    <span className='text-gray-400'>{selectedType}</span>

    {/* Right Arrow SVG */}
    <svg 
        width="16" 
        height="15" 
        viewBox="0 0 16 15" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg" 
        className="cursor-pointer"
        onClick={handleRightClick}
    >
        <path 
            d="M6.125 13.75H9.875C13 13.75 14.25 12.5 14.25 9.375V5.625C14.25 2.5 13 1.25 9.875 1.25H6.125C3 1.25 1.75 2.5 1.75 5.625V9.375C1.75 12.5 3 13.75 6.125 13.75Z" 
            stroke="var(--text-color)" 
            strokeWidth="0.9375" 
            strokeLinecap="round" 
            strokeLinejoin="round"
        />
        <path 
            d="M7.21289 9.7062L9.41289 7.49995L7.21289 5.2937" 
            stroke="var(--text-color)" 
            strokeWidth="0.9375" 
            strokeLinecap="round" 
            strokeLinejoin="round"
        />
    </svg>
</div>

                                    
                                </div>
                                <Image src={filter} alt='scheduleReports' width={20} className='cursor-pointer' onClick={heatMapDailogBox} />
                            </div>
                        </div>
                        <div className="relative">
                            {heatMapDataLoading ? (
                                <div className="flex justify-center items-center h-[350px]">
                                    <Spinner />
                                </div>
                            ) : (
                                <>
                                    <div id="chart">
                                        <HeatmapChart
                                            key={heatmapSeriesTeamTrends.length}
                                            heatmapSeriesTeamTrends={heatmapSeriesTeamTrends}
                                            heatmapTeamTrendsOptions={heatmapTeamTrendsOptions} />
                                    </div>
                                    <div className='flex flex-col justify-between pl-[85px] pr-[21px] w-100 mt-[-20px]'>
                                        <div className='flex justify-between items-center w-100 gap-[30px]'>
                                            <div className='flex justify-between items-center w-[50%] gap-[15px]'>
                                                <hr className='w-[48%] bg-black border-2 border-black opacity-100 ' />
                                                <span className='text-[10px] text-color'>AM</span>
                                                <hr className='w-[48%] bg-black border-2 border-black opacity-100' />
                                            </div>
                                            <div className='flex justify-between items-center w-[50%] gap-[15px]'>
                                                <hr className='w-[48%] bg-black border-2 border-black opacity-100' />
                                                <span className='text-[10px] text-color'>PM</span>
                                                <hr className='w-[48%] bg-black border-2 border-black opacity-100' />
                                            </div>
                                        </div>
                                        <div className='flex w-full mt-2'>
                                            {colorMapping[selectedType]?.slice(0, 5).map((color, index) => (
                                                <span key={index} style={{ backgroundColor: color }} className="px-[10%] py-2"></span>
                                            ))}
                                        </div>
                                        <div className='flex justify-between mt-2'>
                                            {labels[selectedType] && (
                                                <>
                                                    <span className='text-[10px] text-color'>{labels[selectedType][0]}</span>
                                                    <span className='text-[10px] text-color'>{labels[selectedType][1]}</span>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                    </div>

                    {openHeatDailogBox && (
                        <div id="static-modal" data-modal-backdrop="static" aria-hidden="true" className="fixed inset-0 z-50  flex justify-center items-center backdrop-brightness-50">
                            <div className="textThemeColor relative p-4 w-[30%] h-[350px]  mt-[60px] mb-[50px] flex flex-col px-6 py-7 bg-white rounded-2xl shadow-2xl content overflow-y-auto">
                                <div className="flex flex-col">
                                    <div className="flex gap-5 justify-between w-full pb-3">
                                        <div className="flex flex-col gap-1">
                                            <span className="button-text-color font-p-large font-bold">View & Filter Report</span>
                                        </div>
                                        <img onClick={closeModalDailog}
                                            loading="lazy"
                                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/b66579019189ae4a3ae29919ebb3a491b29f4a7f44ff330fa3b113707fdc8c36?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                            className="shrink-0 self-start mt-2.5 w-4 aspect-square cursor-pointer"
                                        />
                                    </div>
                                    {/* Data Type */}
                                    <div className='flex flex-col gap-1'>
                                        <span className='text-[14px] font-bold text-[#2B3E50]'>Data Type</span>
                                        <div className='border-1 border-gray-400 rounded-md px-2 py-2 flex justify-between'>
                                            <span className='text-gray-400'>{selectedType}</span>
                                            <img
                                                loading="lazy"
                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/818be7f173f88348a1582162c2bd3502432d5dc948ac14504e501eb7e9ee57d5?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                className="shrink-0 self-start w-5 aspect-square cursor-pointer mt-[4px]"
                                                onClick={dataTypeDropDown}
                                            />
                                        </div>
                                    </div>

                                    {showDataType && (
                                        <div className='border-1 border-gray-400 rounded-md mt-2 bg-white'>
                                            {dataType.map((type, index) => (
                                                <div
                                                    key={index}
                                                    className='px-2 py-1 cursor-pointer hover:bg-gray-200'
                                                    onClick={() => handleDataTypeSelection(type)}
                                                >
                                                    <span className='text-[#2B3E50]'>{type}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* Date Range */}
                                    <div className='flex flex-col gap-1 mt-4'>
                                        <span className='text-[14px] font-bold text-[#2B3E50]'>Date Range</span>
                                        {/* DropDown 1 */}
                                        <div className='border-1 border-gray-400 rounded-md px-2 py-2 flex justify-between'>
                                            <span className='text-gray-400'>{showRollingDateRangeType}</span>
                                            <img
                                                loading="lazy"
                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/818be7f173f88348a1582162c2bd3502432d5dc948ac14504e501eb7e9ee57d5?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                className="shrink-0 self-start w-5 aspect-square cursor-pointer mt-[4px]"
                                                onClick={rollingDateRangeDropDown}
                                            />
                                        </div>

                                        {rollingDateRange && (
                                            <div className='border-1 border-gray-400 rounded-md mt-2 bg-white'>
                                                {rollingDateRangeType.map((type, index) => (
                                                    <div
                                                        key={index}
                                                        className='px-2 py-1 cursor-pointer hover:bg-gray-200'
                                                        onClick={() => rollingDateRangeTypeSelection(type)}
                                                    >
                                                        <span className='text-[#2B3E50]'>{type}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {/* DropDown 2 */}
                                        <div className='border-1 border-gray-400 rounded-md px-2 py-2 flex justify-between mt-2'>
                                            <span className='text-gray-400'>{showLast30DyasText}</span>
                                            <img
                                                loading="lazy"
                                                src="https://cdn.builder.io/api/v1/image/assets/TEMP/818be7f173f88348a1582162c2bd3502432d5dc948ac14504e501eb7e9ee57d5?apiKey=ded84b436c6b4100b72c3ab41f926a6e&"
                                                className="shrink-0 self-start w-5 aspect-square cursor-pointer mt-[4px]"
                                                onClick={last30Days}

                                            />
                                        </div>
                                        {last30Day && (
                                            <div className='border-1 border-gray-400 rounded-md mt-2 bg-white'>
                                                {last30DaysType.map((type, index) => (
                                                    <div
                                                        key={index}
                                                        className='px-2 py-1 cursor-pointer hover:bg-gray-200'
                                                        onClick={() => last30DaysTypeSelection(type)}
                                                    >
                                                        <span className='text-[#2B3E50]'>{type}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
                {/* row 4 */}
                <div className='flex flex-col md:flex-row mt-4 gap-4'>
                    {/* Successful Reservations */}
                    <div className='w-full md:w-[32.33%] shadow-xl rounded-md p-3 dark-card'>
                        <div>
                           
                            <div className='flex flex-col'>
                                <span className="text-color font-p-large font-bold">Successful Reservations </span>
                                <div className='flex justify-between'>
                                    <span className='font-p-small text-color font-thin'>Over a Week</span>
                                    <div className='flex gap-3 font-p-small'>
                                        <span className='flex items-center'>
                                            <div className='w-3 h-3 rounded-full bar-color mr-1'></div>
                                            <span className='bar-color-text'>Success</span>
                                        </span>
                                        <span className='flex items-center'>
                                            <div className='w-3 h-3 rounded-full bg-[#AACAC4] mr-1'></div>
                                            <span className='text-[#AACAC4]'>No shows</span>
                                        </span>
                                    </div>
                                </div>
                            </div>
                            {reservationsSuccessLoading ? (
                                <div className="flex justify-center items-center h-[350px]">
                                    <Spinner />
                                </div>
                            ) : (
                            <DynamicReactApexChart options={interactionSuccessRate} series={interactionSuccessRate.series} type="bar" height={250} />
                            )}
                        </div>
                    </div>
                    {/* Session Rating */}
                    <SessionRating apiData={sessionRatingData} loading={sessionRatingsByRangeLoading}/>
                    {/* Error Type */}
                    <ErrorTypeChart apiData={errorTypeData} loading={errorsByRangeLoading}/>
                </div>

                <div className='flex gap-3 mt-4'>
                    <span className='font-p-small text-color'>Privacy Policy</span>
                    <span className='font-p-small text-color'>Terms of Use</span>
                </div>
            </div>
        </div>
    );

}