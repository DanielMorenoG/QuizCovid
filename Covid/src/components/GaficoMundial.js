import React, { useEffect, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { fetchWorldwideData } from '../services/api';
import '../css/GraficoMundial.css';


const WorldwideGraph = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getData = async () => {
            const result = await fetchWorldwideData();
            setData(result);
            setLoading(false);
        };
        getData();
    }, []);

    const getOption = () => {
        return {
            title: {
                text: 'Estadisticas Mundiales del COVID-19',
            },
            tooltip: {},
            xAxis: {
                type: 'category',
                data: data ? data.map(item => item.date) : [],
            },
            yAxis: {
                type: 'value',
            },
            series: [
                {
                    name: 'Cases',
                    type: 'line',
                    data: data ? data.map(item => item.cases) : [],
                },
                {
                    name: 'Deaths',
                    type: 'line',
                    data: data ? data.map(item => item.deaths) : [],
                },
                {
                    name: 'Recovered',
                    type: 'line',
                    data: data ? data.map(item => item.recovered) : [],
                },
            ],
        };
    };

    if (loading) {
        return <div>Cargando mi chamo...</div>;
    }

    return <ReactECharts option={getOption()} />;
};

export default WorldwideGraph;