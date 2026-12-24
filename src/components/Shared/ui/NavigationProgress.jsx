import { useNavigation } from "react-router-dom";

// Thin bar at the top while the next page is loading.
const NavigationProgress = () => {
  const { state } = useNavigation();
  if (state === "idle") return null;
  return (
    <div className="nav-progress fixed inset-x-0 top-0 z-[60] h-0.5 bg-brand" />
  );
};

export default NavigationProgress;
