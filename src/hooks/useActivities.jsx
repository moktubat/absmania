import { useQuery } from "@tanstack/react-query";
import { useContext } from "react";
import { AuthContext } from "../provider/AuthProvider";
import { getActivities } from "../api/fetch";

// The member's workout log, newest first.
const useActivities = () => {
  const { user } = useContext(AuthContext);
  const email = user?.email;

  const { data: activities = [], isLoading, isError, refetch } = useQuery({
    queryKey: ["activities", email],
    queryFn: getActivities,
    enabled: Boolean(email),
    select: (items) =>
      [...items].sort(
        (a, b) =>
          b.date.localeCompare(a.date) ||
          String(b.createdAt).localeCompare(String(a.createdAt))
      ),
  });

  return { activities, isLoading, isError, refetch };
};

export default useActivities;
