import {Color, Font, Presentation, Rect, Select, Slide, SlideImage, SlideObj, SlideText} from "./types";
import {OrderedMap} from "./ordered_map/ordered_map";

const MAX_PRESENTATION_TITLE_SIZE: number = 70;

const SLIDE_SIZE = {
    w: 1400,
    h: 900,
};

export function generateId(len: number = 15): string {
    const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_-=+";
    let result = "";
    for (let i = 0; i < len; i++) {
        result += chars[Math.floor(Math.random() * chars.length)];
    }
    return `${Date.now().toString()}-${result}`;
}

export function changePresentationTitle(p: Presentation, newTitle: string): Presentation {
    if (
        newTitle !== p.title &&
        0 < newTitle.length &&
        newTitle.length <= MAX_PRESENTATION_TITLE_SIZE
    ) {
        return {
            ...p,
            title: newTitle,
        }
    }

    return p;
}

export function addSlide(p: Presentation, backgroundColor: Color, select: Select): { presentation: Presentation, select: Select } {
    const newId: string = generateId();
    const newSlide: Slide = {
        id: newId,
        backgroundColor: backgroundColor,
        slideObjects: new OrderedMap<SlideObj>(),
    };

    const newSlides = p.slides.getNewOrderedMapWithPushed(newId, newSlide);

    const newPresentation = {
        ...p,
        slides: newSlides,
    };

    const newSelect: Select = { ...select, selectedSlideObjId: [] };

    return { presentation: newPresentation, select: newSelect };
}

export function removeSlide(p: Presentation, targetSlideId: string, select: Select): { presentation: Presentation, select: Select } {
    const newSlides: OrderedMap<Slide> = p.slides.getNewOrderedMapWithRemoved(targetSlideId);
    const newPresentation = {
        ...p,
        slides: newSlides,
    };

    select.selectedSlideId = select.selectedSlideId.filter(id => id !== targetSlideId);
    select.selectedSlideObjId = [];

    return { presentation: newPresentation, select };
}

export function moveSlide(
    p: Presentation,
    slideId: string,
    toIdx: number,
    select: Select
): { presentation: Presentation, select: Select } {
    return {
        presentation: {
            ...p,
            slides: p.slides.getNewOrderedMapWithMoved(slideId, toIdx)
        },
        select,
    };
}

export function removeSlideObj(p: Presentation, slideId: string, objId: string, select: Select): { presentation: Presentation, select: Select } {
    const slide = p.slides.getElementById(slideId);
    if (!slide) {
        return {
            presentation: p,
            select,
        }
    }

    const newSlide: Slide = {
        ...slide,
        slideObjects: slide.slideObjects.getNewOrderedMapWithRemoved(objId),
    };

    const newPresentation: Presentation = {
        ...p,
        slides: p.slides.getNewOrderedMapWithPushed(slideId, newSlide),
    };

    const newSelect: Select = {
        ...select,
        selectedSlideObjId: select.selectedSlideObjId.filter(id => id !== objId),
    };

    return {
        presentation: newPresentation,
        select: newSelect,
    };
}

export function addText(
    p: Presentation,
    slideId: string,
    text: string,
    font: Font,
    rect: Rect,
    select: Select
): { presentation: Presentation, select: Select } {
    const slide = p.slides.getElementById(slideId);
    if (!slide) {
        return {
            presentation: p,
            select
        };
    }

    const id: string = generateId();
    const textObj: SlideText = { type: "text", id, text, font, rect };

    const newSlide: Slide = {
        ...slide,
        slideObjects: slide.slideObjects.getNewOrderedMapWithPushed(id, textObj),
    };

    const newPresentation: Presentation = {
        ...p,
        slides: p.slides.getNewOrderedMapWithPushed(slideId, newSlide),
    }

    const newSelect: Select = { selectedSlideId: [], selectedSlideObjId: [id] };

    return { presentation: newPresentation, select: newSelect };
}


export function addImage(
    p: Presentation,
    slideId: string,
    src: string,
    rect: Rect,
    select: Select
): { presentation: Presentation, select: Select } {
    const slide = p.slides.getElementById(slideId);
    if (!slide) {
        return {
            presentation: p,
            select
        };
    }

    const id: string = generateId();
    const imageObj: SlideImage = { id, type: "image", src, rect };
    const newSlide: Slide = {
        ...slide,
        slideObjects: slide.slideObjects.getNewOrderedMapWithPushed(id, imageObj)
    };
    const newPresentation = {
        ...p,
        slides: p.slides.getNewOrderedMapWithPushed(slideId, newSlide),
    };

    const newSelect: Select = { selectedSlideId: [], selectedSlideObjId: [id] };

    return { presentation: newPresentation, select: newSelect };
}


function updateSlideObj<T extends SlideObj>(
    presentation: Presentation,
    slideId: string,
    objId: string,
    updates: Partial<Omit<T, "id" | "type">>
): Presentation {
    if (!presentation) {
        return presentation;
    }

    const slide: Slide | undefined = presentation.slides.getElementById(slideId);
    if (!slide) {
        return presentation;
    }

    const slideObj: SlideObj | undefined = slide.slideObjects.getElementById(objId);
    if (!slideObj) {
        return presentation;
    }

    const newObj = { ...slideObj, ...updates } as T;

    const newSlide: Slide = {
        ...slide,
        slideObjects: slide.slideObjects.getNewOrderedMapWithPushed(objId, newObj),
    };

    return {
        ...presentation,
        slides: presentation.slides.getNewOrderedMapWithPushed(slideId, newSlide),
    };
}

export function changeSlideObjectPosition(
    p: Presentation,
    slideId: string,
    objId: string,
    newX: number,
    newY: number
): Presentation {
    const slide = p.slides.getElementById(slideId);
    if (!slide) {
        return p;
    }

    const obj = slide.slideObjects.getElementById(objId);
    if (!obj) {
        return p;
    }

    const newRect = { ...obj.rect, x: newX, y: newY };

    if (
        newX < 0 || newY < 0 ||
        newX + newRect.w > SLIDE_SIZE.w ||
        newY + newRect.h > SLIDE_SIZE.h
    ) {
        return p;
    }

    return updateSlideObj(p, slideId, objId, { rect: newRect });
}

export function changeSlideObjSize(
    p: Presentation,
    slideId: string,
    objId: string,
    newW: number,
    newH: number
): Presentation {
    const slide = p.slides.getElementById(slideId);
    if (!slide) {
        return p;
    }

    const obj = slide.slideObjects.getElementById(objId);
    if (!obj) {
        return p;
    }

    const newRect = { ...obj.rect, w: newW, h: newH };

    if (
        newW <= 0 || newH <= 0 ||
        newW > SLIDE_SIZE.w || newH > SLIDE_SIZE.h
    ) {
        return p;
    }

    return updateSlideObj(p, slideId, objId, { rect: newRect });
}

function updateSlideTextFont(
    p: Presentation,
    slideId: string,
    textObjId: string,
    updater: (oldFont: Font) => Font
): Presentation {
    const slide = p.slides.getElementById(slideId);
    if (!slide) {
        return p;
    }

    const obj = slide.slideObjects.getElementById(textObjId);
    if (!obj || obj.type !== "text") {
        return p;
    }

    const textObj = obj as SlideText;
    const newObj: SlideText = {
        ...textObj,
        font: updater(textObj.font),
    };

    return updateSlideObj<SlideText>(p, slideId, textObjId, { font: newObj.font });
}

export function changeSlideTextString(
    p: Presentation,
    slideId: string,
    textObjId: string,
    newTextString: string,
): Presentation {
    return updateSlideObj<SlideText>(p, slideId, textObjId, { text: newTextString });
}

export function changeFontFamily(
    p: Presentation,
    slideId: string,
    textObjId: string,
    newFamily: string
): Presentation {
    return updateSlideTextFont(p, slideId, textObjId, old => ({ ...old, fontFamily: newFamily }));
}

export function changeFontSize(
    p: Presentation,
    slideId: string,
    textObjId: string,
    newSize: string
): Presentation {
    return updateSlideTextFont(p, slideId, textObjId, old => ({ ...old, fontSize: newSize }));
}

export function changeFontWeight(
    p: Presentation,
    slideId: string,
    textObjId: string,
    newWeight: Font["fontWeight"]
): Presentation {
    return updateSlideTextFont(p, slideId, textObjId, old => ({ ...old, fontWeight: newWeight }));
}

export function changeFontStyle(
    p: Presentation,
    slideId: string,
    textObjId: string,
    newStyle: Font["fontStyle"]
): Presentation {
    return updateSlideTextFont(p, slideId, textObjId, old => ({ ...old, fontStyle: newStyle }));
}

export function changeFontColor(
    p: Presentation,
    slideId: string,
    textObjId: string,
    newColor: Color
): Presentation {
    return updateSlideTextFont(p, slideId, textObjId, old => ({ ...old, color: newColor }));
}

export function changeLetterSpacing(
    p: Presentation,
    slideId: string,
    textObjId: string,
    spacing: string
): Presentation {
    return updateSlideTextFont(p, slideId, textObjId, old => ({ ...old, letterSpacing: spacing }));
}

export function changeWordSpacing(
    p: Presentation,
    slideId: string,
    textObjId: string,
    spacing: string
): Presentation {
    return updateSlideTextFont(p, slideId, textObjId, old => ({ ...old, wordSpacing: spacing }));
}

export function changeTextDecoration(
    p: Presentation,
    slideId: string,
    textObjId: string,
    decoration: Font["textDecoration"]
): Presentation {
    return updateSlideTextFont(p, slideId, textObjId, old => ({ ...old, textDecoration: decoration }));
}

export function changeTextTransform(
    p: Presentation,
    slideId: string,
    textObjId: string,
    transform: Font["textTransform"]
): Presentation {
    return updateSlideTextFont(p, slideId, textObjId, old => ({ ...old, textTransform: transform }));
}

export function changeSlideBackgroundColor(p: Presentation, slideId: string, newColor: Color): Presentation {
    const slide = p.slides.getElementById(slideId);
    if (!slide) {
        return p;
    }
    if (slide.backgroundColor.color === newColor.color) {
        return p;
    }

    const newSlide: Slide = { ...slide, backgroundColor: newColor };

    return {
        ...p,
        slides: p.slides.getNewOrderedMapWithPushed(slideId, newSlide)
    };
}

export function selectSlide(select: Select, slideId: string): Select {
    if (select.selectedSlideId.includes(slideId)) {
        return select;
    }
    return {
        selectedSlideId: [ ...select.selectedSlideId, slideId ],
        selectedSlideObjId: [ ]
    };
}

export function selectSlideObj(select: Select, objId: string): Select {
    const isSelected = select.selectedSlideObjId.includes(objId);
    return {
        selectedSlideId: [],
        selectedSlideObjId: isSelected
            ? select.selectedSlideObjId.filter(id => id !== objId)
            : [...select.selectedSlideObjId, objId],
    };
}

export function clearSelection(): Select {
    return { selectedSlideId: [], selectedSlideObjId: [] };
}

