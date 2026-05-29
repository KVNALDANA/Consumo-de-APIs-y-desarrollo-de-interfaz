function CardResultado({ item }) {
  return (
    <a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      className="card"
    >
      <img src={item.thumbnail} alt={item.title} />

      <div className="card-content">
        <h3>{item.title}</h3>
        <p>⭐ {item.rating}</p>
        <p>📍 {item.location}</p>
        <p>📝 {item.reviews} opiniones</p>
      </div>
    </a>
  );
}

export default CardResultado;