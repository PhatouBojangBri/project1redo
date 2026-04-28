const currencyFirstE1 = document.getElementById("currency-first")

const worthFirstE1 = document.getElementById("worth-first")

const currencySecondE1 = document.getElementById("currency-second")

const worthSecondE1 = document.getElementById("worth-second")

const exchangeRateElementE1 = document.getElementById("exchange-rate")
updateRate()
function updateRate(){
    fetch(`https://v6.exchangerate-api.com/v6/dca51a8f7b6284acbb8fa9a6/latest/${currencyFirstE1.value}`).then((res)=>res.json()).then((data)=>{
      const  rate = data.conversion_rates[currencySecondE1.value];
      console.log(rate);
      exchangeRateElementE1.innerText = `1 ${currencyFirstE1.value}=${rate +" "+currencySecondE1.value}`;

      worthSecondE1.value = (worthFirstE1 * rate)
      
    })
      
         
        
       
   
    
}

currencyFirstE1.addEventListener("change", updateRate)

currencySecondE1.addEventListener("change", updateRate)

worthFirstE1.addEventListener("input", updateRate)


