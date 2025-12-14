export const getDateDifferenceFromNow = (fromDate) => {
  let difference = new Date().getTime() - new Date(fromDate).getTime();

  difference = difference / 1000;

  // convert ms → seconds
  difference = Math.floor(difference / 1000);

  // years
  let yearDifference = Math.floor(difference / (3600 * 24 * 365));
  difference -= yearDifference * 3600 * 24 * 365;
  let dayDifference = Math.floor(difference / (3600 * 24));
  difference -= dayDifference * 3600 * 24;
  let hourDifference = Math.floor(difference / 3600);
  difference -= hourDifference * 3600;
  let minuteDifference = Math.floor(difference / 60);
  difference -= minuteDifference * 60;

  let message;

  if (yearDifference > 0) {
    message = `${yearDifference} hour`;
  }
  if (dayDifference > 0) {
    message = `${dayDifference} hour`;
  }
  if (hourDifference > 0) {
    message = `${hourDifference} hour`;
  }

  if (minuteDifference > 0) {
    message = message
      ? `${message} ${minuteDifference} minutes`
      : `${minuteDifference} minutes`;
  }

  if (difference) {
    message = message
      ? `${message} ${Math.round(difference)} seconds`
      : `${Math.round(difference)} seconds`;
  }

  return message;
};
