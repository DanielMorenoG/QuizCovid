import axios from 'axios';

const API_URL = 'https://disease.sh/v3/covid-19';

export const fetchHistoricalData = async () => {
    try {
        const response = await axios.get(`${API_URL}/historical/all?lastdays=all`);
        const { cases, deaths, recovered } = response.data;
        return Object.keys(cases).map(date => ({
            date,
            cases: cases[date],
            deaths: deaths[date],
            recovered: recovered[date]
        }));
    } catch (error) {
        console.error('Error fetching historical data:', error);
        throw error;
    }
};

export const fetchWorldwideData = async () => {
    try {
        const response = await axios.get(`${API_URL}/historical/all?lastdays=all`);
        const { cases, deaths, recovered } = response.data;
        return Object.keys(cases).map(date => ({
            date,
            cases: cases[date],
            deaths: deaths[date],
            recovered: recovered[date]
        }));
    } catch (error) {
        console.error('Error al obtener datos de todo el mundo:', error);
        throw error;
    }
};

export const fetchUSAData = async () => {
    try {
        const response = await axios.get(`${API_URL}/historical/USA?lastdays=all`);
        const { cases, deaths, recovered } = response.data.timeline;
        return Object.keys(cases).map(date => ({
            date,
            cases: cases[date],
            deaths: deaths[date],
            recovered: recovered[date]
        }));
    } catch (error) {
        console.error('Error al obtener datos de USA:', error);
        throw error;
    }
};
export const fetchCountriesData = async () => {
    try {
        const response = await axios.get(`${API_URL}/countries`);
        return response.data.map(item => ({
            country: item.country,
            cases: item.cases
        }));
    } catch (error) {
        console.error('Error al obtener los datos de los países: ', error);
        throw error;
    }
};