import React, { useEffect, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { fetchUSAData } from '../services/api';
import '../css/GraficoUSA.css'; 

const USAGraph = () => {
    const [data, setData] = useState(null);

    useEffect(() => {
        const getData = async () => {
            const result = await fetchUSAData();
            setData(result);
        };
        getData();
    }, []);

    const getOption = () => {
        return {
            title: {
                text: 'Estadisticas de COVID-19 en USA',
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
            ],
        };
    };

    return (
        <div>
            {data ? (
                <ReactECharts option={getOption()} />
            ) : (
                <p>Cargando Emigrante de Mid...</p>
            )}
        </div>
    );
};

export default USAGraph;