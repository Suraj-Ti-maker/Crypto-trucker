function CryptoCard({ coin, onClick }) {
  return (
    <div className="coin-card" onClick={onClick}>
      <img src={coin.image} alt={coin.name} />
      <h3>{coin.name}</h3>
      <p>💵 ${coin.current_price.toLocaleString()}</p>
      <p
        style={{ color: coin.price_change_percentage_24h > 0 ? "lime" : "red" }}
      >
        {coin.price_change_percentage_24h.toFixed(2)}%
      </p>
    </div>
  );
}
export default CryptoCard;
