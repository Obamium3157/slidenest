import {OrderedMap} from "./ordered_map/ordered_map";

export type Entity = {
    id: string,
    rect: Rect,
};

export type Rect = {
    x: number,
    y: number,
    w: number,
    h: number,
}

export type Presentation = {
    id: string,
    title: string,

    slides: OrderedMap<Slide>,
};

export type Slide = {
    id: string,

    backgroundColor: Color,

    slideObjects: OrderedMap<SlideObj>
};


export type Color = {
    type: "color",
    color: string,
};

export type SlideObj = (SlideText | SlideImage);

export type SlideText = Entity & {
    id: string,
    type: "text",
    text: string,
    font: Font,
};

export type Font = {
    type: "font",
    fontString: string,
    fontFamily: string,
    fontSize: string,
    fontWeight?: "normal" | "bold" | "bolder" | "lighter" | number,
    fontStyle?: ("normal" | "bold" | "italic")[],
    letterSpacing?: string,
    wordSpacing?: string,
    color?: Color,
    textDecoration?: ("underline" | "underline dotted" | "underline wavy")[],
    textTransform?: "none" | "uppercase" | "lowercase",
};

export type SlideImage = Entity & {
    id: string,
    type: "image",
    src: string,
    rect: Rect,
};

export type Select = {
    selectedSlideId: string[],
    selectedSlideObjId: string[]
}