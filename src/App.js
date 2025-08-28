import "./styles.css";
import React, { useEffect, useState } from "react";

function MyComponent() {
  const [body, setData] = useState(null);
  const [error, setError] = useState(null);
  const flagURL =
    "https://wgg522pwivhvi5gqsn675gth3q0otdja.lambda-url.us-east-1.on.aws/636172";
  useEffect(() => {
    fetch(flagURL)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.text();
      })
      .then((body) => setData(body))
      .catch((error) => setError(error));
  }, []);

  if (error) return <div>Error: {error.message}</div>;
  if (!body) return <div>Loading...</div>;

  const TypingList = ({ inputText, speed = 100 }) => {
    const [typed, setTyped] = useState([]);

    useEffect(() => {
      let index = -2;

      const interval = setInterval(() => {
        setTyped((prev) => [...prev, inputText[index]]);
        index++;

        if (index === inputText.length) {
          clearInterval(interval);
        }
      }, speed);

      return () => clearInterval(interval);
    }, [inputText, speed]);

    return (
      <ul style={{ display: "flex", listStyle: "none" }}>
        {typed.map((char, i) => (
          <li key={i}>{char}</li>
        ))}
      </ul>
    );
  };
  return (
    <div>
      <TypingList inputText={body} speed="500" />
    </div>
  );
}

export default MyComponent;
