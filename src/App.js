import "./App.css";
import Navigation from "./Customer/Components/Navigation/Navigation.jsx";
import Homepage from "./Customer/Pages/Homepage/Homepage.jsx";

function App() {
  return (
    <div className="App">
      <div>Hello E-Commerce</div>
      <Navigation />
      <div>
        <Homepage />
      </div>
    </div>
  );
}

export default App;
