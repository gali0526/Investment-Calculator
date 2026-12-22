import { useState } from 'react';

import Header from './components/Header.jsx';
import UserInput from './components/UserInput.jsx';
import Results from './components/Results.jsx';

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 300,
    expectedReturn: 5.5,
    duration: 12,
  });

  const isValidDuration = userInput.duration >= 1;

  function handleChange(inputName, newValue) {
    setUserInput((previousInput) => ({
      ...previousInput,
      [inputName]: newValue,
    }));
  }

  return (
    <>
      <Header />
      <UserInput userInput={userInput} onChange={handleChange} />
      {!isValidDuration && (
        <p className="center">Please enter a duration of at least 1 year.</p>
      )}
      {isValidDuration && <Results userInput={userInput} />}
    </>
  );
}

export default App;