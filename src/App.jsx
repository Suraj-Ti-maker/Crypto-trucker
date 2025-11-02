import { useEffect, useState } from "react";
import CryptoCard from "./components/CryptoCard";
import CryptoChart from "./components/CryptoChart";
import SearchBar from "./components/SearchBar";

function App() {
  const [coins, setCoins] = useState([]);
  const [selectedCoin, setSelectedCoin] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchData = async () => {
    const res = await fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd"
    );
    const data = await res.json();
    setCoins(data);
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000); // auto refresh every 5 sec
    return () => clearInterval(interval);
  }, []);

  const filteredCoins = coins.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <h1>🚀 Crypto Tracker</h1>

      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <div className="coins-list">
        {filteredCoins.map((coin) => (
          <CryptoCard
            key={coin.id}
            coin={coin}
            onClick={() => setSelectedCoin(coin)}
          />
        ))}
      </div>

      {selectedCoin && <CryptoChart coinId={selectedCoin.id} />}
    </div>
  );
}

export default App;
