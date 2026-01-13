'use client'
import { useEffect, useState } from "react"
import axiosInterceptor from "@/interceptors/axiosInterceptor";
import Card from "@/components/common/Card";
import { Bar, Line } from 'react-chartjs-2';
import 'chart.js/auto'; // Required for Chart.js v3

export default function Page() {
  const [barChartData, setBarChartData] = useState<any>({
    labels: [],
    datasets: [
      {
        label: 'Orders Per Location Today',
        backgroundColor: 'rgba(75,192,192,0.4)',
        borderColor: 'rgba(75,192,192,1)',
        borderWidth: 1,
        hoverBackgroundColor: 'rgba(75,192,192,0.6)',
        hoverBorderColor: 'rgba(75,192,192,1)',
        data: [],
      },
    ],
  });
  const [lineChartData, setLineChartData] = useState<any>({
    labels: [],
    datasets: [
      {
        label: 'Orders Per Day (Last 7 Days)',
        fill: false,
        lineTension: 0.1,
        backgroundColor: 'rgba(75,192,192,0.4)',
        borderColor: 'rgba(75,192,192,1)',
        borderCapStyle: 'butt',
        borderDash: [],
        borderDashOffset: 0.0,
        borderJoinStyle: 'miter',
        pointBorderColor: 'rgba(75,192,192,1)',
        pointBackgroundColor: '#fff',
        pointBorderWidth: 1,
        pointHoverRadius: 5,
        pointHoverBackgroundColor: 'rgba(75,192,192,1)',
        pointHoverBorderColor: 'rgba(220,220,220,1)',
        pointHoverBorderWidth: 2,
        pointRadius: 1,
        pointHitRadius: 10,
        data: [],
      },
    ],
  });
  const [cardData, setCardData] = useState<any>([
    { text: 'Number Of Orders', title: '0' },
    { text: 'Top Orders Location', title: 'NAN' },
    { text: 'Number of Conversations', title: '0' },
    { text: 'Number Of New Customers', title: '0' }
  ])

  useEffect(() => {
    getDashboardDetails();
  }, []);

  async function getDashboardDetails() {
    const dRef = await axiosInterceptor.get("getDashboard");
    setCardData([
      { text: 'Number Of Orders', title: dRef.data.totalOrders },
      { text: 'Top Orders Location', title: `${dRef.data.topOrderLocation[0].name} (${dRef.data.topOrderLocation[0].order})` },
      { text: 'Number of Conversations', title: dRef.data.totalConversation },
      { text: 'Number Of New Customers', title: dRef.data.totalNewCustomer }
    ]);
    const labels = dRef.data.orderPerDayLastSevenDays.map((item: any) => item.OrderDate);
    const data = dRef.data.orderPerDayLastSevenDays.map((item: any) => item.OrderCount);

    setLineChartData({
      ...lineChartData,
      labels: labels,
      datasets: [{
        ...lineChartData.datasets[0],
        data: data,
      }]
    });
    console.log(dRef.data.ordersLocation.map((item: any) => item.name))
    setBarChartData({
      ...barChartData,
      labels: dRef.data.ordersLocation.map((item: any) => item.name),
      datasets: [{
        ...barChartData.datasets[0],
        data: dRef.data.ordersLocation.map((item: any) => item.order),
      }]
    });
  }

  return (
    <>
      <div className="container">
        <div className="row pt-5">
          {cardData.map((card: any, index: number) => (
            <Card key={index} text={card.text} title={card.title} />
          ))}
        </div>
        <div className="row">
          <div className="col-xs-12 col-sm-6">
            <div className="chart-container" style={{ position: 'relative', height: '40vh', width: '80vw' }}>
              <Bar data={barChartData} />
            </div>
          </div>
          <div className="col-xs-12 col-sm-6">
            <div className="chart-container" style={{ position: 'relative', height: '40vh', width: '80vw' }}>
              <Line data={lineChartData} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
