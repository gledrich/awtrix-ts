export class Pixel {
  x: number;
  y: number;
  color: string | number[];

  constructor(x: number, y: number, color: string | number[]) {
    this.x = x;
    this.y = y;
    this.color = color;
  }
}

export class Line {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  color: string | number[];

  constructor(x0: number, y0: number, x1: number, y1: number, color: string | number[]) {
    this.x0 = x0;
    this.y0 = y0;
    this.x1 = x1;
    this.y1 = y1;
    this.color = color;
  }
}

export class Rectangle {
  x: number;
  y: number;
  width: number;
  height: number;
  color: string | number[];

  constructor(x: number, y: number, width: number, height: number, color: string | number[]) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.color = color;
  }
}

export class FilledRectangle {
  x: number;
  y: number;
  width: number;
  height: number;
  color: string | number[];

  constructor(x: number, y: number, width: number, height: number, color: string | number[]) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.color = color;
  }
}

export class Circle {
  x: number;
  y: number;
  radius: number;
  color: string | number[];

  constructor(x: number, y: number, radius: number, color: string | number[]) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.color = color;
  }
}

export class FilledCircle {
  x: number;
  y: number;
  radius: number;
  color: string | number[];

  constructor(x: number, y: number, radius: number, color: string | number[]) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.color = color;
  }
}

export class Text {
  x: number;
  y: number;
  text: string;
  color: string | number[];

  constructor(x: number, y: number, text: string, color: string | number[]) {
    this.x = x;
    this.y = y;
    this.text = text;
    this.color = color;
  }
}

export class Bitmap {
  x: number;
  y: number;
  width: number;
  height: number;
  bitmap: (string | number[])[];

  constructor(x: number, y: number, width: number, height: number, bitmap: (string | number[])[]) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.bitmap = bitmap;
  }
}

export const map = (item:
  Pixel
  | Line
  | Rectangle
  | FilledRectangle
  | Circle
  | FilledCircle
  | Text
  | Bitmap) => {
  switch (item.constructor) {
    case Pixel:
      const p = item as Pixel;
      return {
        dp: [p.x, p.y, p.color]
      };
    case Line:
      const l = item as Line;
      return {
        dl: [l.x0, l.y0, l.x1, l.y1, l.color]
      };
    case Rectangle:
      const r = item as Rectangle;
      return {
        dr: [r.x, r.y, r.width, r.height, r.color]
      };
    case FilledRectangle:
      const fr = item as FilledRectangle;
      return {
        fr: [fr.x, fr.y, fr.width, fr.height, fr.color]
      };
    case Circle:
      const c = item as Circle;
      return {
        dc: [c.x, c.y, c.radius, c.color]
      };
    case FilledCircle:
      const fc = item as FilledCircle;
      return {
        dfc: [fc.x, fc.y, fc.radius, fc.color]
      };
    case Text:
      const t = item as Text;
      return {
        dt: [t.x, t.y, t.text, t.color]
      };
    case Bitmap:
      const b = item as Bitmap;
      return {
        db: [b.x, b.y, b.width, b.height, b.bitmap]
      };
  }
  return item;
};
