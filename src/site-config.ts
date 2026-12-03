import { SiteConfig } from "cc-extension-core";

/**
 * Monkeytype marks the word being typed with `.word.active`, and gives each
 * `<letter>` a class (`correct`, `incorrect`, ...) as it is consumed — so the
 * letters that still carry no class are exactly what the user has left to type.
 *
 * Older markup left those letters without a `class` attribute; current markup
 * writes `class=""` instead. Both mean "not typed yet", so both are matched.
 *
 * An active word with nothing left means the next keystroke is the space
 * between words.
 */
function readNextText(): string | null {
  const activeWordElement = document.querySelector("div.word.active");
  if (!activeWordElement) {
    return null;
  }
  const nextCharacterElements = activeWordElement.querySelectorAll(
    'letter:not([class]), letter[class=""]'
  );
  return nextCharacterElements.length > 0
    ? [...nextCharacterElements.values()].map((e) => e.textContent).join("")
    : " ";
}

export const monkeytypeSiteConfig: SiteConfig = {
  id: "monkeytype",
  siteName: "Monkeytype",
  readNextText,
};
