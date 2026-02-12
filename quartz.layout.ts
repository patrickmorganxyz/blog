import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import { SimpleSlug } from "./quartz/util/path"

// 1. Define your Dynamic Components
const recentNotes = Component.RecentNotes({
  title: "Latest Research",
  limit: 5,
  filter: (f) => 
    f.slug!.startsWith("posts/") && 
    f.slug! !== "posts/index" && 
    !f.frontmatter?.draft, 
  linkToMore: "posts/" as SimpleSlug,
})

const featuredNotes = Component.RecentNotes({
  title: "Featured Articles",
  limit: 3,
  filter: (f) => !!f.frontmatter?.featured,
})

// 2. Components shared across ALL pages (Required Export)
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [],
  footer: Component.Footer({
    links: {
      GitHub: "https://github.com/patrickmorganxyz",
    },
  }),
}

// 3. Layout for single pages/notes (Required Export)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ArticleTitle(),
    Component.ContentMeta(),
    Component.TagList(),
  ],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Search(),
    Component.Darkmode(),
    Component.DesktopOnly(featuredNotes), // Dynamic Featured List
    Component.DesktopOnly(recentNotes),   // Dynamic Recent List
  ],
  right: [
    Component.Graph(),
    Component.DesktopOnly(Component.TableOfContents()),
    Component.Backlinks(),
  ],
}

// 4. Layout for list pages like Tags or Folders (Required Export)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.ArticleTitle(), Component.ContentMeta()],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Search(),
    Component.Darkmode(),
  ],
  right: [],
}
