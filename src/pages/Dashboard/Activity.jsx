import { useState } from "react";
import moment from "moment";
import { useForm } from "react-hook-form";
import { useSearchParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import { FaDumbbell, FaTrash } from "react-icons/fa6";
import { addActivity, removeActivity } from "../../api/fetch";
import useActivities from "../../hooks/useActivities";
import useCollection from "../../hooks/useCollection";
import { Field } from "../../components/Shared/ui/Field";
import Loader from "../../components/Shared/ui/Loader";
import Pagination from "../../components/Shared/ui/Pagination";
import StatusMessage, {
  LoadError,
} from "../../components/Shared/ui/StatusMessage";
import ActivityChart from "./ActivityChart";
import PageTitle from "./PageTitle";
import { today } from "./stats";

const perPage = 8;

const LogForm = ({ programs, onSaved }) => {
  const [searchParams] = useSearchParams();
  const requested = searchParams.get("program");
  const {
    register,
    handleSubmit,
    resetField,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      program: programs.includes(requested) ? requested : programs[0],
      date: today(),
    },
  });

  const onSubmit = async (entry) => {
    try {
      await addActivity(entry);
      toast.success("Workout logged");
      resetField("minutes");
      onSaved();
    } catch {
      toast.error("Your workout wasn't saved. Please try again.");
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
      <Field
        as="select"
        label="Program"
        {...register("program", { required: true })}
      >
        {programs.map((program) => (
          <option key={program}>{program}</option>
        ))}
      </Field>
      <Field
        label="Minutes"
        type="number"
        inputMode="numeric"
        placeholder="45"
        error={errors.minutes?.message}
        {...register("minutes", {
          valueAsNumber: true,
          validate: (value) =>
            (Number.isInteger(value) && value >= 1 && value <= 600) ||
            "Enter a whole number from 1 to 600",
        })}
      />
      <Field
        label="Date"
        type="date"
        max={today()}
        error={errors.date?.message}
        {...register("date", {
          required: "Choose a date",
          validate: (value) =>
            value <= today() || "Choose today or an earlier date",
        })}
      />
      <button type="submit" disabled={isSubmitting} className="btn-brand mt-2 w-full">
        {isSubmitting ? "Saving..." : "Log workout"}
      </button>
    </form>
  );
};

const Activity = () => {
  const { activities, isLoading, isError, refetch } = useActivities();
  const { data: workouts, isPending: programsPending } = useCollection("workouts");
  const [page, setPage] = useState(1);
  const [removingId, setRemovingId] = useState(null);

  // Training outside a listed program should be loggable too
  const programs = [...workouts.map((workout) => workout.name), "Other"];
  const totalPages = Math.max(1, Math.ceil(activities.length / perPage));
  const currentPage = Math.min(page, totalPages);

  const handleRemove = async (id) => {
    setRemovingId(id);
    try {
      await removeActivity(id);
      await refetch();
      toast.success("Workout removed");
    } catch {
      toast.error("The workout wasn't removed. Please try again.");
    } finally {
      setRemovingId(null);
    }
  };

  return (
    <>
      <PageTitle title="Workout Log">
        Record each session to see your week add up.
      </PageTitle>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_3fr]">
        <section className="panel">
          <h2 className="mb-5 text-lg font-semibold text-white">Log a workout</h2>
          {programsPending ? (
            <Loader />
          ) : (
            <LogForm programs={programs} onSaved={refetch} />
          )}
        </section>
        <section className="panel">
          {isLoading ? (
            <Loader />
          ) : (
            <ActivityChart activities={isError ? [] : activities} />
          )}
        </section>
      </div>

      <section className="mt-10">
        <h2 className="mb-4 text-lg font-semibold text-white">History</h2>
        {isError && <LoadError what="your workouts" onRetry={refetch} />}
        {!isLoading && !isError && activities.length === 0 && (
          <StatusMessage icon={FaDumbbell} title="No workouts logged yet">
            Your sessions will be listed here once you log one.
          </StatusMessage>
        )}
        {activities.length > 0 && (
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {activities
              .slice((currentPage - 1) * perPage, currentPage * perPage)
              .map((activity) => (
                <li key={activity._id} className="flex items-center gap-4 py-3">
                  <div className="min-w-0 flex-1 sm:flex sm:items-baseline sm:gap-6">
                    <p className="font-medium text-white sm:w-48">
                      {activity.program}
                    </p>
                    <p className="text-sm text-neutral-400">
                      {moment(activity.date).format("ddd, D MMM YYYY")}
                    </p>
                  </div>
                  <p className="tabular-nums text-white">{activity.minutes} min</p>
                  <button
                    type="button"
                    aria-label={`Remove ${activity.program} on ${moment(
                      activity.date
                    ).format("D MMM")}`}
                    disabled={removingId === activity._id}
                    onClick={() => handleRemove(activity._id)}
                    className="flex h-11 w-11 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-white/10 hover:text-red-300 disabled:opacity-40"
                  >
                    <FaTrash aria-hidden="true" />
                  </button>
                </li>
              ))}
          </ul>
        )}
        <Pagination
          label="Workout history pages"
          page={currentPage}
          totalPages={totalPages}
          onChange={setPage}
        />
      </section>
    </>
  );
};

export default Activity;
