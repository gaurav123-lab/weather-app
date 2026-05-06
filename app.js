const Apikey=`52c4db29bc69a934e1d2b9ef1c26564a`;

 async function fetchWeatherData(city){
   try{const response= await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${Apikey}`);
   if(!response.ok)
   {
    throw new Error("unable to fetch data");
    
   }
   const data= await response.json();
console.log(data);
updateWeatherUi(data);
   }
   catch(Error){
    console.error(error);
    
   }


  }


const cityName=document.querySelector(".city");
const temp=document.querySelector(".temp");
const wind=document.querySelector(".wind-speed");
const humidity=document.querySelector(".humidity");
const visibility=document.querySelector(".visibility");
const description=document.querySelector(".description-text")
const date=document.querySelector(".date");
const descriptionIcon=document.querySelector(".description i")

function updateWeatherUi(data){
cityName.textContent=data.name;
temp.textContent=`${Math.round(data.main.temp)}`;
wind.textContent=`${data.wind.speed} km/h`;
humidity.textContent=`${data.main.humidity}%`;
visibility.textContent=`${data.visibility/1000} km`;
description.textContent=data.weather[0].description;

const currentDate = new Date();
date.textContent = currentDate.toDateString()
const weatherIconName=getWeatherIcon(data.weather[0].main);
descriptionIcon.innerHTML= `<i class="material-icons">${weatherIconName}</i>`
};

const seachElement=document.querySelector(".search-form");
const inputElement=document.querySelector(".cities-input");

seachElement.addEventListener("submit",function(e)
{e.preventDefault();
const city=inputElement.value;
if(city!=="")
{
fetchWeatherData(city);
inputElement.value="";
}
});

function getWeatherIcon(weatherCondition){
  const iconMap={
   Clear: "wb_sunny",
        Clouds: "wb_cloudy",
        Rain: "umbrella",
        Thunderstorm: "flash_on",
        Drizzle: "grain",
        Snow: "ac_unit",
        Mist: "cloud",
        Smoke: "cloud",
        Haze: "cloud",
        Fog: "cloud",
    };

    return iconMap[weatherCondition] || "help";
  };