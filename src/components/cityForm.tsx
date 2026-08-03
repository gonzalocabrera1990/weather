import { City } from "country-state-city";
import { Countries, getCountryStates } from '../shared/customData';

import { useEffect, useState } from "react";
import Select from "react-select";
import { getBackgroundImageUrl } from '../shared/libs'
import { getWeatherAPI } from '../services/weatherService'
import { useLocalStorage, SearchForm } from "../hooks/useLocalStorage";


import Weather from './weather'
import { Loading } from "./loading";

type countryOption = {
  value: {
    latitude: string;
    longitude: string;
    isoCode: string;
  };
  label: string;
} | null;

type stateOption = {
  value: {
    name: string,
    stateCode: string,
    countryCode: string,
    latitude: string,
    longitude: string
  };
  label: string;
} | null;

type cityOption = {
  value: {
    latitude: string;
    longitude: string;
    countryCode: string;
    name: string;
    stateCode: string;
  };
  label: string;
} | null;

type Error = {
  error: {
    code: number;
    message: string;
  };
} | null;

const optionsCountry = Countries.map((country) => ({
  value: {
    latitude: country.latitude,
    longitude: country.longitude,
    isoCode: country.isoCode,
  },
  label: country.name,
}));

function CityPicker() {
  const [selectedCountry, setSelectedCountry] = useState<countryOption>(null);
  const [selectedState, setSelectedState] = useState<stateOption>(null);
  const [selectedCity, setSelectedCity] = useState<cityOption>(null);
  const [weather, setWeather] = useState<any>(null)
  const [backgroundImg, setBackgroundImg] = useState<any>(null)
  const [hours, setHours] = useState<any>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<Error>(null)
  const { value, save, remove } = useLocalStorage<SearchForm>("weather-search");

  useEffect(()=>{
    setLoading(true)
    let storage_info = value
    if(storage_info){
      calculateWeather(storage_info.lat, storage_info.lon)
      return
    }
    setLoading(false)
  }, [])

  const handleSelectedCountry = (option: any) => {
    setSelectedCountry(option);
    setSelectedState(null)
    setSelectedCity(null);
  };
  const handleSelectedState = (option: any) => {
    setSelectedState(option);
    setSelectedCity(null);
  };
  const handleSelectedCity = (option: any) => {
    setSelectedCity(option);
  };
  const calculateWeather = (lat: string, long: string) => {
    setLoading(true);
    getWeatherAPI(lat, long)
      .then((info: any) => {
        setWeather(info)
        let hour = info.current.last_updated.split(' ')[1].split(':')[0] * 1
        let getArrayResult = info.forecast.forecastday[0].hour.slice(hour)
        let otherday = info.forecast.forecastday[1].hour.slice(0, (hour))
        let concatHours = getArrayResult.concat(otherday)
        setHours(concatHours)
        const back = info.forecast.forecastday[0].astro
        const sunrise = back.sunrise.split(':')[0] * 1
        const sunset = (back.sunset.split(':')[0] * 1) + 12
        const time = info.current.last_updated.split(' ')[1].split(':')[0] * 1

        const conditionText = info.current?.condition?.text || '';
        if (time > (sunrise + 1) && time < sunset) {
          setBackgroundImg(getBackgroundImageUrl('dia', conditionText))
        } else if (time < sunrise || time > (sunset + 1)) {
          setBackgroundImg(getBackgroundImageUrl('noche', conditionText))
        } else if (time == sunset || time == (sunset + 1)) {
          setBackgroundImg(getBackgroundImageUrl('atardecer', conditionText))
        } else if (time == sunrise || time == (sunrise + 1)) {
          setBackgroundImg(getBackgroundImageUrl('amanecer', conditionText))
        } else {
          setBackgroundImg(getBackgroundImageUrl('dia', conditionText))
        }
      })
      .catch(error => {
        setError(error)
        setWeather(null)
      })
      .finally(() => {
        setLoading(false)
      })
  }
  const clean = () => {
    remove()
    setWeather(null)
    setHours(null)
  }
  if (loading) {
    return <Loading />
  }
if (error) {
  return (
    <div className="error-banner-comtainer">
    <div className="error-banner" role="alert">
      <div className="error-banner__icon">
        <span className="bi bi-geo-alt-fill"></span>
      </div>

      <div className="error-banner__body">
        <span className="error-banner__badge">Error</span>

        <h3>No pudimos encontrar la ubicación</h3>

        <p>La ubicación ingresada no existe o no fue encontrada. </p>
      </div>

      <button
        className="error-banner__close"
        onClick={() => setError(null)}
        aria-label="Cerrar mensaje"
      >
        <span className="bi bi-x-lg"></span>
      </button>
    </div>
    </div>
  );
}
  if (weather) {
    return (
      <Weather weather={weather} hours={hours} clean={clean} calculateWeather={calculateWeather} backgroundImg={backgroundImg} save={save} value={value} remove={remove} />
    )
  } else {
    return (
      <div className="selected-form">
        <span className="selected-title" >Elegi el lugar o la zona que quieres saber el pronostico del tiempo.</span>
        <div className="selected-item selected-country">
          <div className="forms-title">
            <label htmlFor="country">Country</label>
          </div>
          <Select
            className="text-black"
            value={selectedCountry}
            onChange={handleSelectedCountry}
            options={optionsCountry}
            maxMenuHeight={250}
          />

          {
            selectedCountry && (
              <div className="item-info" >
                <span>{selectedCountry?.label} </span>
                <button onClick={() => calculateWeather(selectedCountry.value.latitude, selectedCountry.value.longitude)}>Weather</button>
              </div>
            )
          }
        </div>

        {
          selectedCountry &&
          <div className="selected-item selected-state">
            <div className="">
              <div className="forms-title">
                <label htmlFor="country">State</label>
              </div>
              <Select
                className="text-black"
                value={selectedState}
                onChange={handleSelectedState}
                maxMenuHeight={180}
                options={getCountryStates(
                  selectedCountry.value.isoCode
                )?.map((state) => ({
                  value: {
                    latitude: state.latitude!,
                    longitude: state.longitude!,
                    countryCode: state.countryCode,
                    name: state.name,
                    stateCode: state.isoCode,
                  },
                  label: state.name,
                }))}
              />
              {
                selectedState && (
                  <div className="item-info" >
                    <span>{selectedCountry?.label}, {selectedState?.label}</span>
                    <button onClick={() => calculateWeather(selectedState.value.latitude, selectedState.value.longitude)}>Weather</button>
                  </div>
                )
              }
            </div>
          </div>
        }
        {selectedState &&
          <div className="selected-item selected-city">
            <div >
              <div className="forms-title">
                <label htmlFor="country">City</label>
              </div>
              <Select
                className="text-black"
                value={selectedCity}
                onChange={handleSelectedCity}
                maxMenuHeight={250}
                menuPlacement="top"
                options={City.getCitiesOfState(selectedCountry?.value.isoCode!, selectedState!.value.stateCode)?.map((city) => ({
                  value: {
                    latitude: city.latitude!,
                    longitude: city.longitude!,
                    countryCode: city.countryCode,
                    name: city.name,
                    stateCode: city.stateCode
                  },
                  label: city.name,
                }))}
              />
            </div>
            {
              selectedCity && (
                <div className="item-info">
                  <span>{selectedCountry?.label}, {selectedState?.label}, {selectedCity?.label}</span>
                  <button onClick={() => calculateWeather(selectedCity.value.latitude, selectedCity.value.longitude)}>Weather</button>
                </div>
              )
            }
          </div>
        }

      </div>
    );
  }
}

export default CityPicker;
