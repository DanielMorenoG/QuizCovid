# COVID-19 Statistical Map

This project is a React application that visualizes the impact of COVID-19 through various statistical graphs and a map. It utilizes Apache Echarts for rendering the data in an interactive and informative manner.

## Project Structure

- **src/components**: Contains the React components for displaying the COVID-19 data.
  - `Map.tsx`: Renders the statistical map of COVID-19 impact.
  - `HistoryGraph.tsx`: Displays historical COVID-19 data in a graph format.
  - `WorldwideGraph.tsx`: Visualizes worldwide COVID-19 statistics.
  - `USAGraph.tsx`: Shows COVID-19 statistics specifically for the USA.

- **src/services**: Contains the API service for fetching COVID-19 data.
  - `api.ts`: Exports functions to retrieve historical, worldwide, and USA-specific data from the COVID-19 API.

- **src/types**: Contains TypeScript interfaces and types for type safety.
  - `index.ts`: Exports interfaces used throughout the project.

- **src/App.tsx**: The main application component that integrates all graphs and the map.

- **public/index.html**: The main HTML file that serves the React application.

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd covid19-statistical-map
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Start the development server:
   ```
   npm start
   ```

5. Open your browser and go to `http://localhost:3000` to view the application.

## Usage

The application provides a comprehensive view of COVID-19 statistics, including:
- A map visualizing the impact of COVID-19 globally.
- Historical data trends through graphs.
- Worldwide statistics for COVID-19.
- Specific statistics for the USA.

## Data Source

The data is fetched from the COVID-19 API available at [disease.sh](https://disease.sh/). This API provides up-to-date information on COVID-19 cases, deaths, and recoveries worldwide.

## License

This project is licensed under the MIT License.