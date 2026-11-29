import { Outlet } from "react-router-dom";

// Shared wrapper for every page under /openroot-training.
// It renders no header: the header belongs to the main Openroot Training
// page only (see OCHome.tsx). Banner pages open without it.
export default function OCLayout() {
  return <Outlet />;
}