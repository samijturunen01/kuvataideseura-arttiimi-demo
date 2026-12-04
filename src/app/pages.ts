/**
 * PROJECT WIRING: which layout and page component render each route of src/routes.ts.
 */
import type { ComponentType } from 'react'
import { Layout as SiteLayout } from '../layout/Layout'
import { ActivitiesPage } from '../pages/Activities'
import { AssociationPage } from '../pages/Association'
import { ContactPage } from '../pages/Contact'
import { ExhibitionsPage } from '../pages/Exhibitions'
import { HomePage } from '../pages/Home'
import { MembershipPage } from '../pages/Membership'
import { NotFoundPage as SiteNotFound, PrivacyPage } from '../pages/Misc'
import { StudioPage } from '../pages/Studio'

export const Layout: ComponentType = SiteLayout
export const NotFoundPage: ComponentType = SiteNotFound
/** Route id → page component (every page route needs one). */
export const pages: Record<string, ComponentType> = {
  home: HomePage,
  exhibitions: ExhibitionsPage,
  activities: ActivitiesPage,
  studio: StudioPage,
  membership: MembershipPage,
  association: AssociationPage,
  contact: ContactPage,
  privacy: PrivacyPage,
}
