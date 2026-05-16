import Categories from "./components/Categories";
import Header from "./components/Header";
import Hero from "./components/Hero";
import PromoCards from "./components/PromoCards";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <Hero />
      <Categories />
      <PromoCards />
    </div>
  );
}

export default App;