import countries from "i18n-iso-countries";
import en from "i18n-iso-countries/langs/en.json";

export function getEmoji(trip) {
  countries.registerLocale(en);
  function countryCodeToEmoji(countryCode) {
    return countryCode
      .toUpperCase()
      .replace(/./g, (char) =>
        String.fromCodePoint(127397 + char.charCodeAt()),
      );
  }

  const code = countries.getAlpha2Code(`${trip.country}`, "en");
  const emoji = countryCodeToEmoji(code);
  return emoji;
}
