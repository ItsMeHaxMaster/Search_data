import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [data, setData] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [inputs, setInputs] = useState({});
  const url = "https://retoolapi.dev/UIzSww/data";

  const filteredData = data.filter((item) => {
    const checks = [];

    if (inputs.name) {
      checks.push(item.name.toLowerCase().includes(inputValue.toLowerCase()));
    }
    if (inputs.email) {
      checks.push(item.email.toLowerCase().includes(inputValue.toLowerCase()));
    }
    if (inputs.interest) {
      checks.push(
        item.interest.toLowerCase().includes(inputValue.toLowerCase())
      );
    }
    if (inputs.id) {
      checks.push(item.id.toString().includes(inputValue));
    }

    // If no checkboxes are selected, show all items
    if (checks.length === 0) {
      checks.push(item.name.toLowerCase().includes(inputValue.toLowerCase()));
      checks.push(item.email.toLowerCase().includes(inputValue.toLowerCase()));
      checks.push(
        item.interest.toLowerCase().includes(inputValue.toLowerCase())
      );
      checks.push(item.id.toString().includes(inputValue));
    }

    // Return true if any of the checked fields match
    return checks.some((check) => check);
  });

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  const handleChange = (e) => {
    const target = e.target;
    const value = target.type === "checkbox" ? target.checked : target.value;
    const name = target.name;
    setInputs((values) => ({ ...values, [name]: value }));
  };

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await axios.get(url);
        setData(response.data);
      } catch (error) {
        console.error("There was an error fetching the data!", error);
      }
    };
    getData();
  }, []);

  return (
    <>
      <div className="container">
        <h3>SearchBox</h3>
        <input
          type="text"
          className="search-input"
          placeholder="Search here..."
          value={inputValue}
          onChange={handleInputChange}
        />
        <div className="checkbox-container">
          <div className="checkbox-item">
            <input
              type="checkbox"
              name="id"
              id="id"
              checked={inputs.id || false}
              onChange={handleChange}
            />
            <label htmlFor="id">ID</label>
          </div>
          <div className="checkbox-item">
            <input
              type="checkbox"
              name="name"
              id="name"
              checked={inputs.name || false}
              onChange={handleChange}
            />
            <label htmlFor="name">Name</label>
          </div>
          <div className="checkbox-item">
            <input
              type="checkbox"
              name="email"
              id="email"
              checked={inputs.email || false}
              onChange={handleChange}
            />
            <label htmlFor="email">Email</label>
          </div>
          <div className="checkbox-item">
            <input
              type="checkbox"
              name="interest"
              id="interest"
              checked={inputs.interest || false}
              onChange={handleChange}
            />
            <label htmlFor="interest">Interest</label>
          </div>
        </div>
      </div>
      <div className="results-container">
        <pre>{JSON.stringify(filteredData, null, 2)}</pre>
      </div>
    </>
  );
}

export default App;
