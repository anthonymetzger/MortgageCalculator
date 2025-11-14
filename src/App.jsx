import './App.css';

import { useState } from 'react';



function App() {
  let [balance, setBalance] = useState('');
  let [rate, setRate] = useState('');
  let [term, setTerm] = useState(15);
  let [output, setOutput] = useState('');
  // function calculate(balance, rate, term){
  //   let amountOfPayments = term * 12;
  //   let top = rate * Math.pow((1 + rate), amountOfPayments);
  //   let bottom = Math.pow((1 + rate), amountOfPayments) - 1;
  //   let monthlyPayment = balance * (top / bottom);
  //   console.log(monthlyPayment);
  //   return monthlyPayment;
  // } 
  function calculate(balance, rate, term) {
    let amountOfPayments = term * 12;
    let monthlyRate = rate / 100 / 12;
    let top = monthlyRate * Math.pow(1 + monthlyRate, amountOfPayments);
    let bottom = Math.pow(1 + monthlyRate, amountOfPayments) - 1;
    let monthlyPayment = balance * (top / bottom);
    console.log("before parseFloat " + monthlyPayment.toFixed(2));
    monthlyPayment = parseFloat(monthlyPayment.toFixed(2));
    return `$${monthlyPayment} is your payment`;
}
  
  return (
    <>
    
    <div class="main-container">
      <h1>Mortgage Calculator</h1>
      <div class="sub-main">
        <div class="inputDiv">
          <input class="inputStyle" placeholder='Morgage Amount' onChange={(b) => setBalance(b.target.value)}  value = {balance} data-testid = "balance" type = "number"></input>
          <input class="inputStyle" placeholder='Rate %' onChange={(r) => setRate(r.target.value)} value = {rate} data-testid = "rate" type = "number" step = "0.01"></input>
          <div class="termStyle">
            <h3>Term (years)</h3>
            <select class="term" onChange={(t) => setTerm(t.target.value)} value = {term} data-testid = "term">
        
              <option value = "15" >15</option>
              <option value = "30" >30</option>
            </select>
          </div>
        </div>
      <button class="buttons" onClick={(s) => setOutput(calculate(balance, rate, term))} data-testid = "submit">Calculate</button>
      <div id = "output" data-testid = "output">
      </div>
        
      </div>
    </div>
      

    </>
  );
}



export default App
