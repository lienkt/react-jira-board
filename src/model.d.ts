export interface MapItem {
  [key in string]: ColumnItem | CardItem | null | undefined
}

export interface ColumnItem {
  id: string,
  title: string,
  variant: string,
  description: string,
  caption: string,
  cards: string[]
}

export interface CardItem {
  id: string,
  title: string,
  description: string,
  caption: string,
}

export interface Board {
  columns:  string[],
  list: MapItem,
  card: MapItem
}