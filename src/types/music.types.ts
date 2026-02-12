type ID = string;
export type TImageUrl = string;

// type Duration = number
// type isPublished = boolean
// type artist = null | string
// type album = undefined | string

export type TStatus = "idle" | "loading" | "success" | "failed";

type TBase = {
  id: ID;
  createdAt: string;
  updatedAt: string;
};

export type TArtist = {
  name: string;
  imageUrl: TImageUrl;
  isVerified: boolean;
} & TBase;

export interface IBase {
  id: ID;
  createdAt: string;
  updatedAt: string;
}

export interface IArtist extends IBase {
  name: string;
  imageUrl: TImageUrl;
  isVerified: boolean;
}

export interface ITrack extends IBase {
  artist: IArtist;
  title: string;
  duration: number;
  isPublished: boolean;
	audioUrl: string
}

// интерфейс - для описания объекта, сущности, ответы от API
// тайп - описание типов, которые не являются объектами
