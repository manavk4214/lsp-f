export default function Card(props) {
  return (
    <div className="Card">
      <div className="img_span">
        <img src={props.url} alt="thumbnail" />
      </div>
      <hr />
      <h1>{props.title}</h1>
      <h2>{props.tutor}</h2>
      <button className="card_btn">
        Start Learning
        <span>
          <img
            className="button_icon"
            src="https://img.icons8.com/F5F4EB/right"
            alt="blue search icon"
          ></img>
        </span>
      </button>
    </div>
  );
}
