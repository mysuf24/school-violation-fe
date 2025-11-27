





export function formatCurrency(
  amount: number | string,
  decimalPlaces: number = 2,
): string {
  let numberAmount: number;

  
  
  if (typeof amount === "string") {
    
    const sanitizedAmount = amount.replace(/[^\d,-]/g, "").replace(",", "."); 
    numberAmount = Number(sanitizedAmount);
    if (isNaN(numberAmount)) {
      return "Rp 0.00"; 
    }
  } else if (typeof amount === "number") {
    numberAmount = amount;
  } else {
    return "Rp 0.00";
  }

  
  const negative = numberAmount < 0;
  const absoluteValue = Math.abs(numberAmount);

  
  const formattedNumber = absoluteValue.toFixed(decimalPlaces);

  
  const [integerPart, decimalPart] = formattedNumber.split(".");

  
  const integerFormatted = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  
  let result = `Rp ${integerFormatted}`;
  if (decimalPlaces > 0) {
    result += `,${decimalPart}`;
  }
  return negative ? `-${result}` : result;
}
