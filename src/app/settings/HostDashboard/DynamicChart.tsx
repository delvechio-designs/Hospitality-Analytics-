import React, { useEffect, useState } from 'react';
import axios from 'axios';
import dynamic from 'next/dynamic';
import { ApexOptions } from 'apexcharts';
import moment from 'moment';
import axiosInterceptor from '@/interceptors/axiosInterceptor';
import '../../theme.scss';
import '../../globals.css';


interface ApiResponse {
    nrTotalInquiries: number[];
    reservationsBooked: number[];
    categories: string[];
}

interface ChartData {
    name: string;
    data: number[];
    color: string;
}

interface ChartOptions {
    series: ChartData[];
    options: ApexOptions;
}

interface DynamicChartProps {
    viewMode: 'Weekly' | 'Monthly' | 'Daily';
    venueId: string;
}

const DynamicChart = dynamic(() => import('react-apexcharts'), { ssr: false });

const groupData = (categories: string[], data: number[], mode: 'Weekly' | 'Monthly' | 'Daily') => {
    const groupedData: { [key: string]: number } = {};

    categories.forEach((date, index) => {
        let key: string;

        if (mode === 'Weekly') {
            key = moment(date).startOf('isoWeek').format('YYYY-MM-DD'); // Group by week start
        } else if (mode === 'Monthly') {
            key = moment(date).startOf('month').format('YYYY-MM-DD'); // Group by month start
        } else {
            key = moment(date).format('YYYY-MM-DD'); // Keep as-is for Daily
        }

        if (!groupedData[key]) {
            groupedData[key] = 0;
        }
        groupedData[key] += data[index];
    });

    return Object.entries(groupedData).map(([key, value]) => ({ key, value }));
};

const filterLast30DaysData = (categories: string[], data: number[]) => {
    const today = moment();
    const past30Days = Array.from({ length: 30 }, (_, i) =>
        today.clone().subtract(i, 'days').format('YYYY-MM-DD') 
    ).reverse();

    const filteredData = past30Days.map(day => {
        const index = categories.indexOf(day + 'T00:00:00.000Z');
        return index !== -1 ? data[index] : 0;
    });

    return { categories: past30Days, data: filteredData };
};

const DynamicChartComponent: React.FC<DynamicChartProps> = ({ viewMode, venueId }) => {
    const [chartOptions, setChartOptions] = useState<ChartOptions>({
        series: [],
        options: {
            chart: {
                height: "100%",
                type: "area",
                dropShadow: {
                    enabled: false,
                },
                toolbar: {
                    show: false,
                },
            },
            tooltip: {
                enabled: true,
                x: {
                    show: true,
                },
            },
            legend: {
                show: false,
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
                width: 6,
            },
            grid: {
                show: false,
                strokeDashArray: 4,
                padding: {
                    left: 2,
                    right: 2,
                    top: 0,
                },
            },
            xaxis: {
                categories: [],
                labels: {
                    show: true,
                    style: {
                        colors: "var(--text-color)",
                        fontSize: "12px",
                    },

                },
                axisBorder: {
                    show: true,
                    color: "var(--text-color)",
                },
                axisTicks: {
                    show: true,
                    color: "var(--text-color)",
                },
            },
            yaxis: {
                show: true,
                labels: {
                    formatter: function (value: any) {
                        return value >= 1000 ? (value / 1000).toFixed(2) + 'K' : value;
                    },
                    style: {
                        colors: "var(--text-color)",
                        fontSize: "12px",
                    },
                },
            },
        },
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                if (!venueId) {
                    venueId = '';
                }
                const response = await axiosInterceptor(`ChartOrders?range=${viewMode}&venueId=${venueId}`);
                const data: ApiResponse = response.data.data;

                let nrTotalInquiriesGrouped = groupData(data.categories, data.nrTotalInquiries, viewMode);
                let reservationsBookedGrouped = groupData(data.categories, data.reservationsBooked, viewMode);

                let keys = nrTotalInquiriesGrouped.map(item => item.key);
                let nrTotalInquiries = nrTotalInquiriesGrouped.map(item => item.value);
                let reservationsBooked = reservationsBookedGrouped.map(item => item.value);

                console.log("Keys:", keys.length);
                console.log("Total Calls:", nrTotalInquiries.length);
                console.log("Covers Booked:", reservationsBooked.length);

                setChartOptions(prevOptions => ({
                    ...prevOptions,
                    series: [
                        {
                            name: "Total Calls",
                            data: nrTotalInquiries,
                            color: "var(--graph-color)",
                        },
                        {
                            name: "Covers Booked",
                            data: reservationsBooked,
                            color: "var(--caller-type-graph-new)",
                        },
                    ],
                    options: {
                        ...prevOptions.options,
                        xaxis: {
                            ...prevOptions.options.xaxis,
                            type: "datetime", 
                            categories: keys,
                            labels: {
                                formatter: (value) => moment(value).format("MMM DD, YYYY"), // ✅ Format for readability
                            },
                        },
                        tooltip: {
                            x: {
                                format: "MMM dd, yyyy", // ✅ Ensures the tooltip displays correctly
                            },
                        }
                    },
                }));
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchData();
    }, [viewMode, venueId]);

    return (
        <DynamicChart
            options={chartOptions.options}
            series={chartOptions.series}
            type="area"
            height="200"
        />
    );
};

export default DynamicChartComponent;
