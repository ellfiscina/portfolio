import React, {Component} from "react";
import TopBar from "./TopBar";
import HomePage from "./HomePage";
import "./App.css";

class App extends Component {
  render() {
    return (
      <div className="App">
        {/* Routing is currently disabled. To re-enable it (react-router v8), import
            { BrowserRouter, Routes, Route } from "react-router" and use:
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <TopBar />
          <Routes>
            <Route path="/" element={<HomePage />} />
          </Routes>
        </BrowserRouter> */}
        <HomePage />
      </div>
    );
  }
}

export default App;
