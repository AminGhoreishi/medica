import { getUserBookmarksData } from "../../services";
import { UserDashboardBookmarksHeader } from "./UserDashboardBookmarksHeader";
import { UserDashboardBookmarksList } from "./UserDashboardBookmarksList";
import type { UserDashboardBookmarksContainerProps } from "@/types";

export const UserDashboardBookmarksContainer = async ({
  initialData,
  className,
}: UserDashboardBookmarksContainerProps) => {
  const bookmarksData = initialData ?? (await getUserBookmarksData());
  const { bookmarks } = bookmarksData;

  return (
    <div className={`flex flex-col gap-6 ${className ?? ""}`}>
      <UserDashboardBookmarksHeader count={bookmarks.length} />
      <UserDashboardBookmarksList doctors={bookmarks} />
    </div>
  );
};
