export interface ApiResponseRM {
  info: InfoRM
  results: CharacterRM[]
}

export interface InfoRM {
  count: number
  pages: number
  next: any
  prev: string
}

export interface CharacterRM {
  id: number
  name: string
  status: string
  species: string
  type: string
  gender: string
  origin: Origin
  location: Location
  image: string
  episode: string[]
  url: string
  created: string
}

export interface Origin {
  name: string
  url: string
}

export interface Location {
  name: string
  url: string
}
