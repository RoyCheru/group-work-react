function Testimonial({ name, message, rating }) {
  return (
    <div>
      <h5>{name}</h5>
      <p>{message}</p>
      <p>{rating}</p>
    </div>
  );
}

export default Testimonial;
