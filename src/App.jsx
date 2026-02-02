import { Routes, Route, Link } from "react-router-dom";
import {
  Practice1,
  Practice2,
  Practice3,
  Practice4,
  Practice5,
  Practice6,
  Practice7,
  Practice8,
  Practice9,
  Practice10,
  Example1,
  Example2,
  Example3,
  Example4,
  Example5,
  Example6,
  Example7,
  Example8,
  Example9,
  Example10,
} from "./pages";
import "./App.css";

function Home() {
  return (
    <div className="home">
      <section className="section">
        <h2>Examples</h2>
        <p>Exemplos de referência:</p>
        <nav className="nav-grid">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
            <Link key={`example${num}`} to={`/example${num}`} className="nav-link">
              Example {num}
            </Link>
          ))}
        </nav>
      </section>

      <section className="section">
        <h2>Coding Practice</h2>
        <p>Selecione uma prática para começar:</p>
        <nav className="nav-grid">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
            <Link key={num} to={`/practice${num}`} className="nav-link">
              Practice {num}
            </Link>
          ))}
        </nav>
      </section>
    </div>
  );
}

function App() {
  return (
    <div className="app">
      <header className="header">
        <Link to="/" className="logo-link">
          Coding Practice
        </Link>
      </header>
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/example1" element={<Example1 />} />
          <Route path="/example2" element={<Example2 />} />
          <Route path="/example3" element={<Example3 />} />
          <Route path="/example4" element={<Example4 />} />
          <Route path="/example5" element={<Example5 />} />
          <Route path="/example6" element={<Example6 />} />
          <Route path="/example7" element={<Example7 />} />
          <Route path="/example8" element={<Example8 />} />
          <Route path="/example9" element={<Example9 />} />
          <Route path="/example10" element={<Example10 />} />
          <Route path="/practice1" element={<Practice1 />} />
          <Route path="/practice2" element={<Practice2 />} />
          <Route path="/practice3" element={<Practice3 />} />
          <Route path="/practice4" element={<Practice4 />} />
          <Route path="/practice5" element={<Practice5 />} />
          <Route path="/practice6" element={<Practice6 />} />
          <Route path="/practice7" element={<Practice7 />} />
          <Route path="/practice8" element={<Practice8 />} />
          <Route path="/practice9" element={<Practice9 />} />
          <Route path="/practice10" element={<Practice10 />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
