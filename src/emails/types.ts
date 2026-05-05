export interface ProductUpdate {
  name: string
  version?: string
  headline: string
  description: string
  updates?: { title: string; description: string }[]
  ctaText?: string
  ctaUrl?: string
  imageUrl?: string
}

export interface PersonalPick {
  description: string
  linkText?: string
  linkUrl?: string
}

export interface NewsItem {
  text: string
  linkText?: string
  linkUrl?: string
}

export interface NewsletterData {
  month: string
  intro: string
  highlight: ProductUpdate
  otherUpdates?: ProductUpdate[]
  news?: NewsItem[]
  picks?: PersonalPick[]
  senderName?: string
}
