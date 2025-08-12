import React, { useEffect, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { fetchHistoricalData } from '../services/api';
import '../css/GraficoHistorico.css';



const HistoryGraph = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getData = async () => {
            const historicalData = await fetchHistoricalData();
            setData(historicalData);
            setLoading(false);
        };
        getData();
    }, []);

    const getOption = () => {
        return {
            title: {
                text: 'Historico de Casos de COVID-19',
            },
            tooltip: {
                trigger: 'axis',
            },
            xAxis: {
                type: 'category',
                data: data.map(entry => entry.date),
            },
            yAxis: {
                type: 'value',
            },
            series: [
                {
                    name: 'Cases',
                    type: 'line',
                    data: data.map(entry => entry.cases),
                },
                {
                    name: 'Deaths',
                    type: 'line',
                    data: data.map(entry => entry.deaths),
                },
            ],
        };
    };

    if (loading) {
        return <div>Un seguno weon...</div>;
    }

    return <ReactECharts option={getOption()} />;
};

export default HistoryGraph;