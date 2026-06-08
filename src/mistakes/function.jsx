//prompt: Give me a react component takes a list of numbers and returns only the even ones.
//It works for the happy path.


function App() {
  const numbers = [1, 2, 3, 4, 5, 6];
  const evenNumbers = getEvenNumbers(numbers);

  return (
    <div>
      {evenNumbers.map((number) => (
        <p key={number}>{number}</p>
      ))}
    </div>
  );
}
