import React, { useEffect, useState } from 'react';
import Map from './components/Mapa';
import HistoryGraph from './components/GraficosHistoricos';
import WorldwideGraph from './components/GaficoMundial';
import USAGraph from './components/GraficoUSA';
import { fetchHistoricalData, fetchWorldwideData, fetchUSAData } from './services/api';
import './App.css';

const App = () => {
    const [historicalData, setHistoricalData] = useState(null);
    const [worldwideData, setWorldwideData] = useState(null);
    const [usaData, setUSAData] = useState(null);

    useEffect(() => {
        const getData = async () => {
            const historical = await fetchHistoricalData();
            const worldwide = await fetchWorldwideData();
            const usa = await fetchUSAData();

            setHistoricalData(historical);
            setWorldwideData(worldwide);
            setUSAData(usa);
        };

        getData();
    }, []);

    return (
        <div>
    

        <div>
            <h1>MAPA ESTATICO DEL COVID 19</h1>
            <Map />
            <HistoryGraph />
            <WorldwideGraph />
            <USAGraph />
        </div>
        </div>
    );
};

export default App;