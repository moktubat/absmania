import moment from "moment";

const DAY = "YYYY-MM-DD";

export const today = () => moment().format(DAY);

const sumMinutes = (items) =>
  items.reduce((total, item) => total + item.minutes, 0);

// Minutes per day for the last `days` days, oldest first
export const dailyMinutes = (activities, days = 7) =>
  Array.from({ length: days }, (_, i) => {
    const day = moment().subtract(days - 1 - i, "days");
    const key = day.format(DAY);
    const entries = activities.filter((activity) => activity.date === key);
    return {
      key,
      label: day.format("ddd"),
      fullLabel: day.format("ddd, D MMM"),
      minutes: sumMinutes(entries),
      workouts: entries.length,
    };
  });

export const lastSevenDays = (activities) => {
  const daily = dailyMinutes(activities);
  return {
    workouts: daily.reduce((total, day) => total + day.workouts, 0),
    minutes: daily.reduce((total, day) => total + day.minutes, 0),
  };
};

// Days in a row with a workout. Today not being logged yet doesn't break it.
export const currentStreak = (activities) => {
  const days = new Set(activities.map((activity) => activity.date));
  const cursor = moment();
  if (!days.has(cursor.format(DAY))) cursor.subtract(1, "day");
  let streak = 0;
  while (days.has(cursor.format(DAY))) {
    streak += 1;
    cursor.subtract(1, "day");
  }
  return streak;
};

// The API stores one row per unit; show one line per product
export const groupCart = (cart) => {
  const lines = new Map();
  cart.forEach((item) => {
    const line = lines.get(item.productId) || { ...item, ids: [] };
    line.ids.push(item._id);
    lines.set(item.productId, line);
  });
  return [...lines.values()];
};

export const cartTotal = (cart) =>
  cart.reduce((total, item) => total + Number(item.price), 0).toFixed(2);

export const plural = (count, word) =>
  `${count} ${word}${count === 1 ? "" : "s"}`;
