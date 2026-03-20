import { cleanInput } from "./repl.js";
import { describe, expect, it } from "vitest";

describe("cleanInput", () => {
    it.each([
        {
            input: "  hello  world  ",
            expected: ["hello", "world"],
        },
        {
            input: "HELLO WORLD",
            expected: ["hello", "world"],
        },
        {
            input: "  single  ",
            expected: ["single"],
        },
        {
            input: "multiple   spaces   between",
            expected: ["multiple", "spaces", "between"],
        },
        {
            input: "",
            expected: [],
        },
        {
            input: "   ",
            expected: [],
        },
        {
            input: "MiXeD CaSe TeXt",
            expected: ["mixed", "case", "text"],
        },
    ])('cleanInput("$input")', ({ input, expected }) => {
        const actual = cleanInput(input);
        expect(actual).toEqual(expected);
    });
});