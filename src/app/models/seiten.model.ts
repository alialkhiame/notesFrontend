export interface SeitenTitleDto {
  id: number;
  title: string;
  seitenId: number;
  children: SeitenTitleDto[];
}

export interface SeiteDto {
  seitenId: number;
  text: string;
  title: string;
}

export interface CreateSeiteRequestDto {
  title: string;
  text: string;
  parentId: number;
}
