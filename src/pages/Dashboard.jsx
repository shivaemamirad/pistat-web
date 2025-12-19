import { useSelector } from "react-redux";
export default function Dashboard() {
  const user = useSelector((state) => state.auth.user);

  return (
    <div className="w-full bg-white rounded p-4 shadow">
      <div>صفحه داشبورد</div>
    </div>
  );
}
