export const getUSData = async () => {
  const res = await fetch("https://api.covidtracking.com/v1/us/daily.json");
  const data = await res.json();
  return data;
};
export const getStatesData = async () => {
  const res = await fetch(
    "https://api.covidtracking.com/v1/states/current.json"
  );
  const data = await res.json();
  return data;
};