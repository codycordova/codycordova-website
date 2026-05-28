export type BookMeFormState = {
  eventType: string
  date: string
  hours: string
  name: string
  email: string
  phone: string
  location: string
  outsideLA: string
  payingForTravel: string
  comments: string
}

export const INITIAL_BOOK_ME_FORM: BookMeFormState = {
  eventType: '',
  date: '',
  hours: '',
  name: '',
  email: '',
  phone: '',
  location: '',
  outsideLA: '',
  payingForTravel: '',
  comments: '',
}

export const BOOK_ME_EVENT_TYPES = [
  'Rave',
  'House Party',
  'Professional Event',
  'Music Festival',
  'Wedding',
  'School Dance',
  'Other (specify in comments)',
] as const

export const YES_NO_OPTIONS = ['Yes', 'No'] as const

/** How long the success message stays visible before clearing the form */
export const BOOK_ME_SUCCESS_MS = 5000
