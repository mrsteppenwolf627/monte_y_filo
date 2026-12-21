import { describe, expect, it } from "vitest";
import { alexander, type V3 } from "../src/lib/nudos/geometria";

const curva = (f: (t: number) => V3, n = 240): V3[] => Array.from({ length: n }, (_, i) => f((2 * Math.PI * i) / n));

describe("polinomio de Alexander del validador (nudos de referencia)", () => {
  it("trébol (3_1) = 1 - t + t²", () => {
    expect(alexander(curva((t) => [Math.sin(t) + 2 * Math.sin(2 * t), Math.cos(t) - 2 * Math.cos(2 * t), -Math.sin(3 * t)]))).toEqual([1, -1, 1]);
  });
  it("su imagen en espejo da lo mismo", () => {
    expect(alexander(curva((t) => [Math.sin(t) + 2 * Math.sin(2 * t), Math.cos(t) - 2 * Math.cos(2 * t), Math.sin(3 * t)]))).toEqual([1, -1, 1]);
  });
  it("ocho (4_1) = 1 - 3t + t²", () => {
    expect(alexander(curva((t) => [(2 + Math.cos(2 * t)) * Math.cos(3 * t), (2 + Math.cos(2 * t)) * Math.sin(3 * t), Math.sin(4 * t)]))).toEqual([1, -3, 1]);
  });
  it("círculo = nudo trivial", () => {
    expect(alexander(curva((t) => [Math.cos(t), Math.sin(t), 0]))).toEqual([1]);
  });
});
