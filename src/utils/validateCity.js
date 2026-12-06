
export function validateCity(city) {
  const trimmedCity = city.trim();

  if (!trimmedCity) {
    return false;
  }

  if (trimmedCity.length < 2 || trimmedCity.length > 60) {
    return false;
  }

  return /^[\p{L}][\p{L}\s'-]*$/u.test(trimmedCity);
}
