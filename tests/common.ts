import {Color, Font, Presentation, Rect, Select, Slide, SlideObj} from "../utility/types";
import {generateId} from "../utility/functions";
import {OrderedMap} from "../utility/ordered_map/ordered_map";

function makeColor(hex = "#FFFFFF"): Color {
    return {
        type: "color",
        color: hex
    };
}

function makeFont(text= "s"): Font {
    return {
        type: "font",
        fontString: text,
        fontFamily: "Arial",
        fontSize: "14px",
        fontWeight: "normal",
        fontStyle: ["bold", "italic"],
        letterSpacing: "0px",
        wordSpacing: "0px",
        color: makeColor("#000000"),
        textDecoration: [],
        textTransform: "none",
    };
}

export function minPresentation(): { presentation: Presentation, select: Select } {
    const presentation = {
        id: generateId(),
        title: "minPresentation title",
        slides: new OrderedMap<Slide>()
    };
    const select: Select = { selectedSlideId: [], selectedSlideObjId: [] };

    return { presentation, select };
}

export function maxPresentation(): { presentation: Presentation, select: Select } {
    const slides = new OrderedMap<Slide>();

    const s1Id = generateId();
    const s2Id = generateId();

    const rect1: Rect = {
        x: 15,
        y: 9,
        w: 9,
        h: 15
    };
    const rect2: Rect = {
        x: 100,
        y: 200,
        w: 123,
        h: 322
    };

    const textId1 = generateId();
    const imageId1 = generateId();

    const slide1: Slide = {
        id: s1Id,
        backgroundColor: makeColor("#FFF012"),
        slideObjects: new OrderedMap<SlideObj>()
            .getNewOrderedMapWithPushed(textId1, {
                id: textId1,
                type: "text",
                text: "Hello!",
                font: makeFont("Times new rrr"),
                rect: rect1
            })
            .getNewOrderedMapWithPushed(imageId1, {
                id: imageId1,
                type: "image",
                src: "path_to_img.jpeg",
                rect: rect2
            })
    };

    const textId20 = generateId();
    const textId21 = generateId();
    const slide2 = {
        id: s2Id,
        backgroundColor: makeColor("#123514"),
        slideObjects: new OrderedMap<SlideObj>()
            .getNewOrderedMapWithPushed(textId20, {
                id: textId20,
                type: "text",
                text: "Hello from textbox1!!!",
                font: makeFont("New times"),
                rect: rect1
            })
            .getNewOrderedMapWithPushed(textId21, {
                id: textId21,
                type: "text",
                text: "こんにちは世界！これはテキストボックスだよ！俺はとても大切よ〜〜〜",
                font: makeFont("New times jp"),
                rect: rect2
            })
    };

    const presentation: Presentation = {
        id: generateId(),
        title: "maxPresentation title",
        slides: slides
            .getNewOrderedMapWithPushed(s1Id, slide1)
            .getNewOrderedMapWithPushed(s2Id, slide2)
    };

    const select: Select = { selectedSlideId: [s1Id], selectedSlideObjId: [textId1] };
    return { presentation, select };
}