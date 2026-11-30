import { Phone, Truck } from "lucide-react";
import { site } from "@/lib/site";

export default function AnnouncementBar() {
  return (
    <div className="bg-gold text-ink">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-6 px-4 py-2 text-xs font-medium sm:justify-between sm:px-6 lg:px-8">
        <p className="flex items-center gap-2 text-center">
          <Truck className="size-4 shrink-0" />
          <span>
            Free delivery in Nairobi · <span className="font-semibold">30–45 min</span>
            <span className="hidden md:inline"> · Open till 3 AM on weekends</span>
          </span>
        </p>
        <a href={site.phoneHref} className="hidden items-center gap-1.5 hover:underline sm:flex">
          <Phone className="size-3.5" /> {site.phone}
        </a>
      </div>
    </div>
  );
}
