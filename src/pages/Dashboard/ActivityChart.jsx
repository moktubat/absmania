import { useState } from "react";
import { dailyMinutes, plural } from "./stats";

// Round the axis up to a tidy number that splits into two halves
const axisMax = (value) => {
  const step = [30, 60, 90, 120, 180, 240, 360, 480, 600].find((s) => s >= value);
  return step || Math.ceil(value / 300) * 300;
};

const ActivityChart = ({ activities }) => {
  const [active, setActive] = useState(null);
  const days = dailyMinutes(activities);
  const max = axisMax(Math.max(...days.map((day) => day.minutes)));

  return (
    <figure>
      <figcaption className="mb-6">
        <h2 className="text-lg font-semibold text-white">Active minutes</h2>
        <p className="text-sm text-neutral-400">Last 7 days</p>
      </figcaption>
      <div className="flex gap-3">
        <div
          aria-hidden="true"
          className="flex h-48 w-8 flex-col justify-between text-right text-xs tabular-nums text-neutral-400"
        >
          {[max, max / 2, 0].map((tick) => (
            <span key={tick} className="-my-2 block leading-4">
              {tick}
            </span>
          ))}
        </div>
        <div className="relative flex-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 flex h-48 flex-col justify-between"
          >
            <span className="border-t border-white/10" />
            <span className="border-t border-white/10" />
            <span className="border-t border-white/30" />
          </div>
          <ul className="relative grid grid-cols-7">
            {days.map((day, i) => (
              <li
                key={day.key}
                tabIndex={0}
                aria-label={`${day.fullLabel}: ${day.minutes} minutes, ${plural(
                  day.workouts,
                  "workout"
                )}`}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className="relative rounded"
              >
                <div className="flex h-48 items-end justify-center">
                  <span
                    className={`w-5 rounded-t bg-brand transition-[height,opacity] duration-500 ease-out sm:w-6 ${
                      active !== null && active !== i ? "opacity-50" : ""
                    }`}
                    style={{ height: `${(day.minutes / max) * 100}%` }}
                  />
                </div>
                <p
                  aria-hidden="true"
                  className="pt-2 text-center text-xs text-neutral-300"
                >
                  {day.label}
                </p>
                {active === i && (
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-0 z-10 whitespace-nowrap rounded-lg border border-white/15 bg-black px-3 py-2 text-sm shadow-xl ${
                      i < 2
                        ? "left-0"
                        : i > 4
                        ? "right-0"
                        : "left-1/2 -translate-x-1/2"
                    }`}
                  >
                    <p className="font-semibold text-white">{day.minutes} min</p>
                    <p className="text-neutral-300">
                      {day.fullLabel} · {plural(day.workouts, "workout")}
                    </p>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </figure>
  );
};

export default ActivityChart;
