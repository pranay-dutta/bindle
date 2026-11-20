import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";

const RootPage = () => {
  redirect(ROUTES.home);
};

export default RootPage;
