import React, { useEffect, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { fetchCountriesData } from '../services/api';
import '../css/GraficoMundial.css';

const Map = () => {
    const [data, setData] = useState(null);

     useEffect(() => {
        const getData = async () => {
            const result = await fetchCountriesData();
            setData(result);
        };
        getData();
    }, []);

    const getOption = () => {
        return {
            title: {
                text: 'COVID-19 Worldwide Impact',
                subtext: 'Data from disease.sh',
                left: 'center'
            },
            tooltip: {
                trigger: 'item'
            },
            visualMap: {
                min: 0,
                max: 1000000,
                left: 'left',
                top: 'bottom',
                text: ['High', 'Low'],
                calculable: true
            },
            series: [
                {
                    name: 'COVID-19 Cases',
                    type: 'map',
                    map: 'world',
                    roam: true,
                    data: data ? data.map(item => ({
                        name: item.country,
                        value: item.cases
                    })) : []
                }
            ]
        };
    };

    return (
        <div>
            {data ? (
                <ReactECharts option={getOption()} style={{ height: '600px', width: '100%' }} />
            ) : (
                <p>Cargando esa chingadera de mapa...</p>
            )}
        </div>
    );
};

export default Map;