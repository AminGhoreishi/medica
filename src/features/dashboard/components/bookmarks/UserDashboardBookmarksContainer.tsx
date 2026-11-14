import { getUserBookmarksData } from "../../services";
import { UserDashboardSidebar } from "../sidebar";
import { UserDashboardBookmarksHeader } from "./UserDashboardBookmarksHeader";
import { UserDashboardBookmarksList } from "./UserDashboardBookmarksList";
import { DEFAULT_USER_DASHBOARD_NAV_ITEMS } from "../../constants";
import type { UserDashboardBookmarksContainerProps } from "@/types";

export const UserDashboardBookmarksContainer = async ({
  initialData,
  className,
}: UserDashboardBookmarksContainerProps) => {
  const bookmarksData = initialData ?? (await getUserBookmarksData());
  const { profile, bookmarks } = bookmarksData;

  return (
    <div className={`container mx-auto max-w-7xl font-dana ${className ?? ""}`}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24">
          <UserDashboardSidebar
            profile={profile}
            navItems={DEFAULT_USER_DASHBOARD_NAV_ITEMS}
            activeNavId="favorites"
          />
        </div>

        <div className="lg:col-span-8 xl:col-span-9 flex flex-col gap-6">
          <UserDashboardBookmarksHeader count={bookmarks.length} />
          <UserDashboardBookmarksList doctors={bookmarks} />
        </div>
      </div>
    </div>
  );
};
