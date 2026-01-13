import React, { useState, useEffect } from 'react';
import { ApexOptions } from 'apexcharts';
import dynamic from 'next/dynamic';
import SpinnerMin from '@/components/spinner/spinner-min';
import Spinner from '@/components/spinner/spinner';

const DynamicReactApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });

interface ApiData {
    dayOfWeek: number;
    unavailable: number;
    unfulfilled: number;
    redirected: number;
}

interface ErrorTypeChartProps {
    apiData: ApiData[];
    loading: boolean;
}

const ErrorTypeChart: React.FC<ErrorTypeChartProps> = ({ apiData, loading }) => {
    const [errorType, setErrorType] = useState<ApexOptions>({
        series: [
            { name: 'Unfulfilled', data: [] as number[] },
            { name: 'Redirected', data: [] as number[] },
            { name: 'Unavailable', data: [] as number[] }
        ],
        chart: { height: 230, type: 'bar' },
        plotOptions: {
            bar: {
                horizontal: false,
                columnWidth: '50%',
                borderRadius: 5 ,
            }
        },
        grid: { show: false },
        colors: ['var(--color-alt)', '#AACAC4', '#FFB2A4'],
        dataLabels: { enabled: false },
        xaxis: {
            type: 'category',
            categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            labels: { show: true, style: { colors: 'var(--text-color)' } },
        },
        yaxis: { 
            min: 0, 
            max: 100, 
            labels: { show: true, style: { colors: 'var(--text-color)' } } 
        },
        tooltip: {
            x: { format: 'ddd' },
        },
        legend: {
            show: false,
        },
    });

    useEffect(() => {
        if (apiData) {
            const allData = apiData.flatMap(day => [
                day.unavailable,
                day.unfulfilled,
                day.redirected
            ]);
            const maxY = Math.max(...allData);

            const unfulfilledData = apiData.map(day => day.unfulfilled);
            const redirectedData = apiData.map(day => day.redirected);
            const unavailableData = apiData.map(day => day.unavailable);

            setErrorType(prevState => ({
                ...prevState,
                yaxis: { min: 0, max: maxY + 3, labels: { show: true, style: { colors: 'var(--text-color)' } } },
                series: [
                    { name: 'Unfulfilled', data: unfulfilledData },
                    { name: 'Redirected', data: redirectedData },
                    { name: 'Unavailable', data: unavailableData }
                ]
            }));
        }
    }, [apiData]);

    return (
        <div className='w-full md:w-[33.33%] shadow-xl rounded-md dark-card'>
            <div className='p-3'>
                <div className='flex flex-col'>
                    <span className='text-color font-p-large font-bold'>Reservation Issues</span>
                    <span className='font-p-small text-color font-thin'>Week over Week</span>
                    <div className='flex gap-3'>
                        <span className='flex items-center'>
                            <div className='w-3 h-3 rounded-full bg-color-alt mr-1'></div>
                            <span className='text-color text-[14px]'>Unfulfilled</span>
                        </span>
                        <span className='flex items-center'>
                            <div className='w-3 h-3 rounded-full bg-[#AACAC4] mr-1'></div>
                            <span className='text-[#AACAC4] text-[14px]'>Redirected</span>
                        </span>
                        <span className='flex items-center'>
                            <div className='w-3 h-3 rounded-full bg-[#FFB2A4] mr-1'></div>
                            <span className='text-[#FFB2A4] text-[14px]'>Unavailable</span>
                        </span>
                    </div>
                </div>
                <div className="w-full rounded-lg">
                    {loading ? (
                        <div className="flex justify-center items-center h-[350px]">
                            <Spinner />
                        </div>
                    ) : (
                        <DynamicReactApexChart options={errorType} series={errorType.series} type="bar" height={230} />
                    )}
                </div>
            </div>
        </div>
    );
};

export default ErrorTypeChart;