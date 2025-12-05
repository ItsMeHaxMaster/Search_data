# Search Data App

A modern React application for searching and filtering data from an API with an intuitive interface.

## Features

- **Real-time Search**: Search across multiple fields (ID, Name, Email, Interest)
- **Filter Checkboxes**: Select which fields to search in
- **Beautiful UI**: Modern gradient design with smooth animations
- **Responsive**: Works on desktop and mobile devices

## Tech Stack

- React 18
- Axios for API calls
- Vite for fast development
- CSS3 for styling

## Installation

1. Clone the repository:

```bash
git clone https://github.com/ItsMeHaxMaster/Search_data.git
cd Search_data
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

1. **Search**: Type in the search box to filter results
2. **Filter by Field**: Check/uncheck the checkboxes (ID, Name, Email, Interest) to search in specific fields
3. **View Results**: Filtered data displays below in JSON format

## API

The app fetches data from: `https://retoolapi.dev/UIzSww/data`

## Project Structure

```
Search_data/
├── src/
│   ├── App.jsx          # Main component
│   ├── App.css          # Styles
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## License

MIT
