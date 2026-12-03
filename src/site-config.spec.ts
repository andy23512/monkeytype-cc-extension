import { monkeytypeSiteConfig } from "./site-config";

function render(html: string) {
  document.body.innerHTML = html;
}

const readNextText = () => monkeytypeSiteConfig.readNextText();

describe("monkeytype readNextText", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("returns null when no word is active", () => {
    render('<div class="word"><letter>a</letter></div>');
    expect(readNextText()).toBeNull();
  });

  it("reads the letters still left in the active word", () => {
    render(
      '<div class="word active"><letter class="correct">t</letter><letter>h</letter><letter>e</letter></div>'
    );
    expect(readNextText()).toBe("he");
  });

  it("reads the whole word before anything is typed", () => {
    render(
      '<div class="word active"><letter>t</letter><letter>h</letter><letter>e</letter></div>'
    );
    expect(readNextText()).toBe("the");
  });

  it("treats a letter with an empty class attribute as not typed yet", () => {
    render(
      '<div class="word active"><letter class="" data-ui-state="untyped" data-char="b">b</letter>' +
        '<letter class="" data-ui-state="untyped" data-char="u">u</letter></div>'
    );
    expect(readNextText()).toBe("bu");
  });

  it("reads only the untyped letters when typed ones have a class and the rest have an empty one", () => {
    render(
      '<div class="word active"><letter class="correct">b</letter><letter class="correct">u</letter>' +
        '<letter class="">t</letter></div>'
    );
    expect(readNextText()).toBe("t");
  });

  it("still reads letters that have no class attribute at all", () => {
    render(
      '<div class="word active"><letter class="correct">b</letter><letter>u</letter><letter class="">t</letter></div>'
    );
    expect(readNextText()).toBe("ut");
  });

  it("falls back to a space when every letter of the active word has a class", () => {
    render(
      '<div class="word active"><letter class="correct">b</letter><letter class="incorrect">u</letter></div>'
    );
    expect(readNextText()).toBe(" ");
  });

  it("falls back to a space once the active word is fully typed", () => {
    render(
      '<div class="word active"><letter class="correct">t</letter><letter class="correct">o</letter></div>'
    );
    expect(readNextText()).toBe(" ");
  });

  it("treats an incorrect letter as already typed", () => {
    render(
      '<div class="word active"><letter class="incorrect">x</letter><letter>b</letter></div>'
    );
    expect(readNextText()).toBe("b");
  });

  it("ignores letters belonging to other words", () => {
    render(
      '<div class="word"><letter>o</letter></div>' +
        '<div class="word active"><letter>n</letter></div>' +
        '<div class="word"><letter>p</letter></div>'
    );
    expect(readNextText()).toBe("n");
  });
});
