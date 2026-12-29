import { redirect } from "next/navigation";

// /laptop is the detail-page prefix; the listing lives at /shop.
// Redirect instead of 404 so shared/typed /laptop links land well.
export default function LaptopIndexPage() {
  redirect("/shop");
}
