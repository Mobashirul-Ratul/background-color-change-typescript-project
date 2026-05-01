const colorsArr :string[] = [
  '#2C3E50',
  '#34495E',
  '#2C2C2C',
  '#616A6B',
  '#4A235A',
  '#2F4F4F',
  '#0E4B5A',
  '#36454F',
  '#2C3E50',
  '#800020',
];

const button = document.getElementById('btn')!;
const colorCode = document.getElementById('color') as HTMLSpanElement;
const body = document.querySelector('#body') as HTMLElement;

function colorChange() {
  let randomIndex:number = Math.floor(Math.random() * colorsArr.length);

  colorCode.innerHTML= colorsArr[randomIndex]!;

  body.style.backgroundColor = colorsArr[randomIndex]!;
}

button.onclick = colorChange;
