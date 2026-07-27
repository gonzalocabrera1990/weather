import { Country, State } from "country-state-city";
const rawListA = Country.getAllCountries();

type ElementoA = typeof rawListA[number];
const isoCode = "FK";
const ISMVS = { "name": "Islas Malvinas", "isoCode": "IM", "countryCode": "AR", "latitude": "-51.75000000", "longitude": "-59.00000000" }

export const Countries: ElementoA[] = Country.getAllCountries().filter(
  (item: ElementoA) => item.isoCode !== isoCode
);

export const getCountryStates = (p_isoCode: string) => {

  if (p_isoCode === "AR") {
    return [...State.getStatesOfCountry(p_isoCode), ISMVS]
  }
  return State.getStatesOfCountry(p_isoCode);
}